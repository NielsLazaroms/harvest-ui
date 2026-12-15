# Masterclass-opdracht: bouw de Alert-component

Begin op de branch `exercise/alert`; op `main` staat de uitgewerkte Alert.
Dertien tests in `alert.spec.ts` falen daar. Maak ze groen zonder ze aan te
passen, en zorg dat de acht stories renderen. De spec is de opdracht —
hieronder staat alleen wat de tests je niet vertellen.

```bash
git checkout exercise/alert
npm install
npm test            # 13 failures, je startpunt. Let op de exit code: vitest
                    # kan alles groen melden en toch met 1 eindigen.
npm run storybook   # :6006, onder Harvest/Alert
```

Gegeven zijn `alert.spec.ts`, `alert.stories.ts` en `alertTypes.ts`. Van jou
zijn `alert.ts`, `alert.html` en `alertVariants.ts`.

## De countdown

Laat CSS de tijd bijhouden: `@keyframes hv-drain` staat in `theme.css`, en
`animation-play-state` pauzeert een animatie voor je. Bind álle `animation-*`
longhands op één plek inline — geef je de naam via een class en alleen de duur
inline, dan bestaat de animatie één frame lang met `0s` en is je alert weg
voordat iemand hem gelezen heeft. Geen test vangt dat af; je ziet het in de
browser, en niet elke keer.

## De iconen

Plak ze, teken ze niet zelf. Vier losse `<svg>`-elementen; waar ze hangen
en hoe je de juiste kiest is aan jou.

```html
<!-- info -->
<svg viewBox="0 0 20 20" fill="currentColor" class="size-4">
  <path
    fill-rule="evenodd"
    d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM9 6a1 1 0 1 1 2 0 1 1 0 0 1-2 0Zm.25 2.5a.75.75 0 0 0 0 1.5v3.25a.75.75 0 0 0 1.5 0V9.25a.75.75 0 0 0-.75-.75h-.75Z"
    clip-rule="evenodd"
  />
</svg>

<!-- success -->
<svg viewBox="0 0 20 20" fill="currentColor" class="size-4">
  <path
    fill-rule="evenodd"
    d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.7-9.9a.75.75 0 0 0-1.2-.9l-3 4-1.5-1.5a.75.75 0 1 0-1.1 1.1l2.1 2.1c.3.3.9.3 1.1-.1l3.6-4.7Z"
    clip-rule="evenodd"
  />
</svg>

<!-- warning -->
<svg viewBox="0 0 20 20" fill="currentColor" class="size-4">
  <path
    fill-rule="evenodd"
    d="M8.5 2.7c.7-1.2 2.4-1.2 3 0l6.3 10.9c.7 1.2-.2 2.6-1.5 2.6H3.7c-1.3 0-2.2-1.4-1.5-2.6L8.5 2.7ZM10 6a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 10 6Zm0 7.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
    clip-rule="evenodd"
  />
</svg>

<!-- danger -->
<svg viewBox="0 0 20 20" fill="currentColor" class="size-4">
  <path
    fill-rule="evenodd"
    d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm-2.3-10.3a.75.75 0 0 1 1.1 0L10 8.9l1.2-1.2a.75.75 0 1 1 1.1 1.1L11.1 10l1.2 1.2a.75.75 0 1 1-1.1 1.1L10 11.1l-1.2 1.2a.75.75 0 1 1-1.1-1.1L8.9 10 7.7 8.8a.75.75 0 0 1 0-1.1Z"
    clip-rule="evenodd"
  />
</svg>
```

## De conventies van deze bibliotheek

Elk antwoord staat al ergens in de repo.

1. **Klassen komen uit `tv()`**, in een `*Variants.ts` naast de component.
   `button/buttonVariants.ts` laat de vorm zien.
2. **Tokens, nooit kale kleuren.** `border-l-danger`, niet `border-l-red-700`.
3. **Templates staan in hun eigen `.html`.** `card/card.html` doet een
   optionele heading uit een input en twee projectieslots al voor.

## Als je tijd over hebt

1. Leid `AlertTone` af uit de `tv()`-aanroep met `VariantProps`, zoals
   `buttonTypes.ts` doet, in plaats van de handgeschreven union.
2. Vervang `alertTone` door `tv` slots, zodat root, icoon en balk uit één recipe komen.
3. Voeg een sluitknop toe die ook met het toetsenbord bereikbaar is.
4. Voeg een `solid`-variant toe; daar horen `--color-*-foreground` tokens bij
   die nog niet bestaan.

## Als je vastloopt

`git diff exercise/alert main -- projects/ui/src/lib/alert` is het antwoord.
Probeer er niet naar te kijken.
