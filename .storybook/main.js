/** Storybook is a dev tool: it reads the stylesheets in styles/ as they are.
 * The styles mount is not /styles: a story imports ../styles/*.css?raw, Vite requests that as
 * /styles/..., and a mount of the same name would answer it with bare CSS (text/css), not a module. */
export default {
  framework: '@storybook/html-vite',
  stories: ['../stories/**/*.stories.js'],
  addons: [],
  staticDirs: [{ from: '../styles', to: '/ds-styles' }, { from: '../assets', to: '/assets' }], // assets: the Loader's loader.svg and mark.svg
};
