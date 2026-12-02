// The host scripts the DS names, as the stories need them (Storybook has no host page). Not a story file.
// Each one is the behaviour DESIGN.md specifies, wired to the markup the story built.

/** Select · listbox: Enter, Space, Down open; Up, Down, Home, End move; Enter, Space commit; Esc closes; a click outside closes; one menu open at a time. */
export function listbox(wrap) {
  const trigger = wrap.querySelector('.select-trigger');
  const menu = wrap.querySelector('.select-menu');
  const options = [...wrap.querySelectorAll('.select-option')];
  let index = 0;
  const open = () => {
    if (trigger.disabled) return;
    for (const other of document.querySelectorAll('.select-trigger[aria-expanded="true"]')) {
      if (other !== trigger) other.closest('.select-wrap')?.dispatchEvent(new CustomEvent('select-close'));
    }
    trigger.setAttribute('aria-expanded', 'true');
    menu.hidden = false;
    activate(Math.max(0, options.findIndex((o) => o.getAttribute('aria-selected') === 'true')));
  };
  const close = () => {
    trigger.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
    trigger.removeAttribute('aria-activedescendant');
    for (const o of options) o.classList.remove('is-active');
  };
  const activate = (i) => {
    index = i;
    options.forEach((o, k) => o.classList.toggle('is-active', k === i));
    trigger.setAttribute('aria-activedescendant', options[i].id);
    options[i].scrollIntoView?.({ block: 'nearest' });
  };
  const commit = (i) => {
    options.forEach((o, k) => o.setAttribute('aria-selected', String(k === i)));
    trigger.querySelector('.select-value').textContent = options[i].textContent;
    close();
    trigger.focus();
  };
  const isOpen = () => trigger.getAttribute('aria-expanded') === 'true';

  wrap.addEventListener('select-close', close);
  trigger.addEventListener('click', () => (isOpen() ? close() : open()));
  options.forEach((o, i) => o.addEventListener('click', () => commit(i)));
  trigger.addEventListener('keydown', (e) => {
    if (!isOpen()) {
      if (['Enter', ' ', 'ArrowDown'].includes(e.key)) { e.preventDefault(); open(); }
      return;
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); activate(Math.min(index + 1, options.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); activate(Math.max(index - 1, 0)); }
    else if (e.key === 'Home') { e.preventDefault(); activate(0); }
    else if (e.key === 'End') { e.preventDefault(); activate(options.length - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); commit(index); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); trigger.focus(); }
    else if (e.key === 'Tab') close();
  });
  // a click outside closes; the listener leaves with the story (the wrap is no longer in the page)
  const outside = (e) => {
    if (!wrap.isConnected) { document.removeEventListener('click', outside, true); return; }
    if (isOpen() && !wrap.contains(e.target)) close();
  };
  document.addEventListener('click', outside, true);
}

/** Textarea · optional count: the host writes "n / max" on input and adds .is-full at the limit. The count is not live: the status is, and it holds "n / max" only at the limit (owner approval 2026-12-02). */
export function textareaCount(wrap) {
  const t = wrap.querySelector('textarea[maxlength]');
  const c = wrap.querySelector('.textarea-count');
  const status = wrap.querySelector('.textarea-status');
  const update = () => {
    const max = +t.getAttribute('maxlength');
    const full = t.value.length >= max;
    c.textContent = `${t.value.length} / ${max}`;
    c.classList.toggle('is-full', full);
    if (status) status.textContent = full ? c.textContent : '';
  };
  t.addEventListener('input', update);
  update();
}

/** Slider: the host sets --slider-fill (0% to 100%) on the input from the value, and prints the value in the output. */
export function slider(root) {
  const input = root.querySelector('.slider-input');
  const out = root.querySelector('.slider-value');
  const update = () => {
    const min = +input.min;
    const span = +input.max - min;
    // a scale with no width has no share to fill; two decimals keep a third from printing sixteen
    const share = span > 0 ? Math.round(((+input.value - min) / span) * 10000) / 100 : 0;
    input.style.setProperty('--slider-fill', `${share}%`);
    out.textContent = input.value;
  };
  input.addEventListener('input', update);
  update();
}

/** Chip · dismiss: the close button removes its own chip, and focus goes on: the next chip's dismiss button, else the previous one's, else the container. */
export function chipDismiss(chip) {
  chip.querySelector('.chip-dismiss').addEventListener('click', () => {
    const near = (dir) => {
      for (let n = chip[dir]; n; n = n[dir]) { const d = n.matches?.('.chip') && n.querySelector('.chip-dismiss'); if (d) return d; }
      return null;
    };
    const host = chip.parentElement;
    const target = near('nextElementSibling') ?? near('previousElementSibling');
    chip.remove();
    if (target) target.focus();
    else if (host) { if (!host.hasAttribute('tabindex')) host.setAttribute('tabindex', '-1'); host.focus(); }
  });
}

/** Toast · dismiss: the button removes its own toast. Nothing dismisses on a timer (DESIGN.md floor 6). */
export function toastDismiss(toast) {
  toast.querySelector('.toast-dismiss').addEventListener('click', () => {
    // a dismiss that held focus must not drop it to body: the next toast's dismiss, else the container (the region)
    const held = toast.contains(document.activeElement);
    const next = toast.nextElementSibling?.querySelector('.toast-dismiss');
    const box = toast.parentElement;
    toast.remove();
    if (!held) return;
    if (next) next.focus();
    else if (box) { if (!box.hasAttribute('tabindex')) box.setAttribute('tabindex', '-1'); box.focus(); }
  });
}

/** Modal: an opener calls showModal() on the dialog; the close buttons call close(). The browser handles the focus trap, Escape and the return of focus. */
export function modal(opener, dlg) {
  opener.addEventListener('click', () => dlg.showModal());
  for (const b of dlg.querySelectorAll('[data-closes]')) b.addEventListener('click', () => dlg.close());
}

/** Disabled link: a link cannot be disabled natively, so a click on one marked aria-disabled="true" is stopped (DESIGN.md § Accessibility, § 12). */
export function disabledLink(a) {
  a.addEventListener('click', (e) => { if (a.getAttribute('aria-disabled') === 'true') e.preventDefault(); });
}

/** Tooltip · dismiss: Escape hides the note wherever focus is (WCAG 1.4.13: a hovered note too); the next hover or focus shows it again. The CSS does the showing. */
export function tooltipDismiss(wrap) {
  const tip = wrap.querySelector('.tooltip');
  const onKey = (e) => {
    if (!wrap.isConnected) { document.removeEventListener('keydown', onKey); return; }
    if (e.key === 'Escape') tip.hidden = true;
  };
  document.addEventListener('keydown', onKey);
  wrap.addEventListener('mouseenter', () => { tip.hidden = false; });
  wrap.addEventListener('focusin', () => { tip.hidden = false; });
}

/** Popover · hint (the owner, 2026-10-22): opens on hover and on focus of its trigger as popover="manual"; stays while the pointer crosses into the panel; closes on leave, blur or Escape; a click opens it (touch). */
export function popoverHint(trigger, pop) {
  let open = false;
  const show = () => { if (!open) { open = true; pop.showPopover(); } };
  const hide = () => { if (open) { open = false; pop.hidePopover(); } };
  const into = (node, e) => node.contains(e.relatedTarget);
  trigger.addEventListener('mouseenter', show);
  trigger.addEventListener('mouseleave', (e) => { if (!into(pop, e)) hide(); });
  pop.addEventListener('mouseleave', (e) => { if (!into(trigger, e)) hide(); });
  trigger.addEventListener('focusin', show);
  trigger.addEventListener('focusout', (e) => { if (!into(pop, e)) hide(); });
  // popovertarget would toggle on click: after a hover that shuts it. The click opens, and the native toggle is cancelled
  trigger.addEventListener('click', (e) => { e.preventDefault(); show(); });
  const onKey = (e) => {
    if (!trigger.isConnected) { document.removeEventListener('keydown', onKey); return; }
    if (e.key === 'Escape') hide();
  };
  document.addEventListener('keydown', onKey);
}

/** Tabs: a click selects; Left and Right move (wrapping), Home and End jump, and the panel follows the tab (automatic activation). The DS says arrows; the rest is the WAI-ARIA tabs pattern. */
export function tabs(root) {
  const list = root.querySelector('.tabs');
  const all = [...list.querySelectorAll('.tab')];
  const select = (i, focus) => {
    all.forEach((t, k) => {
      const on = k === i;
      t.setAttribute('aria-selected', String(on));
      if (on) t.removeAttribute('tabindex'); else t.setAttribute('tabindex', '-1');
      root.querySelector(`#${t.getAttribute('aria-controls')}`).hidden = !on;
    });
    if (focus) all[i].focus();
  };
  all.forEach((t, i) => t.addEventListener('click', () => select(i, false)));
  list.addEventListener('keydown', (e) => {
    const i = all.indexOf(document.activeElement);
    if (i < 0) return;
    const to = { ArrowRight: (i + 1) % all.length, ArrowLeft: (i - 1 + all.length) % all.length, Home: 0, End: all.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    select(to, true);
  });
}

/** Notice bar: a choice closes the bar and leaves the reopen button; the reopen button brings the bar back, with focus on its first action.
 *  The reopen button is not displayed under 700px (display:none): focus then goes to the host (the story's container), never to body. */
export function noticeBar(host, bar, reopen) {
  const first = bar.querySelector('.notice-actions button');
  for (const b of bar.querySelectorAll('.notice-actions button')) {
    b.addEventListener('click', () => {
      bar.replaceWith(reopen);
      if (getComputedStyle(reopen).display !== 'none') { reopen.focus(); return; }
      host.setAttribute('tabindex', '-1');
      host.focus();
    });
  }
  reopen.addEventListener('click', () => { reopen.replaceWith(bar); first.focus(); });
}

/**
 * Header / Nav (DESIGN.md): the toggle shows and hides the menu with `hidden` and sets aria-expanded (the bars turn into an X);
 * the language button opens its list (the CSS shows it by aria-expanded); a click outside or Escape closes it.
 * Escape, unless another listener already handled it or focus is in another widget outside the nav: closes the language list first (focus back on its button), else the menu overlay (focus back on the toggle).
 * The list also closes when focus leaves the language group. The DS says nothing about arrow keys in the list: the items are links, Tab walks them.
 */
export function headerNav(root) {
  const toggle = root.querySelector('.nav-toggle');
  const menu = root.querySelector('.navbar');
  const lang = root.querySelector('.nav-lang');
  const group = root.querySelector('.nav-lang-group');
  const menuOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  const setMenu = (open) => { toggle.setAttribute('aria-expanded', String(open)); menu.hidden = !open; };
  toggle.addEventListener('click', () => setMenu(!menuOpen()));
  const isOpen = () => lang.getAttribute('aria-expanded') === 'true';
  const setOpen = (open) => lang.setAttribute('aria-expanded', String(open));
  lang.addEventListener('click', () => setOpen(!isOpen()));
  // focus moving out of the group closes the list; a focusout to nowhere (the window loses focus) is left to the click outside
  group.addEventListener('focusout', (e) => { if (isOpen() && e.relatedTarget && !group.contains(e.relatedTarget)) setOpen(false); });
  const onKey = (e) => {
    if (!root.isConnected) { document.removeEventListener('keydown', onKey); document.removeEventListener('click', outside, true); return; }
    if (e.key !== 'Escape' || e.defaultPrevented) return; // handled already: another widget's Escape
    const focused = document.activeElement;
    if (focused && focused !== document.body && !root.contains(focused)) return; // focus is in another widget (the menu overlay is inside root)
    if (isOpen()) { e.preventDefault(); setOpen(false); lang.focus(); }
    else if (menuOpen()) { e.preventDefault(); setMenu(false); toggle.focus(); }
  };
  // a click outside closes the list; the listeners leave with the story (the root is no longer in the page)
  const outside = (e) => {
    if (!root.isConnected) { document.removeEventListener('click', outside, true); document.removeEventListener('keydown', onKey); return; }
    if (isOpen() && !group.contains(e.target)) setOpen(false);
  };
  document.addEventListener('click', outside, true);
  document.addEventListener('keydown', onKey);
}

/**
 * Bookmark · the current section follows the scroll (DESIGN.md § Bookmark): a section becomes current when its heading passes through
 * the top fifth of the viewport, in either direction, and stays current until another heading passes through that band. DESIGN.md's snippet
 * calls observe(...ids), which watches the first heading only (observe takes one target): each heading is observed here.
 * A click keeps the native anchor (it scrolls, the hash changes) and makes the entry current at once; the observer is then ignored until
 * the scroll ends (scrollend, on the document and on the scroll container if there is one) or the visitor takes the scroll back (a click that scrolls
 * nothing gets no scrollend); a browser without scrollend gets a 1s timeout instead, so the headings passed on the way
 * do not take the mark from the entry that was chosen.
 */
export function bookmarkFollow(nav, scope) {
  const links = new Map([...nav.querySelectorAll('.bookmark-link')].map((a) => [a.hash.slice(1), a]));
  const setCurrent = (id) => {
    if (!links.has(id)) return;
    links.forEach((a) => a.removeAttribute('aria-current'));
    links.get(id).setAttribute('aria-current', 'true');
  };
  // scrollend fires on the document for the page and on the element for a scroll container, and does not bubble: listen on both
  const scroller = (() => {
    for (let n = scope; n && n.nodeType === 1; n = n.parentElement) if (/^(auto|scroll|overlay)$/.test(getComputedStyle(n).overflowY)) return n;
    return null;
  })();
  const hasScrollend = 'onscrollend' in window;
  const takeOver = ['wheel', 'touchstart', 'pointerdown', 'keydown']; // the visitor takes the scroll back: a click that scrolled nothing never gets a scrollend
  let locked = false;
  let timer;
  const unlock = () => {
    locked = false;
    clearTimeout(timer);
    document.removeEventListener('scrollend', unlock);
    scroller?.removeEventListener('scrollend', unlock);
    takeOver.forEach((t) => document.removeEventListener(t, unlock));
  };
  links.forEach((a, id) => a.addEventListener('click', () => {
    setCurrent(id);
    locked = true;
    clearTimeout(timer);
    // the timeout is the fallback of a browser without scrollend only
    if (!hasScrollend) timer = setTimeout(unlock, 1000);
    else {
      document.addEventListener('scrollend', unlock, { once: true });
      scroller?.addEventListener('scrollend', unlock, { once: true });
      takeOver.forEach((t) => document.addEventListener(t, unlock, { once: true }));
    }
  }));
  if (typeof IntersectionObserver !== 'function') return;
  const observer = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting && !locked) setCurrent(e.target.id); }), { rootMargin: '0px 0px -80% 0px' });
  for (const id of links.keys()) { const h = scope.querySelector(`[id="${id}"]`); if (h) observer.observe(h); }
}

/**
 * The pause control the DS asks the page to add for the rotator and the crawler (rule L12, WCAG 2.2.2): the system ships none.
 * One button, its label says what it does. A style attribute is not allowed by the style gate:
 * the control records the state in data-paused on the target and nothing more. It never calls the Web Animations pause()/play(), which would
 * override animation-play-state for good and switch off the crawler's own CSS pause under the pointer and the keyboard.
 * The sheet's rule `.rotator-list[data-paused], .crawler[data-paused] .crawler-track { animation-play-state: paused; }` honours it.
 */
export function pauseControl(button, target, labels = ['Pause motion', 'Play motion']) {
  button.textContent = labels[0];
  button.addEventListener('click', () => {
    const paused = target.toggleAttribute('data-paused');
    button.textContent = labels[paused ? 1 : 0];
  });
}
