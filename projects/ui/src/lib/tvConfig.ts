import { createTwMerge } from 'tailwind-variants/config';

// tailwind-merge does not know our named radius tokens; without this it keeps both
// classes and an override fails silently. Same for tokens added to groups it knows.

export const harvestTwMerge = createTwMerge({
  extend: {
    classGroups: {
      rounded: [{ rounded: ['button', 'card'] }],
    },
  },
});

export const tvConfig = { twMerge: harvestTwMerge };
