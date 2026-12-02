// Root cause of the Fondamenta stories not loading in the browser: `.storybook/main.js` mounts
// ../styles at /styles, and Vite's dev server turns `import x from '../styles/tokens.css?raw'` into
// the request /styles/tokens.css?raw. Storybook's static middleware answers it first, with the
// bare CSS file (MIME text/css) instead of a JS module. jsdom never makes that request, so only
// this check sees it: no file imported by a story may sit at a URL a static mount serves.
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve, dirname, relative, sep } from 'node:path';
import main from '../.storybook/main.js';

const root = resolve(import.meta.dirname, '..');
const storiesDir = resolve(root, 'stories');
const sources = readdirSync(storiesDir).filter((f) => f.endsWith('.js') && !f.endsWith('.test.js'));
const mounts = main.staticDirs.map((d) => d.to.replace(/\/$/, ''));

const importsOf = (file) => {
  const text = readFileSync(resolve(storiesDir, file), 'utf8');
  return [...text.matchAll(/^\s*import\s[^'"]*?['"](\.[^'"]+)['"]/gm)].map((m) => m[1].replace(/[?#].*$/, ''));
};

describe('Storybook dev server: story imports are served by Vite, not by a static mount', () => {
  it('has static mounts to check', () => {
    expect(mounts.length).toBeGreaterThan(0);
  });

  for (const file of sources) {
    for (const spec of importsOf(file)) {
      it(`${file} imports ${spec} from a URL no static mount shadows`, () => {
        const url = '/' + relative(root, resolve(storiesDir, dirname(file), spec)).split(sep).join('/');
        const shadow = mounts.find((m) => url === m || url.startsWith(m + '/'));
        expect(shadow, `${url} is also served by the static mount ${shadow}`).toBeUndefined();
      });
    }
  }
});
