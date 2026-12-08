import { createTwMerge } from 'tailwind-variants/config';

export const harvestTwMerge = createTwMerge({
  extend: {
    classGroups: {
      rounded: [{ rounded: ['button', 'card'] }],
    },
  },
});

export const tvConfig = { twMerge: harvestTwMerge };
