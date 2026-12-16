import { tv, type VariantProps } from 'tailwind-variants';

import { tvConfig } from '../tvConfig';

export const buttonVariants = tv(
  {
    base:
      'inline-flex items-center justify-center gap-2 rounded-button font-sans font-medium ' +
      'cursor-pointer transition-colors ' +
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',

    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:opacity-90',
        secondary: 'bg-muted text-muted-foreground border border-border hover:bg-border',
        ghost: 'bg-transparent text-primary hover:bg-muted',
      },

      size: {
        sm: 'h-8 px-3 text-sm',
        md: 'h-10 px-4 text-base',
        lg: 'h-12 px-6 text-lg',
        xl: 'h-14 px-8 text-xl',
      },

      disabled: {
        true: 'opacity-50 pointer-events-none',
      },
    },

    defaultVariants: {
      variant: 'primary',
      size: 'md',
      disabled: false,
    },
  },
  tvConfig,
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;
