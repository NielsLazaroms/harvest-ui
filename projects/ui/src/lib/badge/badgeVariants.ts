import { tv, type VariantProps } from 'tailwind-variants';

export const badgeVariants = tv({
  base: 'inline-flex items-center rounded-card px-2 py-0.5 font-sans text-xs font-medium',

  variants: {
    tone: {
      primary: 'bg-primary text-primary-foreground',
      neutral: 'bg-muted text-muted-foreground',
    },
  },

  defaultVariants: {
    tone: 'primary',
  },
});

export type BadgeVariants = VariantProps<typeof badgeVariants>;
