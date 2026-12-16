# harvest-ui

The Harvest component library: `harvest-ui`, an Angular library styled with
Tailwind v4 and documented in Storybook.

The library ships **no compiled CSS**. It ships components and one file of
design tokens (`projects/ui/src/theme.css`). Each consumer runs Tailwind itself
and imports those tokens, so changing one token restyles every consumer.

## Layout

| Path                            | What it is                                                            |
| ------------------------------- | --------------------------------------------------------------------- |
| `projects/ui/src/theme.css`     | The design tokens, light and dark. The source of truth for all of it. |
| `projects/ui/src/lib/`          | The components and their stories. Six, listed in `public-api.ts`.     |
| `projects/ui/src/public-api.ts` | The public surface of the package.                                    |
| `projects/ui/.storybook/`       | Storybook config. `tailwind.css` pulls in Tailwind and the tokens.    |

## Commands

```bash
npm run storybook        # Storybook on :6006
npm run build-storybook  # static build into storybook-static/
npm test                 # vitest, one spec file per component
npx ng build ui          # builds dist/ui, an installable package
npx ng build ui --watch --configuration development
```

`ng test` can report every test as passing and still exit non-zero on an
unhandled error, so read the exit code, not the summary.

## Releasing

The library publishes to npm as `harvest-ui`, from
`.github/workflows/release.yml`. It runs by hand from the Actions tab, and only
for the account named in its `if:` guard. It raises the version, builds,
dry-runs the publish, pushes the bump and the tag atomically, and publishes
last, so a version only reaches npm once it is on `main`.

### Once, before the first release

npm cannot configure a trusted publisher for a package that does not exist, so
the first version goes out by hand:

```bash
npm login
npx ng build ui
cd dist/ui
npm publish --access public
```

Then point npm at the workflow. This needs npm 11.15.0 or newer and 2FA on the
account:

```bash
npm trust github harvest-ui --file release.yml \
  --repo NielsLazaroms/harvest-ui --allow-publish
```

The same thing lives on npmjs.com under Packages, harvest-ui, Settings, Trusted
publishing. The fields are case sensitive, and `repository.url` in
`projects/ui/package.json` has to match the repository exactly.

Provenance is not generated while the repository is private. That costs the
attestation, not the publish.

### Every release after that

Actions, "Release harvest-ui to npm", Run workflow, then patch, minor or major.

## House rules

- `@angular/core`, `@angular/common` and `tailwindcss` stay in
  `peerDependencies`. Put them in `dependencies` and a consumer loads two copies
  of Angular (`NG0203`).
- Write Tailwind classes out in full. Tailwind cannot see a class built at
  runtime, so `'bg-' + variant` never reaches the stylesheet.
- Use token classes (`bg-primary`, `rounded-card`), never raw colours.
- Every public component is exported from `public-api.ts`.
- `theme.css` reaches `dist/ui/theme.css` through the `assets` entry in
  `angular.json`, and is reachable as `harvest-ui/theme.css` through the
  `exports` map in `projects/ui/package.json`. Both are needed.

## The dark theme

`theme.css` carries a second set of values for the same token names under
`.dark`. Put the class on the root element and everything follows:

```ts
document.documentElement.classList.toggle('dark', wantsDark);
```

No component takes a theme input and none needs changing, because every one of
them styles itself with `bg-muted` and friends rather than a colour. A raw
colour that slipped past review is exactly what stays light, which makes the
switch a cheap audit as well as a feature.

The `dark:` variant is rebound to the class rather than to
`prefers-color-scheme`, so `dark:` utilities in a consumer follow the same
switch. Components should not need it.

## Publishing

Not set up. The website installs the library from `dist/ui` over the filesystem.

## Overriding a component's classes

Every component takes a `class` like any element, and a utility that clashes
with one of its own wins:

```html
<button hvButton class="bg-amber-300">Eigen kleur</button>
```

`bg-primary` is never emitted, so nothing is decided by specificity or by the
order Tailwind happens to write its rules in. Non-conflicting classes (`mt-4`)
are simply kept.

Five of the six style their own host element, so the class lands there and
merges there. `Card` styles an inner `<article>`, and that costs something
worth knowing: a bound `[class]` reaches only the article, while a static
`class="p-8"` is kept on the `hv-card` host _as well_, because Angular leaves
the literal attribute in place and hands it to the input. Spacing written that
way is applied twice, once outside the border and once inside. Bind it, or put
layout on a wrapper.

This runs through `tailwind-variants`, which merges on its own for standard
scales. Our radius scale is named rather than numeric, so `rounded-button` and
`rounded-card` are declared in `projects/ui/src/lib/tvConfig.ts`. **Add a token
to a group tailwind-merge already knows and you have to add it there too**, or
overrides of that utility silently stop working.

## Known sharp edge

When a consumer runs `ng serve` against a `file:` link to `dist/ui`, start this
watch **first**. Starting it under a running `ng serve` rewrites `dist/ui`
beneath the consumer and leaves it stuck on `NG1010: Unknown reference` until a
file on the consumer side is saved. See `harvest-site/README.md`.
