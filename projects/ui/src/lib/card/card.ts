import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** A surface that groups related content, with an optional title and footer slot. */
@Component({
  selector: 'hv-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './card.html',
})
export class Card {
  /** Shown as the card's title. Leave empty to drop the header row. */
  readonly heading = input('');
}
