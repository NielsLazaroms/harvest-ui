import { createTwMerge } from 'tailwind-variants/config';

// Radius only. tailwind-merge rejects rounded-button and rounded-card as radii it
// does not recognise, so without this it keeps both classes and an override fails
// silently. Colours need no entry; its colour groups take any value.

export const harvestTwMerge = createTwMerge({
  extend: {
    classGroups: {
      rounded: [{ rounded: ['button', 'card'] }],
    },
  },
});

export const tvConfig = { twMerge: harvestTwMerge };
