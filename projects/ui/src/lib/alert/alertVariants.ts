import { tv, type VariantProps } from 'tailwind-variants';

import { tvConfig } from '../tvConfig';
import type { AlertTone } from './alertTypes';

export const alertVariants = tv(
  {
    base:
      'relative flex flex-col gap-1 overflow-hidden rounded-card border border-border ' +
      'border-l-4 bg-surface p-4 font-sans text-sm text-surface-foreground',

    variants: {
      tone: {
        info: 'border-l-info',
        success: 'border-l-success',
        warning: 'border-l-warning',
        danger: 'border-l-danger',
      },
    },

    defaultVariants: {
      tone: 'info',
    },
  },
  tvConfig,
);

/** The countdown bar's fill, per tone. */
export const alertBarTone: Record<AlertTone, string> = {
  info: 'bg-info',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
};

export type AlertVariants = VariantProps<typeof alertVariants>;
