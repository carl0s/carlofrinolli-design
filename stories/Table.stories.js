// Componenti/Table — markup from DESIGN.md § Table and skill/HTML.md. Styles come from styles/*.css, unchanged.
// .table-scroll wraps the table: a wide table scrolls instead of the page.
import { el } from './_dom.js';

const ROWS = [['Potion', '2024', '12'], ['Ember', '2023', '8'], ['Quill', '2022', '16']];

const row = (cells, tag, numAt = 2) => {
  const tr = el('tr');
  cells.forEach((c, i) => tr.append(el(tag, i === numAt ? { class: 'is-num' } : {}, c)));
  return tr;
};

const table = ({ firstHead = 'Project' } = {}) => {
  const scroll = el('div', { class: 'table-scroll' });
  const t = el('table', { class: 'table' });
  const head = el('thead');
  head.append(row([firstHead, 'Year', 'Weeks'], 'th'));
  const body = el('tbody');
  ROWS.forEach((r) => body.append(row(r, 'td')));
  t.append(head, body);
  scroll.append(t);
  return scroll;
};

export default {
  title: 'Componenti/Table',
  render: (args) => table(args),
  args: { firstHead: 'Project' },
};

export const Default = {};
