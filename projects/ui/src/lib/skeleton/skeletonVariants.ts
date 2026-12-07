import { tv, type VariantProps } from 'tailwind-variants';

import { tvConfig } from '../tvConfig';

export const skeletonVariants = tv(
  {
    base: 'block animate-pulse bg-muted',

    variants: {
      shape: {
        line: 'h-4 w-full rounded-button',
        block: 'h-24 w-full rounded-card',
        circle: 'size-10 rounded-button',
      },
    },

    defaultVariants: {
      shape: 'line',
    },
  },
  tvConfig,
);

export type SkeletonVariants = VariantProps<typeof skeletonVariants>;
