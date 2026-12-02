// Componenti/Avatar: DS markup (DESIGN.md § Avatar) and the shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Avatar.stories.js';
import { componentSuite } from './_component-suite.js';

const names = ['Initials', 'Small', 'Large', 'Image', 'Group'];
const { mount } = componentSuite({
  title: 'Componenti/Avatar', stories, names, rows: ['Avatar'],
});

describe('Componenti/Avatar', () => {
  it.each([
    ['Initials', ['avatar']],
    ['Small', ['avatar', 'avatar-sm']],
    ['Large', ['avatar', 'avatar-lg']],
  ])('%s is a span.avatar with initials and an aria-label naming the person', (name, classes) => {
    const a = mount(name).canvas.querySelector('span.avatar');
    for (const c of classes) expect(a.classList.contains(c), c).toBe(true);
    expect(a.getAttribute('role')).toBe('img');
    expect(a.getAttribute('aria-label')).toBe('Dana Vale');
    expect(a.textContent).toBe('DV');
  });

  it('Image is .avatar.avatar-lg holding .avatar-img with alt = the person', () => {
    const a = mount('Image').canvas.querySelector('span.avatar.avatar-lg');
    const img = a.querySelector('img.avatar-img');
    expect(img.getAttribute('alt')).toBe('Dana Vale');
    expect(a.hasAttribute('role')).toBe(false); // the image names itself; a role=img on the wrapper would hide it
    expect(img.getAttribute('src')).toBeTruthy();
  });

  it('Group is .avatar-group of avatars, each named', () => {
    const g = mount('Group').canvas.querySelector('.avatar-group');
    const all = g.querySelectorAll('.avatar');
    expect(all.length).toBeGreaterThan(1);
    for (const a of all) { expect(a.getAttribute('role')).toBe('img'); expect(a.getAttribute('aria-label')).toBeTruthy(); }
  });
});
