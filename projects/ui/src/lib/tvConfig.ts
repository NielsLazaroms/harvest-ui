import { createTwMerge } from 'tailwind-variants/config';

/**
 * tailwind-merge resolves `bg-primary` against `bg-amber-300` by itself, because
 * any `bg-*` belongs to one group. Our radius scale is named rather than numeric,
 * so it has to be declared: without this, `rounded-none` and `rounded-button`
 * both survive and the winner is whichever rule Tailwind happens to emit last.
 */
export const harvestTwMerge = createTwMerge({
  extend: {
    classGroups: {
      rounded: [{ rounded: ['button', 'card'] }],
    },
  },
});

export const tvConfig = { twMerge: harvestTwMerge };
