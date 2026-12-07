import { tv, type VariantProps } from 'tailwind-variants';

import { tvConfig } from '../tvConfig';

export const badgeVariants = tv(
  {
    base: 'inline-flex items-center rounded-button px-2 py-0.5 font-sans text-xs font-medium',

    variants: {
      tone: {
        primary: 'bg-accent text-accent-foreground',
        neutral: 'bg-muted text-muted-foreground',
      },
    },

    defaultVariants: {
      tone: 'primary',
    },
  },
  tvConfig,
);

export type BadgeVariants = VariantProps<typeof badgeVariants>;
