// Componenti/Toast — markup from DESIGN.md § Toast and skill/HTML.md. Styles come from styles/*.css, unchanged.
// .toast-region is fixed at the end corner of the viewport: in Storybook it sits at the corner of the canvas.
import { el } from './_dom.js';
import { toastDismiss } from './_behaviours.js';

const toast = ({ title, body, variant = '', role = 'status' }) => {
  const t = el('div', { class: ['toast', variant].filter(Boolean).join(' '), role });
  const b = el('div', { class: 'toast-body' });
  b.append(el('p', { class: 'alert-title' }, title), el('p', {}, body));
  t.append(b, el('button', { class: 'toast-dismiss', type: 'button', 'aria-label': 'Dismiss' }, '×'));
  toastDismiss(t);
  return t;
};

export default {
  title: 'Componenti/Toast',
  render: (args) => toast(args),
  args: { title: 'Saved', body: 'Your note is kept.' },
};

export const Default = {};
export const Success = { args: { variant: 'toast-success' } };
export const Danger = { args: { variant: 'toast-danger', role: 'alert', title: 'Not saved', body: 'The connection dropped.' } };
// the live region as the page hosts it: toasts arrive in it, the newest last; dismiss the first and the second stays
export const Region = {
  render: ({ title, body }) => {
    const region = el('div', { class: 'toast-region', 'aria-live': 'polite' });
    region.append(
      toast({ title, body, variant: 'toast-success' }),
      toast({ title: 'Not saved', body: 'The connection dropped.', variant: 'toast-danger', role: 'alert' }),
    );
    return region;
  },
  play: ({ canvasElement }) => canvasElement.querySelector('.toast-dismiss').click(),
};
