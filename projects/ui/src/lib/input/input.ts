import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { NG_VALUE_ACCESSOR, type ControlValueAccessor } from '@angular/forms';

/**
 * A labelled text field.
 *
 * Works three ways: `[(value)]` on its own, `formControlName` / `ngModel`
 * through `ControlValueAccessor`, and the signal-forms `Field` directive,
 * whose `FormValueControl` contract is satisfied by `value` being a `model()`.
 */
@Component({
  selector: 'hv-input',
  templateUrl: './input.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Input),
      multi: true,
    },
  ],
})
export class Input implements ControlValueAccessor {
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
  /** Marks the field as required, and shows it on the label. */
  readonly required = input(false);
  /** Shows the value without allowing edits. */
  readonly readonly = input(false);
  /** The native input name, for forms that post. */
  readonly name = input('');

  /** The field's text. Supports `[(value)]`. */
  readonly value = model('');

  /** Set through `setDisabledState`, so a form can disable a field the template did not. */
  private readonly disabledByForm = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.disabledByForm());

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  /** Called from the template, so a programmatic write never looks like user input. */
  protected handleInput(next: string): void {
    this.value.set(next);
    this.onChange(next);
  }

  protected handleBlur(): void {
    this.onTouched();
  }

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabledByForm.set(isDisabled);
  }
}
