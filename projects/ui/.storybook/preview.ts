import { definePreview } from '@storybook/angular-vite';
import addonDocs from '@storybook/addon-docs';

import './tailwind.css';

export default definePreview({
  addons: [addonDocs()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
