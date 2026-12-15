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
