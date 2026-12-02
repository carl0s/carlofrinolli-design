// Componenti/Alert — markup from DESIGN.md § Alert and skill/HTML.md. Styles come from styles/*.css, unchanged.
import { el } from './_dom.js';

// the DS example sets role="status" on success, role="alert" on danger, none on the plain and warning alerts
const alert = ({ title, body, variant = '', role }) => {
  const a = el('div', { class: ['alert', variant].filter(Boolean).join(' ') });
  if (role) a.setAttribute('role', role);
  a.append(el('p', { class: 'alert-title' }, title), el('p', { class: 'alert-body' }, body));
  return a;
};

export default {
  title: 'Componenti/Alert',
  render: (args) => alert(args),
  args: { title: 'Note', body: 'The draft is saved on this device.' },
};

export const Default = {};
export const Success = { args: { variant: 'alert-success', role: 'status', title: 'Sent', body: 'The message is on its way.' } };
export const Danger = { args: { variant: 'alert-danger', role: 'alert', title: 'Not sent', body: 'The address did not resolve.' } };
export const Warning = { args: { variant: 'alert-warning', title: 'Heads up', body: 'The form closes on Friday.' } };
