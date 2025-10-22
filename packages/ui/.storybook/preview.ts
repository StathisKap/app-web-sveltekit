/**
 *
 *
 *
 */
import type { Preview } from '@storybook/sveltekit'
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { themes } from 'storybook/theming';
import '../src/app.css';


/**
 *
 *
 *
 */
const preview: Preview = {
  parameters: {
    docs: {
      theme: themes.dark,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    darkMode: {
      classTarget: 'html',
      darkClass: 'dark',
      lightClass: 'light',
      stylePreview: true,
    },
  },
  decorators: [
    withThemeByDataAttribute({
      themes: {
        light: 'light',
        dark: 'dark',
      },
      defaultTheme: 'light',
      attributeName: 'data-theme',
      parentSelector: 'html',
    }),
  ],
};


/**
 *
 *
 *
 */
export default preview;