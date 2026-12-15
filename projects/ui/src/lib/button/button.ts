import { Component, computed, input } from '@angular/core';
import type { ButtonTypes } from './buttonTypes';
import { buttonVariants } from './buttonVariants';

@Component({
  selector: 'button[hvButton]',
  templateUrl: './button.html',
  host: {
    '[class]': 'hostClasses()',
    '[attr.disabled]': 'isDisabled() ? "" : null',
  },
})
export class Button {
  /** Appearance and state together: variant, size, disabled. */
  readonly data = input<Partial<ButtonTypes>>({});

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
