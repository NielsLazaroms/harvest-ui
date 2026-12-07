# harvest-ui

The Harvest component library: `@harvest/ui`, an Angular library styled with
Tailwind v4 and documented in Storybook.

The library ships **no compiled CSS**. It ships components and one file of
design tokens (`projects/ui/src/theme.css`). Each consumer runs Tailwind itself
and imports those tokens, so changing one token restyles every consumer.

## Layout

| Path                            | What it is                                                             |
| ------------------------------- | ---------------------------------------------------------------------- |
| `projects/ui/src/theme.css`     | The design tokens. The single source of truth for the look.            |
| `projects/ui/src/lib/`          | The components (`Button`, `Card`, `Badge`, `Input`) and their stories. |
| `projects/ui/src/public-api.ts` | The public surface of the package.                                     |
| `projects/ui/.storybook/`       | Storybook config. `tailwind.css` pulls in Tailwind and the tokens.     |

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

## House rules

- `@angular/core`, `@angular/common` and `tailwindcss` stay in
  `peerDependencies`. Put them in `dependencies` and a consumer loads two copies
  of Angular (`NG0203`).
- Write Tailwind classes out in full. Tailwind cannot see a class built at
  runtime, so `'bg-' + variant` never reaches the stylesheet.
- Use token classes (`bg-primary`, `rounded-card`), never raw colours.
- Every public component is exported from `public-api.ts`.
- `theme.css` reaches `dist/ui/theme.css` through the `assets` entry in
  `angular.json`, and is reachable as `@harvest/ui/theme.css` through the
  `exports` map in `projects/ui/package.json`. Both are needed.

## Publishing

Not set up. The website installs the library from `dist/ui` over the filesystem.

## Forms

`Input` binds three ways, and all three are covered by stories:

```html
<hv-input [(value)]="email" />
<!-- on its own -->
<hv-input [formControl]="control" />
<!-- reactive / ngModel -->
<hv-input [formField]="f.email" />
<!-- signal forms -->
```

The signal-forms contract (`FormValueControl`) asks only that `value` be a
`model()`, which it already was. `ControlValueAccessor` is implemented on top
for `formControlName` and `ngModel`; Angular's own docs call that the
backwards-compatible path and prefer the contract.

Two things worth knowing if you add another form control:

- The `FormField` directive's input is aliased **`formField`**, not `field`.
  Binding `[field]` fails with `NG0303`.
- `setDisabledState` cannot write to the `disabled` input, so a separate signal
  holds the form-driven state and the two are OR-ed. A field disabled by a form
  and one disabled by the template both end up disabled.

`@angular/forms` is a peer dependency because of this.

## Overriding a component's classes

Button and Badge take a `class` like any element, and a utility that clashes
with one of their own wins:

```html
<button hvButton class="bg-amber-300">Eigen kleur</button>
```

`bg-primary` is never emitted, so nothing is decided by specificity or by the
order Tailwind happens to write its rules in. Non-conflicting classes (`mt-4`)
are simply kept.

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
