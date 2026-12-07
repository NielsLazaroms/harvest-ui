import { tv, type VariantProps } from 'tailwind-variants';

import { tvConfig } from '../tvConfig';

export const alertVariants = tv(
  {
    base:
      'flex flex-col gap-1 rounded-card border border-border border-l-4 bg-surface p-4 ' +
      'font-sans text-sm text-surface-foreground',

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

export type AlertVariants = VariantProps<typeof alertVariants>;
