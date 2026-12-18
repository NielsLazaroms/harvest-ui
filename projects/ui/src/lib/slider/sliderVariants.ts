import { tv, type VariantProps } from 'tailwind-variants';

import { tvConfig } from '../tvConfig';

export const sliderVariants = tv(
  {
    slots: {
      root:
        'inline-flex items-center gap-2 rounded-button font-sans text-sm font-medium ' +
        'cursor-pointer text-surface-foreground transition-colors ' +
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',

      track: 'relative inline-flex shrink-0 items-center rounded-button border transition-colors',

      knob:
        'absolute left-0.5 inline-flex items-center justify-center rounded-button ' +
        'shadow-sm transition-transform',
    },

    variants: {
      size: {
        sm: { track: 'h-5 w-9', knob: 'size-4 [&_svg]:size-2.5' },
        md: { track: 'h-6 w-11', knob: 'size-5 [&_svg]:size-3' },
        lg: { track: 'h-7 w-13', knob: 'size-6 [&_svg]:size-4' },
      },

      checked: {
        true: {
          track: 'border-primary bg-primary',
          knob: 'bg-primary-foreground text-primary',
        },
        false: {
          track: 'border-border bg-muted',
          knob: 'bg-surface text-muted-foreground',
        },
      },

      disabled: {
        true: { root: 'pointer-events-none opacity-50' },
      },
    },

    compoundVariants: [
      { checked: true, size: 'sm', class: { knob: 'translate-x-3.5' } },
      { checked: true, size: 'md', class: { knob: 'translate-x-4.5' } },
      { checked: true, size: 'lg', class: { knob: 'translate-x-5.5' } },
    ],

    defaultVariants: {
      size: 'md',
      checked: false,
      disabled: false,
    },
  },
  tvConfig,
);

export type SliderVariants = VariantProps<typeof sliderVariants>;
