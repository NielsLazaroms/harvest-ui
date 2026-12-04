import { Component, computed, input } from '@angular/core';
import type { BadgeTypes } from './badgeTypes';
import { badgeVariants } from './badgeVariants';

/** A small label for status or category, applied to a native span. */
@Component({
  selector: 'span[hvBadge]',
  templateUrl: './badge.html',
  host: {
    '[class]': 'hostClasses()',
  },
})
export class Badge {
  /** Appearance of the badge. */
  readonly data = input<Partial<BadgeTypes>>({});

  protected readonly hostClasses = computed(() => badgeVariants({ tone: this.data().tone }));
}
