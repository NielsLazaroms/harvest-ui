import { Component, computed, input } from '@angular/core';
import type { BadgeTypes } from './badgeTypes';
import { badgeVariants } from './badgeVariants';

@Component({
  selector: 'span[hvBadge]',
  templateUrl: './badge.html',
  host: {
    '[class]': 'hostClasses()',
  },
})
export class Badge {
  /** Appearance: which tone the badge carries. */
  readonly data = input<Partial<BadgeTypes>>({});

  readonly userClass = input('', { alias: 'class' });

  protected readonly hostClasses = computed(() =>
    badgeVariants({ tone: this.data().tone, class: this.userClass() }),
  );
}
