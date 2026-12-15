import { Component, ElementRef, computed, inject, input } from '@angular/core';
import type { ButtonTypes } from './buttonTypes';
import { buttonVariants } from './buttonVariants';

@Component({
  selector: 'button[hvButton], a[hvButton]',
  templateUrl: './button.html',
  host: {
    '[class]': 'hostClasses()',
    '[attr.aria-disabled]': 'isDisabled() ? "true" : null',
    '[attr.disabled]': 'isDisabled() && !isAnchor ? "" : null',
    '[attr.tabindex]': 'isDisabled() ? "-1" : null',
  },
})
export class Button {
  /** Appearance and state together: variant, size, disabled. */
  readonly data = input<Partial<ButtonTypes>>({});

  readonly userClass = input('', { alias: 'class' });

  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);

  protected readonly isAnchor = this.host.nativeElement.tagName === 'A';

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
