import { tv, type VariantProps } from 'tailwind-variants';

import { tvConfig } from '../tvConfig';
import type { AlertTone } from './alertTypes';

export const alertVariants = tv(
  {
    base:
      'relative flex items-start gap-3 overflow-hidden rounded-card border ' +
      'p-4 font-sans text-sm text-surface-foreground',

    variants: {
      tone: {
        info: 'border-info/30 bg-info/10',
        success: 'border-success/30 bg-success/10',
        warning: 'border-warning/30 bg-warning/10',
        danger: 'border-danger/30 bg-danger/10',
      },
    },

    defaultVariants: {
      tone: 'info',
    },
  },
  tvConfig,
);

export const alertTone: Record<AlertTone, { icon: string; track: string; bar: string }> = {
  info: { icon: 'text-info', track: 'bg-info/20', bar: 'bg-info' },
  success: { icon: 'text-success', track: 'bg-success/20', bar: 'bg-success' },
  warning: { icon: 'text-warning', track: 'bg-warning/20', bar: 'bg-warning' },
  danger: { icon: 'text-danger', track: 'bg-danger/20', bar: 'bg-danger' },
};

export type AlertVariants = VariantProps<typeof alertVariants>;
