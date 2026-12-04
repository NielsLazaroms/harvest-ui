import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * The Harvest button.
 *
 * Classes are written out in full so Tailwind can find them; a class built at
 * runtime (`'bg-' + variant`) would never reach the generated stylesheet.
 */
@Component({
  selector: 'hv-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      [class]="classes()"
      [disabled]="disabled()"
      [type]="type()"
      (click)="pressed.emit($event)"
    >
      <ng-content />
    </button>
  `,
})
export class Button {
  /** Visual weight of the button. */
  readonly variant = input<ButtonVariant>('primary');
  /** Height and padding of the button. */
  readonly size = input<ButtonSize>('md');
  /** Blocks interaction and dims the button. */
  readonly disabled = input(false);
  /** The native button type, for use inside a form. */
  readonly type = input<'button' | 'submit' | 'reset'>('button');

  /** Emits the native click event, unless the button is disabled. */
  readonly pressed = output<MouseEvent>();

  private static readonly base =
    'inline-flex items-center justify-center gap-2 rounded-card font-sans font-medium ' +
    'transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50 ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

  private static readonly variants: Record<ButtonVariant, string> = {
    primary: 'bg-primary text-primary-foreground hover:opacity-90',
    secondary: 'bg-muted text-muted-foreground border border-border hover:bg-border',
    ghost: 'bg-transparent text-primary hover:bg-muted',
  };

  private static readonly sizes: Record<ButtonSize, string> = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4 text-base',
    lg: 'h-12 px-6 text-lg',
  };

  protected readonly classes = computed(
    () => `${Button.base} ${Button.variants[this.variant()]} ${Button.sizes[this.size()]}`,
  );
}
