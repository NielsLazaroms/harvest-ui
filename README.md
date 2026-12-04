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
npx ng build ui          # builds dist/ui, an installable package
npx ng build ui --watch --configuration development
```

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

## Known sharp edge

When a consumer runs `ng serve` against a `file:` link to `dist/ui`, start this
watch **first**. Starting it under a running `ng serve` rewrites `dist/ui`
beneath the consumer and leaves it stuck on `NG1010: Unknown reference` until a
file on the consumer side is saved. See `harvest-site/README.md`.
