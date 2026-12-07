import { Component, computed, input } from '@angular/core';
import type { SkeletonShape } from './skeletonTypes';
import { skeletonVariants } from './skeletonVariants';

/**
 * A placeholder in the shape of the thing that is still loading.
 *
 * Hidden from assistive technology on purpose: a screen reader should hear that
 * something is loading once, from a live region you own, not once per bar.
 */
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

  /** Your own classes. Size it with `w-*` and `h-*` here rather than adding variants. */
  readonly userClass = input('', { alias: 'class' });

  protected readonly hostClasses = computed(() =>
    skeletonVariants({ shape: this.shape(), class: this.userClass() }),
  );
}
