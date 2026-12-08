import { Component, computed, input } from '@angular/core';
import { cardVariants } from './cardVariants';

@Component({
  selector: 'hv-card',
  templateUrl: './card.html',
})
export class Card {
  readonly heading = input('');

  readonly userClass = input('', { alias: 'class' });

  protected readonly articleClasses = computed(() => cardVariants({ class: this.userClass() }));
}
