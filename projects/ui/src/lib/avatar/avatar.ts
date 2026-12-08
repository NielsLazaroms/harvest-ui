import { Component, computed, input, linkedSignal } from '@angular/core';
import type { AvatarShape, AvatarSize } from './avatarTypes';
import { avatarVariants } from './avatarVariants';

@Component({
  selector: 'hv-avatar',
  templateUrl: './avatar.html',
  host: {
    '[class]': 'hostClasses()',
    '[attr.role]': 'labelsItself() ? "img" : null',
    '[attr.aria-label]': 'labelsItself() ? name() : null',
  },
})
export class Avatar {
  /** Falls back to the initials from `name` when absent or when it fails to load. */
  readonly src = input('');

  readonly name = input('');

  /** `circle` uses the button radius, `square` the card radius. */
  readonly shape = input<AvatarShape>('circle');

  readonly size = input<AvatarSize>('md');

  readonly userClass = input('', { alias: 'class' });

  protected readonly imageFailed = linkedSignal({
    source: this.src,
    computation: () => false,
  });

  protected readonly showImage = computed(() => !!this.src() && !this.imageFailed());

  protected readonly labelsItself = computed(() => !this.showImage() && !!this.name());

  protected readonly initials = computed(() => {
    const words = this.name().trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return '';
    const letters = words.length === 1 ? [words[0]] : [words[0], words[words.length - 1]];
    return letters.map((word) => word[0].toUpperCase()).join('');
  });

  protected readonly hostClasses = computed(() =>
    avatarVariants({ shape: this.shape(), size: this.size(), class: this.userClass() }),
  );
}
