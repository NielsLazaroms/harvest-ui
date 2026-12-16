#!/usr/bin/env node
// Merges the storybook branch into the branch you are on, so Storybook runs here.
// Never pushes: keeping Storybook off origin/main is the whole point.
import { execFileSync, execSync } from 'node:child_process';

const BRANCH = 'storybook';

function git(args) {
  return execFileSync('git', args, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

function tryGit(args) {
  try {
    return { ok: true, out: git(args) };
  } catch (error) {
    return { ok: false, out: `${error.stdout ?? ''}${error.stderr ?? ''}`.trim() };
  }
}

function npm(command) {
  execSync(`npm ${command}`, { stdio: 'inherit' });
}

function stop(message) {
  console.error(`\n${message}\n`);
  process.exit(1);
}

// What the dependencies look like right now, so we can tell afterwards whether
// the merge touched them. Only the dependency fields count: the two Storybook
// scripts move between branches as well, and those need no install.
function depsState() {
  const lock = tryGit(['rev-parse', 'HEAD:package-lock.json']).out;
  const manifest = tryGit(['show', 'HEAD:package.json']);
  if (!manifest.ok) return lock;
  const pkg = JSON.parse(manifest.out);
  return JSON.stringify([
    lock,
    pkg.dependencies,
    pkg.devDependencies,
    pkg.peerDependencies,
    pkg.optionalDependencies,
  ]);
}

process.chdir(git(['rev-parse', '--show-toplevel']));

const current = git(['rev-parse', '--abbrev-ref', 'HEAD']);
if (current === BRANCH) {
  stop(`Je staat al op ${BRANCH}, daar zit Storybook al in.`);
}

if (tryGit(['rev-parse', '--verify', 'MERGE_HEAD']).ok) {
  stop('Er loopt nog een merge. Maak die eerst af, of: git merge --abort');
}

const dirty = git(['status', '--porcelain']);
if (dirty) {
  stop(`Je werkmap is niet schoon:\n${dirty}\n\nCommit of stash eerst.`);
}

tryGit(['fetch', 'origin', BRANCH]);
const ref = tryGit(['rev-parse', '--verify', `origin/${BRANCH}`]).ok ? `origin/${BRANCH}` : BRANCH;
if (!tryGit(['rev-parse', '--verify', ref]).ok) {
  stop(`Branch ${BRANCH} bestaat niet, niet lokaal en niet op origin.`);
}

if (tryGit(['merge-base', '--is-ancestor', ref, 'HEAD']).ok) {
  console.log(`${ref} zit al in ${current}. Er valt niets te mergen.`);
  process.exit(0);
}

const depsBefore = depsState();

console.log(`Mergen van ${ref} in ${current}...`);
let regenerated = false;
if (!tryGit(['merge', '--no-ff', '--no-edit', ref]).ok) {
  const conflicts = git(['diff', '--name-only', '--diff-filter=U']).split('\n').filter(Boolean);

  if (conflicts.length === 1 && conflicts[0] === 'package-lock.json') {
    console.log('Alleen package-lock.json botste. Ik maak hem opnieuw uit package.json.');
    npm('install --package-lock-only');
    git(['add', 'package-lock.json']);
    git(['commit', '--no-edit']);
    regenerated = true;
  } else {
    tryGit(['merge', '--abort']);
    stop(
      `De merge botste op:\n  ${conflicts.join('\n  ')}\n\n` +
        `Ik heb hem teruggedraaid. Met de hand:\n  git merge ${ref}`,
    );
  }
}

const installed = regenerated || depsState() !== depsBefore;
if (installed) {
  console.log('De merge kwam aan de dependencies, dus even installeren.');
  npm('install');
} else {
  console.log('Dezelfde dependencies als hiervoor, installeren hoeft niet.');
}

console.log(`
Storybook staat nu in ${current}.

  npm run storybook        Storybook op :6006

Terugdraaien:
  git reset --hard ORIG_HEAD${installed ? '\n  npm install' : ''}
`);
