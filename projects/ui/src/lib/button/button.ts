import { Component, computed, input } from '@angular/core';
import type { ButtonTypes } from './buttonTypes';
import { buttonVariants } from './buttonVariants';

@Component({
  selector: 'button[hvButton]',
  templateUrl: './button.html',
  host: {
    '[class]': 'hostClasses()',
    '[attr.disabled]': 'data().disabled ? "" : null',
  },
})
export class Button {
  /** Appearance and state together: variant, size, disabled. */
  readonly data = input<Partial<ButtonTypes>>({});

  readonly userClass = input('', { alias: 'class' });

  protected readonly hostClasses = computed(() =>
    buttonVariants({ ...this.data(), class: this.userClass() }),
  );
}
