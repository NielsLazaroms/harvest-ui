import { tv, type VariantProps } from 'tailwind-variants';

import { tvConfig } from '../tvConfig';

export const alertVariants = tv(
  {
    slots: {
      root:
        'relative flex items-start gap-3 overflow-hidden rounded-card border ' +
        'p-4 font-sans text-sm text-surface-foreground',

      icon: 'mt-px shrink-0',

      close:
        '-mt-1 -mr-1 ml-auto shrink-0 cursor-pointer rounded-button p-1 ' +
        'text-muted-foreground transition-colors hover:text-surface-foreground ' +
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',

      track: 'pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden',

      bar: 'block h-full origin-left',
    },

    variants: {
      tone: {
        info: {
          root: 'border-info/30 bg-info/10',
          icon: 'text-info',
          track: 'bg-info/20',
          bar: 'bg-info',
        },
        success: {
          root: 'border-success/30 bg-success/10',
          icon: 'text-success',
          track: 'bg-success/20',
          bar: 'bg-success',
        },
        warning: {
          root: 'border-warning/30 bg-warning/10',
          icon: 'text-warning',
          track: 'bg-warning/20',
          bar: 'bg-warning',
        },
        danger: {
          root: 'border-danger/30 bg-danger/10',
          icon: 'text-danger',
          track: 'bg-danger/20',
          bar: 'bg-danger',
        },
      },
    },

    defaultVariants: {
      tone: 'info',
    },
  },
  tvConfig,
);

export type AlertVariants = VariantProps<typeof alertVariants>;
