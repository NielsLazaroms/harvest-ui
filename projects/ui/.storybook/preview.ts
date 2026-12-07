import { definePreview } from '@storybook/angular-vite';
import addonDocs from '@storybook/addon-docs';

import './tailwind.css';
import { harvestTheme } from './theme';

export default definePreview({
  addons: [addonDocs()],

  globalTypes: {
    theme: {
      description: 'Which Harvest theme the tokens resolve to',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },

  initialGlobals: { theme: 'light' },

  /* No component takes a theme input, so there is nothing to pass down: the
     class on <html> changes what the tokens resolve to and every story follows. */
  decorators: [
    (story, context) => {
      document.documentElement.classList.toggle('dark', context.globals['theme'] === 'dark');
      return story();
    },
  ],

  parameters: {
    docs: { theme: harvestTheme },
    controls: {
      /* Docgen lists every class member it can see, so the protected signals a
         component computes for itself showed up in the docs table with a control
         beside them, inviting someone to set a value that goes nowhere. None of
         these is an input or an output; a name that is not here stays visible,
         which is the safe way round. */
      exclude: [
        'hostClasses',
        'barClass',
        'isDisabled',
        'imageFailed',
        'showImage',
        'labelsItself',
        'initials',
        'paused',
        'dismiss',
      ],
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
