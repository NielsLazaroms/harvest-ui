# harvest-ui

De Harvest-componentenbibliotheek: `harvest-ui`, een Angular-bibliotheek
opgemaakt met Tailwind v4.

De bibliotheek levert **geen gecompileerde CSS**. Ze levert componenten en één
bestand met design tokens (`projects/ui/src/theme.css`). Elk project dat de
bibliotheek gebruikt draait Tailwind zelf en importeert die tokens, dus één
token veranderen hertekent elke consumer.

## Indeling

| Pad                             | Wat het is                                               |
| ------------------------------- | -------------------------------------------------------- |
| `projects/ui/src/theme.css`     | De design tokens, licht en donker. De bron van waarheid. |
| `projects/ui/src/lib/`          | De componenten, op een rij in `public-api.ts`.           |
| `projects/ui/src/public-api.ts` | Het publieke oppervlak van het pakket.                   |
| `projects/ui/.storybook/`       | Storybook-config, niet op `main`. Zie Branches.          |
| `scripts/merge-branch.mjs`      | Haalt een zijbranch hierheen. Zie Branches.              |

## Commando's

```bash
npm test                 # vitest, één specbestand per component
npx ng build ui          # bouwt dist/ui, een installeerbaar pakket
npx ng build ui --watch --configuration development
```

`ng test` kan elke test als geslaagd melden en toch met een exitcode anders dan
nul eindigen, bij een fout die niemand opvangt. Lees de exitcode, niet de
samenvatting.

## Branches

`main` draagt de bibliotheek zelf, zes componenten. Daarnaast staan er twee
zijbranches, die op elkaar stapelen:

| Branch      | Wat erin zit                                                               |
| ----------- | -------------------------------------------------------------------------- |
| `storybook` | De Storybook-config, een story per component, en `hv-slider` zonder story. |
| `release`   | Hetzelfde, plus de stories van de slider. De eindstand.                    |

De devDependencies staan op alle drie, met opzet: zo zijn `package.json` en de
lockfile gelijk, en kost heen en weer schakelen geen installatie.

Zo haal je er een hierheen, in de branch waar je staat:

```bash
npm run add-storybook
npm run add-release
```

Dat haalt `origin/<branch>` op en merget die. Installeren doet het alleen als de
merge echt aan de dependencies komt, en pushen doet het nooit, want op
`origin/main` horen ze niet. Terugdraaien:

```bash
git reset --hard ORIG_HEAD
```

Je eigen component en de slider zetten allebei een regel onderaan
`public-api.ts`, en dat is precies waar een merge zou botsen. `.gitattributes`
zet daar `merge=union` op, dus git houdt allebei de regels en vraagt niets.

Zodra Storybook er is, hier of op een van de twee branches zelf:

```bash
npm run storybook        # Storybook op :6006
npm run build-storybook  # statische build in storybook-static/
npm run test-storybook   # draait elke story als test
```

Dat laatste is de Vitest-addon: hij rendert elke story in een echte Chromium
en laat hem vallen zodra er iets gooit. Dat draait los van `npm test`, die in
jsdom de specbestanden doet. Eerste keer kost het een browser van Playwright:

```bash
npx playwright install chromium
```

Andersom, als `main` iets nieuws heeft dat een zijbranch moet volgen:

```bash
git switch storybook
git merge main
```

Publiceren gebeurt alleen vanaf `main`: de workflow weigert op elke andere
branch. Wat er mee moet, mergt dus eerst naar `main`. De stories gaan nooit mee
het pakket in, want `tsconfig.lib.json` sluit `*.stories.ts` uit.

De workflow bumpt het versienummer zelf en vraagt bij het starten welk deel
omhoog gaat. Zet de eerstvolgende op `major`, dan wordt het 1.0.0. Dat is geen
cosmetiek: onder 1.0 doet een `^`-bereik bij een consument alsof het een `~` is,
dus `^0.2.0` pakt 0.3.0 niet op en `^1.0.0` pakt 1.1.0 wel.

## Het donkere thema

`theme.css` draagt een tweede set waarden voor dezelfde tokennamen onder
`.dark`. Zet de klasse op het rootelement en de rest volgt:

```ts
document.documentElement.classList.toggle('dark', wantsDark);
```

Geen enkele component neemt een thema-input en geen enkele hoeft te veranderen,
omdat ze zich allemaal opmaken met `bg-muted` en soortgenoten in plaats van met
een kleur. Een kale kleur die langs de review glipte is precies wat licht blijft,
waardoor de schakelaar net zo goed een goedkope controle is als een functie.

De `dark:`-variant hangt aan de klasse en niet aan `prefers-color-scheme`, dus
`dark:`-utilities bij een consumer volgen dezelfde schakelaar. Componenten
zouden hem niet nodig moeten hebben.

## Klassen van een component overschrijven

Elke component neemt een `class` zoals elk element, en een utility die botst met
een eigen klasse wint:

```html
<button hvButton class="bg-amber-300">Eigen kleur</button>
```

`bg-primary` wordt dan nooit uitgeschreven, dus niets hangt af van specificiteit
of van de volgorde waarin Tailwind zijn regels toevallig neerzet. Klassen die
niet botsen (`mt-4`) blijven gewoon staan.

Op `Card` na maakt elke component zijn eigen hostelement op, dus daar landt de
klasse en daar wordt hij samengevoegd. `Card` maakt een binnenste `<article>` op, en dat kost
iets dat de moeite van het weten waard is: een gebonden `[class]` komt alleen bij
de article, terwijl een statische `class="p-8"` _ook_ op de `hv-card`-host blijft
staan, omdat Angular het letterlijke attribuut laat staan én aan de input geeft.
Ruimte die je zo schrijft wordt twee keer toegepast, één keer buiten de rand en
één keer erbinnen. Bind hem, of zet layout op een wrapper.

Dit loopt via `tailwind-variants`, dat voor standaardschalen zelf samenvoegt.
Onze radiusschaal heeft namen in plaats van cijfers, dus `rounded-button` en
`rounded-card` staan in `projects/ui/src/lib/tvConfig.ts`. **Voeg je een token
toe aan een groep die tailwind-merge al kent, dan moet het daar ook bij**, anders
werken overrides van die utility stilletjes niet meer.
