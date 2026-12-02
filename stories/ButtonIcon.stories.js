// Componenti/Button icon — markup from DESIGN.md § Button · icon (Icon only). Styles come from styles/*.css, unchanged.
import { el, icon } from './_dom.js';

const iconButton = ({ label = 'Copy link' }) => {
  const b = el('button', { class: 'btn-icon', type: 'button', 'aria-label': label });
  b.append(icon());
  return b;
};

export default {
  title: 'Componenti/Button icon',
  render: (args) => iconButton(args),
  args: { label: 'Copy link' },
};

export const Default = {};
export const Focus = { play: ({ canvasElement }) => canvasElement.querySelector('.btn-icon').focus() };
export const Disabled = {
  render: (args) => {
    const b = iconButton(args);
    b.disabled = true;
    return b;
  },
};
