# harvest-ui

A small Angular component library styled with Tailwind v4 design tokens.

It ships **no compiled CSS**. It ships components and one file of tokens, and
the consuming app runs Tailwind itself. Change a token and every component
follows, without a release.

## Install

```bash
npm install harvest-ui
```

Peers: Angular 22 (`@angular/core`, `@angular/common`) and `tailwindcss` 4.

## Setup

Two lines in your stylesheet, and both matter:

```css
@import 'tailwindcss';
@import 'harvest-ui/theme.css';
@source '../node_modules/harvest-ui';
```

`theme.css` defines the tokens. The `@source` line points Tailwind at the
package so it sees the class names the components use. Without it the
components render unstyled, because Tailwind only emits the classes it can
find in the files it scans.

## Components

| Selector           | What it is                                                    |
| ------------------ | ------------------------------------------------------------- |
| `button[hvButton]` | Button. Always a real button, with variants and sizes.        |
| `span[hvBadge]`    | Badge, in a tone.                                             |
| `hv-card`          | Card, with an optional heading and two projection slots.      |
| `hv-alert`         | Alert, with a tone, an optional countdown and a close button. |
| `hv-avatar`        | Avatar, falling back to initials when the image is missing.   |
| `hv-skeleton`      | Skeleton, as a line, a block or a circle.                     |

All of them are standalone, and all of them take a `class` that wins over the
component's own classes.

```html
<button hvButton [data]="{ variant: 'secondary', size: 'sm' }">Save</button>

<hv-alert tone="success" heading="Saved" [duration]="6000" [dismissible]="true">
  Your changes are stored.
</hv-alert>
```

## Dark mode

The token names are redefined under `.dark`, so the theme is a class on the
root element and nothing else:

```ts
document.documentElement.classList.toggle('dark', wantsDark);
```

No component takes a theme input. Every one of them styles itself with
`bg-muted` and friends rather than a colour, so a raw colour that slipped
through is exactly what stays light when you flip.

## Source

https://github.com/NielsLazaroms/harvest-ui
