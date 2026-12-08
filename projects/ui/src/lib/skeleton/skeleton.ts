import { Component, computed, input } from '@angular/core';
import type { SkeletonShape } from './skeletonTypes';
import { skeletonVariants } from './skeletonVariants';

@Component({
  selector: 'hv-skeleton',
  templateUrl: './skeleton.html',
  host: {
    'aria-hidden': 'true',
    '[class]': 'hostClasses()',
  },
})
export class Skeleton {
  /** `line` for text, `block` for a card or image, `circle` for an avatar. */
  readonly shape = input<SkeletonShape>('line');

  readonly userClass = input('', { alias: 'class' });

  protected readonly hostClasses = computed(() =>
    skeletonVariants({ shape: this.shape(), class: this.userClass() }),
  );
}
