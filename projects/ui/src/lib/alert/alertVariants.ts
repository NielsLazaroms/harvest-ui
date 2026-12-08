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

export const alertIconTone: Record<AlertTone, string> = {
  info: 'text-info',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
};

export const alertTrackTone: Record<AlertTone, string> = {
  info: 'bg-info/20',
  success: 'bg-success/20',
  warning: 'bg-warning/20',
  danger: 'bg-danger/20',
};

export const alertBarTone: Record<AlertTone, string> = {
  info: 'bg-info',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
};

export type AlertVariants = VariantProps<typeof alertVariants>;
