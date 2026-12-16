# harvest-ui

Een kleine Angular-componentenbibliotheek, opgemaakt met design tokens van
Tailwind v4.

Ze levert **geen gecompileerde CSS**. Ze levert componenten en één bestand met
tokens, en de app die haar gebruikt draait Tailwind zelf. Verander een token en
elke component volgt, zonder release.

## Installeren

```bash
npm install harvest-ui
```

Peers: Angular 22 (`@angular/core`, `@angular/common`) en `tailwindcss` 4.

## Opzetten

Twee regels in je stylesheet, en ze doen er allebei toe:

```css
@import 'tailwindcss';
@import 'harvest-ui/theme.css';
@source '../node_modules/harvest-ui';
```

`theme.css` zet de tokens neer. De `@source`-regel wijst Tailwind naar het
pakket, zodat het de klassennamen ziet die de componenten gebruiken. Zonder die
regel komen de componenten onopgemaakt tevoorschijn, want Tailwind schrijft
alleen de klassen uit die het vindt in de bestanden die het scant.

## Componenten

| Selector           | Wat het is                                                       |
| ------------------ | ---------------------------------------------------------------- |
| `button[hvButton]` | Knop. Altijd een echte button, met varianten en maten.           |
| `span[hvBadge]`    | Badge, in een toon.                                              |
| `hv-card`          | Kaart, met een optionele kop en twee projectieslots.             |
| `hv-alert`         | Melding, met een toon, een optionele aftelbalk en een sluitknop. |
| `hv-avatar`        | Avatar, die terugvalt op initialen als de afbeelding ontbreekt.  |
| `hv-skeleton`      | Skelet, als regel, blok of cirkel.                               |

Ze zijn allemaal standalone, en ze nemen allemaal een `class` die wint van de
eigen klassen van de component.

```html
<button hvButton [data]="{ variant: 'secondary', size: 'sm' }">Opslaan</button>

<hv-alert tone="success" heading="Gelukt" [duration]="6000" [dismissible]="true">
  Je wijzigingen zijn opgeslagen.
</hv-alert>
```

De sluitknop van `hv-alert` heeft "Sluiten" als `aria-label`. Werk je in een
andere taal, zet dan `closeLabel`.

## Donker thema

De tokennamen krijgen onder `.dark` andere waarden, dus het thema is een klasse
op het rootelement en verder niets:

```ts
document.documentElement.classList.toggle('dark', wantsDark);
```

Geen enkele component neemt een thema-input. Ze maken zich allemaal op met
`bg-muted` en soortgenoten in plaats van met een kleur, dus een kale kleur die
erdoorheen glipte is precies wat licht blijft als je omschakelt.

## Bron

https://github.com/NielsLazaroms/harvest-ui
