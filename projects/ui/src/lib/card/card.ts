import { Component, computed, input } from '@angular/core';
import { cardVariants } from './cardVariants';

@Component({
  selector: 'hv-card',
  templateUrl: './card.html',
})
export class Card {
  readonly heading = input('');

  /** Lands on the inner article. Written as a static attribute it stays on the host too. */
  readonly userClass = input('', { alias: 'class' });

  protected readonly articleClasses = computed(() => cardVariants({ class: this.userClass() }));
}
