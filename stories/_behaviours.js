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
    menu.removeAttribute('aria-activedescendant');
    for (const o of options) o.classList.remove('is-active');
  };
  const activate = (i) => {
    index = i;
    options.forEach((o, k) => o.classList.toggle('is-active', k === i));
    menu.setAttribute('aria-activedescendant', options[i].id);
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

/** Textarea · optional count: the host writes "n / max" on input and adds .is-full at the limit. */
export function textareaCount(wrap) {
  const t = wrap.querySelector('textarea[maxlength]');
  const c = wrap.querySelector('.textarea-count');
  const update = () => {
    const max = +t.getAttribute('maxlength');
    c.textContent = `${t.value.length} / ${max}`;
    c.classList.toggle('is-full', t.value.length >= max);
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
  toast.querySelector('.toast-dismiss').addEventListener('click', () => toast.remove());
}

/** Modal: an opener calls showModal() on the dialog; the close buttons call close(). The browser handles the focus trap, Escape and the return of focus. */
export function modal(opener, dlg) {
  opener.addEventListener('click', () => dlg.showModal());
  for (const b of dlg.querySelectorAll('[data-closes]')) b.addEventListener('click', () => dlg.close());
}

/** Tooltip · dismiss: Escape hides the note while the trigger keeps focus (WCAG 1.4.13); the next hover or focus shows it again. The CSS does the showing. */
export function tooltipDismiss(wrap) {
  const tip = wrap.querySelector('.tooltip');
  wrap.addEventListener('keydown', (e) => { if (e.key === 'Escape') tip.hidden = true; });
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

/** Notice bar: a choice closes the bar and leaves the reopen button; the reopen button brings the bar back, with focus on its first action. */
export function noticeBar(host, bar, reopen) {
  const first = bar.querySelector('.notice-actions button');
  for (const b of bar.querySelectorAll('.notice-actions button')) {
    b.addEventListener('click', () => { bar.replaceWith(reopen); reopen.focus(); });
  }
  reopen.addEventListener('click', () => { reopen.replaceWith(bar); first.focus(); });
}
