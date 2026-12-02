/** Storybook is a dev tool: it reads the stylesheets in styles/ as they are. */
export default {
  framework: '@storybook/html-vite',
  stories: ['../stories/**/*.stories.js'],
  addons: [],
  staticDirs: [{ from: '../styles', to: '/styles' }, { from: '../assets', to: '/assets' }], // assets: the Loader's loader.svg and mark.svg
};
