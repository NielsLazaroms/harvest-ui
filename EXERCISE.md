# Masterclass-opdracht: bouw de Alert-component

Begin op de branch `exercise/alert`. De tests falen daar. Jouw taak is om ze
groen te krijgen zonder ze aan te passen.

```bash
git checkout exercise/alert
npm install
npm test                 # 10 failures in alert.spec.ts — je startpunt
npm run storybook        # :6006, je werk verschijnt onder Harvest/Alert
```

> Op `master` staat de uitgewerkte Alert. Werk op `exercise/alert`.

## Wat een Alert is

Een paneel met een semantische kleur, voor een melding die de lezer moet zien:
_info_, _success_, _warning_ of _danger_. De vier tokens staan al in
`projects/ui/src/theme.css` — je hoeft geen kleuren te kiezen.

Daarnaast heeft hij een **countdown**: geef hem een `duration` in milliseconden
en er loopt een balk leeg langs de onderrand, in de kleur van de tone. Daarna
verbergt de alert zichzelf en emit hij `dismissed`. Hoveren pauzeert hem.

Laat CSS de tijd bijhouden. `@keyframes hv-drain` staat al in `theme.css`, en
`animation-play-state` pauzeert een animatie voor je. Met een `setTimeout` kom
je er ook, maar dan moet je voor pauzeren-bij-hover zelf de resterende
milliseconden bijhouden — en hem opruimen bij destroy.

## Wat je krijgt

| Bestand            | Staat                                                            |
| ------------------ | ---------------------------------------------------------------- |
| `alertTypes.ts`    | **gegeven** — de API die je moet ondersteunen                    |
| `alert.spec.ts`    | **gegeven** — dit is "klaar". Niet aanpassen.                    |
| `alert.stories.ts` | **gegeven** — acht stories die moeten renderen als je klaar bent |
| `alert.ts`         | stub — voor jou                                                  |
| `alert.html`       | stub — voor jou                                                  |
| `alertVariants.ts` | stub — voor jou                                                  |
| `index.ts`         | stub — er mist één regel                                         |
| `public-api.ts`    | er mist één regel                                                |

## De conventies van deze bibliotheek

Lees deze voordat je iets schrijft. Elk antwoord staat al ergens in de repo.

1. **Welke vorm?** `Button` en `Badge` gebruiken een attribute selector op een
   echt element, met één `data`-object. `Card` is een element-component met
   losse inputs. In de README staat welke regel wanneer geldt. Alert volgt er
   één van — bepaal welke, en waarom, voordat je begint.
2. **Klassen komen uit `tv()`**, in een `*Variants.ts` naast de component. Kijk
   naar `button/buttonVariants.ts` voor de vorm.
3. **Geef `tvConfig` mee** als tweede argument aan `tv()`, zoals Button en Badge
   doen. Laat je hem weg, dan faalt precies één test — lees de melding, die
   vertelt je exact wat er stuk is.
4. **Tokens, nooit kale kleuren.** `border-l-danger`, niet `border-l-red-700`.
5. **Templates staan in hun eigen `.html`-bestand.**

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
