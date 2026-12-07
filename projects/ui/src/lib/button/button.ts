import { Component, computed, input } from '@angular/core';
import type { ButtonTypes } from './buttonTypes';
import { buttonVariants } from './buttonVariants';

/** The Harvest button, applied to a native button or anchor. */
@Component({
  selector: 'button[hvButton], a[hvButton]',
  templateUrl: './button.html',
  host: {
    '[class]': 'hostClasses()',
    '[attr.aria-disabled]': 'isDisabled() ? "true" : null',
    '[attr.disabled]': 'isDisabled() ? "" : null',
    '[attr.tabindex]': 'isDisabled() ? "-1" : null',
  },
})
export class Button {
  /** Appearance and state of the button. */
  readonly data = input<Partial<ButtonTypes>>({});

  /**
   * Your own classes. A utility that clashes with one of the button's own wins:
   * `class="bg-amber-300"` drops `bg-primary` rather than fighting it on specificity.
   */
  readonly userClass = input('', { alias: 'class' });

  protected readonly isDisabled = computed(() => !!this.data().disabled);

  protected readonly hostClasses = computed(() =>
    buttonVariants({
      variant: this.data().variant,
      size: this.data().size,
      disabled: this.data().disabled,
      class: this.userClass(),
    }),
  );
}
