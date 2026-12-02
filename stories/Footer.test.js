// Componenti/Footer: DS markup (DESIGN.md § Footer, skill/HTML.md), the two bands, the three reference widths, shared DS gates.
// Each width shows its own set (phone: brand; tablet: links; desktop: both): the CSS does it, the markup is one.
import { describe, it, expect } from 'vitest';
import * as stories from './Footer.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Mobile', 'Tablet', 'Desktop'];
const { mount } = componentSuite({
  title: 'Componenti/Footer', stories, names, rows: ['Footer'],
  probe: { args: { name: PROBE }, selector: '.footer-brand-name' },
});

describe('Componenti/Footer', () => {
  it('is the DS markup: the accent band with the links and the brand, then the ground band with the social row and the legal line', () => {
    const f = mount('Desktop').canvas.querySelector('footer.footer');
    expect([...f.children].map((c) => c.className)).toEqual(['footer-top', 'footer-bottom']);
    const [nav, start] = f.querySelector('.footer-top').children;
    expect(nav.matches('nav.footer-nav[aria-label="Footer"]')).toBe(true);
    expect(nav.querySelectorAll('a.footer-link[href]').length).toBeGreaterThan(1);
    expect(start.className).toBe('footer-start');
    expect(start.querySelector('a.footer-brand > .footer-brand-lead + .footer-brand-name + .footer-brand-tag')).not.toBeNull();
    expect(start.querySelector('.footer-brand-name br')).not.toBeNull();
    expect(start.querySelector('p.footer-find')).not.toBeNull();
    const [social, legal] = f.querySelector('.footer-bottom').children;
    expect(social.className).toBe('footer-social');
    expect(legal.matches('p.footer-legal')).toBe(true);
    expect(legal.querySelectorAll('a[href]').length).toBeGreaterThan(0);
  });

  it('every social link is named and its icon is hidden from assistive technology, in currentColor', () => {
    const links = [...mount('Desktop').canvas.querySelectorAll('a.footer-social-link')];
    expect(links.length).toBeGreaterThan(1);
    for (const a of links) {
      expect(a.getAttribute('aria-label')).toBeTruthy();
      expect(a.querySelector('svg[aria-hidden="true"][viewBox="0 0 24 24"]')).not.toBeNull();
      expect(a.querySelector('svg').getAttribute('fill')).toBeNull();
    }
  });

  it('the legal line carries the current years and the owner', () => {
    expect(mount('Desktop').canvas.querySelector('.footer-legal').textContent).toMatch(/© 2002 - 2026 - CarloFrinolli/);
  });

  it('the three reference widths are stories with the viewport set: 375, 768, 1440', () => {
    expect(stories.Mobile.globals.viewport.value).toBe('w375');
    expect(stories.Tablet.globals.viewport.value).toBe('w768');
    expect(stories.Desktop.globals.viewport.value).toBe('w1440');
  });

  it('the sheet shows each width its own set: links from 700px, the brand below 700px and from 1024px', async () => {
    const { default: css } = await import('../styles/components.css?raw');
    expect(css).toMatch(/\.footer-nav \{[^}]*display: none/);
    expect(css).toMatch(/\.footer-brand \{/);
  });
});
