import { Component, computed, input, linkedSignal } from '@angular/core';
import type { AvatarShape, AvatarSize } from './avatarTypes';
import { avatarVariants } from './avatarVariants';

/** A person, as a picture when there is one and as their initials when there is not. */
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
  /** Picture to show. Falls back to the initials when it is missing or fails to load. */
  readonly src = input('');

  /** The person's name. Gives the initials, and labels the avatar either way. */
  readonly name = input('');

  /** `circle` uses the button radius, `square` the card radius. */
  readonly shape = input<AvatarShape>('circle');

  /** Matches the button heights, so an avatar lines up next to one. */
  readonly size = input<AvatarSize>('md');

  /** Your own classes. A utility that clashes with one of the avatar's own wins. */
  readonly userClass = input('', { alias: 'class' });

  /**
   * A broken `src` is the common case, not an edge case: fall back rather than
   * show nothing. Linked to `src` so a new picture is tried again instead of
   * inheriting the last one's failure.
   */
  protected readonly imageFailed = linkedSignal({
    source: this.src,
    computation: () => false,
  });

  protected readonly showImage = computed(() => !!this.src() && !this.imageFailed());

  /** Only claim to be an image once there is a name to announce; an empty label is worse than none. */
  protected readonly labelsItself = computed(() => !this.showImage() && !!this.name());

  /** First letters of the first and last word, so "Niels Lazaroms" gives NL. */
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
