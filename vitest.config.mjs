import { defineConfig } from 'vitest/config';

// css: true so `?raw` imports of styles/*.css return the file (vitest empties css by default)
export default defineConfig({
  test: { environment: 'jsdom', include: ['stories/**/*.test.js'], css: true },
});
