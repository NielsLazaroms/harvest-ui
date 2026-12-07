# Masterclass-opdracht: bouw de Alert-component

Begin op de branch `exercise/alert`. De tests falen daar. Jouw taak is om ze
groen te krijgen zonder ze aan te passen.

```bash
git checkout exercise/alert
npm install
npm test                 # 9 failures in alert.spec.ts — je startpunt
npm run storybook        # :6006, je werk verschijnt onder Harvest/Alert
```

> Op `master` staat de uitgewerkte Alert. Werk op `exercise/alert`.

De spec is de opdracht. Alles wat de Alert moet doen staat in `alert.spec.ts`;
hieronder staat alleen wat de tests je niet kunnen vertellen.

## Wat een Alert is

Een paneel met een semantische kleur, voor een melding die de lezer moet zien:
_info_, _success_, _warning_ of _danger_. De vier tokens staan al in
`projects/ui/src/theme.css` — je hoeft geen kleuren te kiezen.

Daarnaast heeft hij een **countdown**: geef hem een `duration` in milliseconden
en er loopt een balk leeg langs de onderrand, in de kleur van de tone. Daarna
verbergt de alert zichzelf en emit hij `dismissed`. Hoveren pauzeert hem.

Laat CSS de tijd bijhouden. `@keyframes hv-drain` staat al in `theme.css`, en
`animation-play-state` pauzeert een animatie voor je. Bind daarbij álle
`animation-*` longhands op één plek inline: geef je de naam via een class en
alleen de duur inline, dan bestaat de animatie één frame lang met `0s`, is hij
meteen klaar, en is je alert weg voordat iemand hem gelezen heeft. Geen test
vangt dat af — je ziet het pas in de browser, en dan niet elke keer.

## Wat je krijgt

| Bestand            | Staat                                                            |
| ------------------ | ---------------------------------------------------------------- |
| `alert.spec.ts`    | **gegeven** — dit is "klaar". Niet aanpassen.                    |
| `alert.stories.ts` | **gegeven** — acht stories die moeten renderen als je klaar bent |
| `alertTypes.ts`    | **gegeven** — zodat spec en stories compileren                   |
| `alert.ts`         | de inputs staan er, de rest is voor jou                          |
| `alert.html`       | leeg, op één `<ng-content />` na                                 |
| `alertVariants.ts` | de vorm staat er, de klassen zijn voor jou                       |

## De conventies van deze bibliotheek

Lees deze voordat je iets schrijft. Elk antwoord staat al ergens in de repo.

1. **Klassen komen uit `tv()`**, in een `*Variants.ts` naast de component. Kijk
   naar `button/buttonVariants.ts` voor de vorm.
2. **Tokens, nooit kale kleuren.** `border-l-danger`, niet `border-l-red-700`.
3. **Templates staan in hun eigen `.html`-bestand.** `card/card.html` doet het
   projecteren van een heading, een bericht en een slot al voor.

## Klaar wanneer

`npm test` groen is en alle acht stories renderen. Let op de exit code, niet
alleen op de samenvatting: vitest kan alles groen melden en toch met 1 eindigen.

## Als je tijd over hebt

Op volgorde van wat het meeste oplevert:

1. Leid `AlertTone` af uit de `tv()`-aanroep met `VariantProps`, zoals
   `buttonTypes.ts` doet, en gooi de handgeschreven union weg.
2. Vervang `alertBarTone` door `tv` slots, zodat de root en de balk uit één
   recipe komen in plaats van uit een losse map ernaast.
3. Voeg een sluitknop toe in de hoek, zodat hij ook met de hand weg kan en niet
   alleen via de klok. Houd hem bereikbaar met het toetsenbord.
4. Voeg een `solid`-variant toe waarbij het hele paneel de kleur van de tone
   krijgt. Daar heb je `--color-*-foreground` tokens voor nodig die nog niet
   bestaan; die toevoegen hoort bij de opdracht.

## Als je vastloopt

`git diff exercise/alert master -- projects/ui/src/lib/alert` is het antwoord.
Probeer er niet naar te kijken.
