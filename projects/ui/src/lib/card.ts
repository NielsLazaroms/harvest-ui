import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** A surface that groups related content, with an optional title and footer slot. */
@Component({
  selector: 'hv-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="flex flex-col gap-3 rounded-card border border-border bg-surface p-5 font-sans text-surface-foreground shadow-sm"
    >
      @if (heading()) {
        <header class="flex items-start justify-between gap-3">
          <h3 class="text-lg font-semibold">{{ heading() }}</h3>
          <ng-content select="[cardAside]" />
        </header>
      }
      <div class="text-sm text-muted-foreground">
        <ng-content />
      </div>
      <footer class="mt-auto empty:hidden">
        <ng-content select="[cardFooter]" />
      </footer>
    </article>
  `,
})
export class Card {
  /** Shown as the card's title. Leave empty to drop the header row. */
  readonly heading = input('');
}
