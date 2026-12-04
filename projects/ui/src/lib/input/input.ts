import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

/** A labelled text field. */
@Component({
  selector: 'hv-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './input.html',
})
export class Input {
  /** Sits above the field. Leave empty to drop it. */
  readonly label = input('');
  /** Placeholder text inside the field. */
  readonly placeholder = input('');
  /** Small print under the field. */
  readonly hint = input('');
  /** The native input type. */
  readonly type = input<'text' | 'email' | 'password'>('text');
  /** Blocks interaction and dims the field. */
  readonly disabled = input(false);

  /** The field's text. Supports `[(value)]`. */
  readonly value = model('');
}
