// Componenti/Accordion — markup from DESIGN.md § Accordion and skill/HTML.md. Styles come from styles/*.css, unchanged.
// A <details>: the summary is the trigger, the browser does the opening. Rows open independently.
import { el } from './_dom.js';

const row = (question, answer, open = false) => {
  const d = el('details', { class: 'card card-accordion' });
  if (open) d.open = true;
  const s = el('summary', {}, `${question} `);
  s.append(el('span', { class: 'card-accordion-icon' }, '+'));
  d.append(s, el('p', { class: 'text' }, answer));
  return d;
};
const rows = ({ question = 'Question', open = false } = {}) => {
  const box = el('div');
  box.append(row(question, 'Answer.', open), row('Another question', 'Another answer.'));
  return box;
};

export default {
  title: 'Componenti/Accordion',
  render: (args) => rows(args),
  args: { question: 'Question' },
};

export const Closed = {};
export const Open = { args: { open: true } };
// open the first row the way a reader does: a click on its summary
export const Toggle = { play: ({ canvasElement }) => canvasElement.querySelector('summary').click() };
export const Focus = { play: ({ canvasElement }) => canvasElement.querySelector('summary').focus() };
