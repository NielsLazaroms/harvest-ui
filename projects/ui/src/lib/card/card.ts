import { Component, computed, input } from '@angular/core';
import { cardVariants } from './cardVariants';

/** A surface that groups related content, with an optional title and footer slot. */
@Component({
  selector: 'hv-card',
  templateUrl: './card.html',
})
export class Card {
  /** Shown as the card's title. Leave empty to drop the header row. */
  readonly heading = input('');

  /**
   * Your own classes. They land on the inner article, where the card's own
   * styling lives, so a clashing utility wins here as it does elsewhere.
   */
  readonly userClass = input('', { alias: 'class' });

  protected readonly articleClasses = computed(() => cardVariants({ class: this.userClass() }));
}
