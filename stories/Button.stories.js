// Componenti/Button — markup from DESIGN.md / skill/HTML.md. Styles come from styles/*.css, unchanged.
const button = ({ type = 'btn-primary', size = '', label = 'Get in touch' }) =>
  `<button class="btn ${type}${size ? ` ${size}` : ''}" type="button">${label}</button>`;

export default {
  title: 'Componenti/Button',
  render: (args) => button(args),
  args: { label: 'Get in touch' },
};

export const Primary = { args: { type: 'btn-primary' } };
export const Ghost = { args: { type: 'btn-ghost', label: 'Read more' } };
export const Filled = { args: { type: 'btn-filled', label: 'Send' } };
export const Small = { args: { type: 'btn-primary', size: 'btn-sm', label: 'Tag' } };
export const Large = { args: { type: 'btn-primary', size: 'btn-lg' } };
export const Focus = {
  args: { type: 'btn-primary' },
  play: ({ canvasElement }) => canvasElement.querySelector('.btn').focus(),
};
