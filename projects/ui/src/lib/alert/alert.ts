import { Component, computed, input, output, signal } from '@angular/core';
import type { AlertTone } from './alertTypes';
import { alertBarTone, alertVariants } from './alertVariants';

/** A panel that carries a semantic colour, for a message the reader should notice. */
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
  /** Which semantic colour the alert carries. */
  readonly tone = input<AlertTone>('info');

  /** Optional title above the message. Empty means no title. */
  readonly heading = input('');

  /** Milliseconds before the alert dismisses itself. 0 keeps it on screen. */
  readonly duration = input(0);

  /** Your own classes. A utility that clashes with one of the alert's own wins. */
  readonly userClass = input('', { alias: 'class' });

  /** Emits once, when the countdown runs out. */
  readonly dismissed = output<void>();

  /** The bar is a CSS animation, so hovering pauses the countdown for free. */
  protected readonly paused = signal(false);
  private readonly visible = signal(true);

  protected readonly barClass = computed(() => alertBarTone[this.tone()]);

  protected readonly barStyle = computed(() => `hv-drain ${this.duration()}ms linear forwards`);

  protected readonly hostClasses = computed(() =>
    alertVariants({
      tone: this.tone(),
      class: `${this.userClass()} ${this.visible() ? '' : 'hidden'}`.trim(),
    }),
  );

  /** Called when the bar's animation ends, which is also when the time is up. */
  protected dismiss(): void {
    if (!this.visible()) return;
    this.visible.set(false);
    this.dismissed.emit();
  }
}
