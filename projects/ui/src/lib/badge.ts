import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type BadgeTone = 'primary' | 'neutral';

/** A small label for status or category. */
@Component({
  selector: 'hv-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span [class]="classes()"><ng-content /></span>`,
})
export class Badge {
  readonly tone = input<BadgeTone>('primary');

  private static readonly base =
    'inline-flex items-center rounded-card px-2 py-0.5 font-sans text-xs font-medium';

  private static readonly tones: Record<BadgeTone, string> = {
    primary: 'bg-primary text-primary-foreground',
    neutral: 'bg-muted text-muted-foreground',
  };

  protected readonly classes = computed(() => `${Badge.base} ${Badge.tones[this.tone()]}`);
}
