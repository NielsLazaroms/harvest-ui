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

  decorators: [
    (story, context) => {
      document.documentElement.classList.toggle('dark', context.globals['theme'] === 'dark');
      return story();
    },
  ],

  parameters: {
    docs: { theme: harvestTheme },
    controls: {
      // Internals docgen picks up. Not inputs or outputs, so not the API.
      exclude: [
        'hostClasses',
        'iconClass',
        'trackClass',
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
