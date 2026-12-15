import { createTwMerge } from 'tailwind-variants/config';

// tailwind-merge does not recognise rounded-button or rounded-card as radii, so an
// override of either fails silently without this. Colour groups take any value.

export const harvestTwMerge = createTwMerge({
  extend: {
    classGroups: {
      rounded: [{ rounded: ['button', 'card'] }],
    },
  },
});

export const tvConfig = { twMerge: harvestTwMerge };
