import { Component, computed, input } from '@angular/core';
import type { AlertTone } from './alertTypes';
import { alertVariants } from './alertVariants';

/** A panel that carries a semantic colour, for a message the reader should notice. */
@Component({
  selector: 'hv-alert',
  templateUrl: './alert.html',
  host: {
    role: 'alert',
    '[class]': 'hostClasses()',
  },
})
export class Alert {
  /** Which semantic colour the alert carries. */
  readonly tone = input<AlertTone>('info');

  /** Optional title above the message. Empty means no title. */
  readonly heading = input('');

  /** Your own classes. A utility that clashes with one of the alert's own wins. */
  readonly userClass = input('', { alias: 'class' });

  protected readonly hostClasses = computed(() =>
    alertVariants({ tone: this.tone(), class: this.userClass() }),
  );
}
