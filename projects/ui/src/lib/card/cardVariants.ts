import { tv, type VariantProps } from 'tailwind-variants';

import { tvConfig } from '../tvConfig';

export const cardVariants = tv(
  {
    base:
      'flex flex-col gap-3 rounded-card border border-border bg-surface p-5 ' +
      'font-sans text-surface-foreground shadow-sm',
  },
  tvConfig,
);

export type CardVariants = VariantProps<typeof cardVariants>;
