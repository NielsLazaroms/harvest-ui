import { create } from 'storybook/theming/create';

/**
 * Storybook's chrome in Harvest's colours, taken from harvest.nl.
 *
 * The manager runs outside the preview iframe and never loads theme.css, so
 * these are literal values rather than the tokens themselves. Change a token
 * and the stories restyle; this file does not follow.
 */
export const harvestTheme = create({
  base: 'light',

  brandTitle: 'Harvest UI',
  brandUrl: 'https://harvest.nl',
  brandTarget: '_blank',

  colorPrimary: '#174424',
  colorSecondary: '#174424',

  appBg: '#fffbf5',
  appContentBg: '#ffffff',
  appPreviewBg: '#fffbf5',
  appBorderColor: '#e4dcd3',
  appBorderRadius: 10,

  textColor: '#10121c',
  textMutedColor: '#3e3e3e',
  textInverseColor: '#ffffff',

  barBg: '#ffffff',
  barTextColor: '#3e3e3e',
  barSelectedColor: '#174424',
  barHoverColor: '#782410',

  inputBg: '#ffffff',
  inputBorder: '#e4dcd3',
  inputTextColor: '#10121c',
  inputBorderRadius: 6,

  fontBase: "'Libre Franklin', ui-sans-serif, system-ui, sans-serif",
  fontCode: 'ui-monospace, SFMono-Regular, Menlo, monospace',
});
