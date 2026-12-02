// The host scripts the DS names, as the stories need them (Storybook has no host page). Not a story file.
// Each one is the behaviour DESIGN.md specifies, wired to the markup the story built.

/** Select · listbox: Enter, Space, Down open; Up, Down, Home, End move; Enter, Space commit; Esc closes; a click outside closes; one menu open at a time. */
export function listbox(wrap) {
  const trigger = wrap.querySelector('.select-trigger');
  const menu = wrap.querySelector('.select-menu');
  const options = [...wrap.querySelectorAll('.select-option')];
  let index = 0;
  const open = () => {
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
    const share = ((+input.value - min) / (+input.max - min)) * 100;
    input.style.setProperty('--slider-fill', `${share}%`);
    out.textContent = input.value;
  };
  input.addEventListener('input', update);
  update();
}

/** Chip · dismiss: the close button removes its own chip. */
export function chipDismiss(chip) {
  chip.querySelector('.chip-dismiss').addEventListener('click', () => chip.remove());
}
