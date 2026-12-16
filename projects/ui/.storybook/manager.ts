import { addons } from 'storybook/manager-api';

import { harvestTheme } from './theme';

addons.setConfig({
  theme: harvestTheme,
});
