import { Component, computed, input, output, signal } from '@angular/core';
import type { AlertTone } from './alertTypes';
import { alertBarTone, alertIconTone, alertTrackTone, alertVariants } from './alertVariants';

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

  readonly userClass = input('', { alias: 'class' });

  /** Emits once, when the countdown runs out. */
  readonly dismissed = output<void>();

  protected readonly paused = signal(false);
  private readonly visible = signal(true);

  protected readonly iconClass = computed(() => alertIconTone[this.tone()]);
  protected readonly trackClass = computed(() => alertTrackTone[this.tone()]);
  protected readonly barClass = computed(() => alertBarTone[this.tone()]);

  protected readonly hostClasses = computed(() =>
    alertVariants({
      tone: this.tone(),
      class: `${this.userClass()} ${this.visible() ? '' : 'hidden'}`.trim(),
    }),
  );

  protected dismiss(): void {
    if (!this.visible()) return;
    this.visible.set(false);
    this.dismissed.emit();
  }
}
