# harvest-ui

De Harvest-componentenbibliotheek: `harvest-ui`, een Angular-bibliotheek
opgemaakt met Tailwind v4 en gedocumenteerd in Storybook.

De bibliotheek levert **geen gecompileerde CSS**. Ze levert componenten en één
bestand met design tokens (`projects/ui/src/theme.css`). Elk project dat de
bibliotheek gebruikt draait Tailwind zelf en importeert die tokens, dus één
token veranderen hertekent elke consumer.

## Indeling

| Pad                             | Wat het is                                                         |
| ------------------------------- | ------------------------------------------------------------------ |
| `projects/ui/src/theme.css`     | De design tokens, licht en donker. De bron van waarheid.           |
| `projects/ui/src/lib/`          | De componenten en hun stories. Zes, op een rij in `public-api.ts`. |
| `projects/ui/src/public-api.ts` | Het publieke oppervlak van het pakket.                             |
| `projects/ui/.storybook/`       | Storybook-config. `tailwind.css` haalt Tailwind en de tokens op.   |

## Commando's

```bash
npm run storybook        # Storybook op :6006
npm run build-storybook  # statische build in storybook-static/
npm test                 # vitest, één specbestand per component
npx ng build ui          # bouwt dist/ui, een installeerbaar pakket
npx ng build ui --watch --configuration development
```

`ng test` kan elke test als geslaagd melden en toch met een exitcode anders dan
nul eindigen, bij een fout die niemand opvangt. Lees de exitcode, niet de
samenvatting.

## Releasen

De bibliotheek verschijnt op npm als `harvest-ui`, vanuit
`.github/workflows/release.yml`. Die draait met de hand vanaf het Actions-tabblad
en alleen voor het account dat in de `if:`-guard staat. Hij verhoogt de versie,
bouwt, doet een droge publish, pusht de versiebump en de tag in één keer, en
publiceert als laatste. Zo komt een versie pas op npm als hij op `main` staat.

De demosite haalt de bibliotheek nog van het filesystem, niet van npm. Zie
`harvest-site/README.md`.

### Eenmalig, voor de eerste release

npm stelt geen trusted publisher in voor een pakket dat nog niet bestaat, dus de
eerste versie gaat met de hand de deur uit:

```bash
npm login
npx ng build ui
cd dist/ui
npm publish --access public
```

Wijs npm daarna naar de workflow. Dit vraagt npm 11.15.0 of nieuwer en 2FA op
het account:

```bash
npm trust github harvest-ui --file release.yml \
  --repo NielsLazaroms/harvest-ui --allow-publish
```

Hetzelfde staat op npmjs.com onder Packages, harvest-ui, Settings, Trusted
publishing. De velden zijn hoofdlettergevoelig, en `repository.url` in
`projects/ui/package.json` moet exact overeenkomen met de repository.

Zolang de repository privé is wordt er geen provenance aangemaakt. Dat kost je
de attestatie, niet de publicatie.

### Elke release daarna

Actions, "Release harvest-ui to npm", Run workflow, en dan patch, minor of major.

## Huisregels

- `@angular/core`, `@angular/common` en `tailwindcss` blijven in
  `peerDependencies`. Zet ze in `dependencies` en een consumer laadt twee kopieën
  van Angular (`NG0203`).
- Schrijf Tailwind-klassen voluit. Tailwind ziet geen klasse die pas tijdens het
  draaien ontstaat, dus `'bg-' + variant` haalt de stylesheet nooit.
- Gebruik tokenklassen (`bg-primary`, `rounded-card`), nooit kale kleuren.
- Elke publieke component wordt geëxporteerd uit `public-api.ts`.
- `theme.css` bereikt `dist/ui/theme.css` via de `assets`-regel in
  `angular.json`, en is bereikbaar als `harvest-ui/theme.css` via de
  `exports`-map in `projects/ui/package.json`. Allebei zijn nodig.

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

Vijf van de zes maken hun eigen hostelement op, dus daar landt de klasse en daar
wordt hij samengevoegd. `Card` maakt een binnenste `<article>` op, en dat kost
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

## Bekende valkuil

Draait een consumer `ng serve` tegen een `file:`-link naar `dist/ui`, start deze
watch dan **eerst**. Start je hem onder een draaiende `ng serve`, dan schrijft
hij `dist/ui` onder de consumer vandaan en blijft die hangen op
`NG1010: Unknown reference` tot er aan de kant van de consumer een bestand wordt
opgeslagen. Zie `harvest-site/README.md`.
