import { Component, computed, input, output, signal } from '@angular/core';
import type { AlertTone } from './alertTypes';
import { alertVariants } from './alertVariants';

@Component({
  selector: 'hv-alert',
  templateUrl: './alert.html',
  host: {
    role: 'alert',
    '[class]': 'hostClasses()',
    '(mouseenter)': 'paused.set(true)',
    '(mouseleave)': 'paused.set(false)',
  },
})
export class Alert {
  readonly tone = input<AlertTone>('info');

  readonly heading = input('');

  /** Milliseconds before it dismisses itself. 0 keeps it on screen. */
  readonly duration = input(0);

  /** Shows a close button that dismisses the alert. */
  readonly dismissible = input(false);

  readonly closeLabel = input('Sluiten');

  readonly userClass = input('', { alias: 'class' });

  /** Emits once, when the alert is dismissed. */
  readonly dismissed = output<void>();

  protected readonly paused = signal(false);
  private readonly visible = signal(true);

  private readonly slots = computed(() => alertVariants({ tone: this.tone() }));

  protected readonly hostClasses = computed(() =>
    this.slots().root({
      class: `${this.userClass()} ${this.visible() ? '' : 'hidden'}`.trim(),
    }),
  );

  protected readonly classes = computed(() => {
    const slots = this.slots();
    return {
      icon: slots.icon(),
      close: slots.close(),
      track: slots.track(),
      bar: slots.bar(),
    };
  });

  protected dismiss(): void {
    if (!this.visible()) return;
    this.visible.set(false);
    this.dismissed.emit();
  }
}
