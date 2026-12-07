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
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
