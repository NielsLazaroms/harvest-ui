import { definePreview } from '@storybook/angular-vite';
import addonDocs from '@storybook/addon-docs';

import './tailwind.css';
import { harvestTheme } from './theme';

export default definePreview({
  addons: [addonDocs()],
  parameters: {
    docs: { theme: harvestTheme },
    backgrounds: {
      options: {
        canvas: { name: 'Canvas', value: '#fffbf5' },
        surface: { name: 'Surface', value: '#ffffff' },
        forest: { name: 'Forest', value: '#174424' },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
