import { tv, type VariantProps } from 'tailwind-variants';

import { tvConfig } from '../tvConfig';

export const avatarVariants = tv(
  {
    base:
      'inline-flex shrink-0 select-none items-center justify-center overflow-hidden ' +
      'bg-muted font-sans font-medium text-muted-foreground',

    variants: {
      shape: {
        circle: 'rounded-button',
        square: 'rounded-card',
      },

      size: {
        sm: 'size-8 text-xs',
        md: 'size-10 text-sm',
        lg: 'size-12 text-base',
      },
    },

    defaultVariants: {
      shape: 'circle',
      size: 'md',
    },
  },
  tvConfig,
);

export type AvatarVariants = VariantProps<typeof avatarVariants>;
