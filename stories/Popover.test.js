// Componenti/Popover: DS markup (DESIGN.md § Popover), the hint behaviour (hover, focus, leave, blur, Escape), shared DS gates.
// jsdom has no Popover API: _stubs.js records showPopover/hidePopover. Light dismiss of the auto popover is the browser's.
import { describe, it, expect, beforeAll } from 'vitest';
import * as stories from './Popover.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';
import { installBrowserStubs, isPopoverOpen } from './_stubs.js';

beforeAll(installBrowserStubs);

const names = ['Simple', 'Open', 'Hint'];
const { mount } = componentSuite({
  title: 'Componenti/Popover', stories, names, rows: ['Popover', 'Button'],
  probe: { args: { title: PROBE }, selector: '.popover-title' },
});
const parts = (canvas) => ({ trigger: canvas.querySelector('button[popovertarget]'), pop: canvas.querySelector('.popover') });
const fire = (node, type, init) => node.dispatchEvent(new MouseEvent(type, init));
const esc = () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

describe('Componenti/Popover', () => {
  it('Simple is the DS example: a popover attribute, a popovertarget button, title and body', () => {
    const { trigger, pop } = parts(mount('Simple').canvas);
    expect(pop.hasAttribute('popover')).toBe(true);
    expect(pop.getAttribute('popover')).toBe('');
    expect(trigger.getAttribute('popovertarget')).toBe(pop.id);
    expect(pop.querySelector('p.popover-title')).not.toBeNull();
    expect(pop.querySelector('p.popover-body')).not.toBeNull();
  });

  it('Open: the play opens it', async () => {
    const { story, canvas } = mount('Open');
    await story.play({ canvasElement: canvas });
    expect(isPopoverOpen(parts(canvas).pop)).toBe(true);
  });

  describe('Hint (the owner, 2026-10-22: opens on hover and on focus, as popover="manual")', () => {
    const hint = () => { const { canvas } = mount('Hint'); return parts(canvas); };

    it('is popover="manual" on a popovertarget trigger', () => {
      const { trigger, pop } = hint();
      expect(pop.getAttribute('popover')).toBe('manual');
      expect(trigger.getAttribute('popovertarget')).toBe(pop.id);
    });

    it('hover opens it, leaving closes it', () => {
      const { trigger, pop } = hint();
      fire(trigger, 'mouseenter');
      expect(isPopoverOpen(pop)).toBe(true);
      fire(trigger, 'mouseleave');
      expect(isPopoverOpen(pop)).toBe(false);
    });

    it('it stays while the pointer crosses into the panel, and closes when it leaves the panel', () => {
      const { trigger, pop } = hint();
      fire(trigger, 'mouseenter');
      fire(trigger, 'mouseleave', { relatedTarget: pop });
      expect(isPopoverOpen(pop)).toBe(true);
      fire(pop, 'mouseleave', { relatedTarget: document.body });
      expect(isPopoverOpen(pop)).toBe(false);
    });

    it('focus opens it, blur closes it', () => {
      const { trigger, pop } = hint();
      trigger.focus();
      expect(isPopoverOpen(pop)).toBe(true);
      trigger.blur();
      expect(isPopoverOpen(pop)).toBe(false);
    });

    it('Escape closes it', () => {
      const { trigger, pop } = hint();
      trigger.focus();
      esc();
      expect(isPopoverOpen(pop)).toBe(false);
    });

    it('a click opens it (touch) and does not toggle it shut after a hover; the native toggle is cancelled', () => {
      const { trigger, pop } = hint();
      fire(trigger, 'mouseenter');
      const ev = new MouseEvent('click', { bubbles: true, cancelable: true });
      trigger.dispatchEvent(ev);
      expect(isPopoverOpen(pop)).toBe(true);
      expect(ev.defaultPrevented).toBe(true);
    });

    it('the Escape listener leaves with the story', () => {
      const { canvas } = mount('Hint');
      const { trigger, pop } = parts(canvas);
      trigger.focus();
      canvas.remove();
      esc();
      expect(isPopoverOpen(pop)).toBe(true);
    });
  });
});
