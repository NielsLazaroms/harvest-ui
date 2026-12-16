import { Component, computed, input, model } from '@angular/core';
import type { SliderSize } from './sliderTypes';
import { sliderVariants } from './sliderVariants';

@Component({
  selector: 'button[hvSlider]',
  templateUrl: './slider.html',
  host: {
    type: 'button',
    role: 'switch',
    '[class]': 'classes().root',
    '[attr.aria-checked]': 'checked()',
    '[attr.disabled]': 'disabled() ? "" : null',
    '(click)': 'toggle()',
  },
})
export class Slider {
  /** On or off. Reads and writes, so `[(checked)]` works. */
  readonly checked = model(false);

  readonly size = input<SliderSize>('md');

  readonly disabled = input(false);

  readonly userClass = input('', { alias: 'class' });

  protected readonly classes = computed(() => {
    const slots = sliderVariants({
      size: this.size(),
      checked: this.checked(),
      disabled: this.disabled(),
    });
    return {
      root: slots.root({ class: this.userClass() }),
      track: slots.track(),
      knob: slots.knob(),
    };
  });

  protected toggle(): void {
    if (this.disabled()) return;
    this.checked.set(!this.checked());
  }
}
