import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

/** A labelled text field. Two-way bindable through `value`. */
@Component({
  selector: 'hv-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="flex flex-col gap-1.5 font-sans">
      @if (label()) {
        <span class="text-sm font-medium text-surface-foreground">{{ label() }}</span>
      }
      <input
        class="h-10 rounded-card border border-border bg-surface px-3 text-base text-surface-foreground
               placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2
               focus-visible:outline-primary disabled:opacity-50"
        [type]="type()"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        [value]="value()"
        (input)="value.set($any($event.target).value)"
      />
      @if (hint()) {
        <span class="text-xs text-muted-foreground">{{ hint() }}</span>
      }
    </label>
  `,
})
export class Input {
  readonly label = input('');
  readonly placeholder = input('');
  readonly hint = input('');
  readonly type = input<'text' | 'email' | 'password'>('text');
  readonly disabled = input(false);

  /** The field's text. Supports `[(value)]`. */
  readonly value = model('');
}
