// Componenti/Table: DS markup (DESIGN.md § Table), shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Table.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Default'];
const { mount } = componentSuite({
  title: 'Componenti/Table', stories, names, rows: ['Table'],
  probe: { args: { firstHead: PROBE }, selector: 'th' },
});

describe('Componenti/Table', () => {
  it('is a .table inside .table-scroll, with a head row and body rows', () => {
    const { canvas } = mount('Default');
    const t = canvas.querySelector('.table-scroll > table.table');
    expect(t.querySelectorAll('thead tr th').length).toBeGreaterThan(2);
    expect(t.querySelectorAll('tbody tr').length).toBeGreaterThan(1);
  });

  it('the numeric column is .is-num in the head and in every row', () => {
    const t = mount('Default').canvas.querySelector('table');
    const col = [...t.querySelectorAll('thead th')].findIndex((th) => th.classList.contains('is-num'));
    expect(col).toBeGreaterThan(-1);
    for (const tr of t.querySelectorAll('tbody tr')) expect(tr.children[col].classList.contains('is-num')).toBe(true);
  });

  it('the other columns are not numeric', () => {
    const t = mount('Default').canvas.querySelector('table');
    const nums = t.querySelectorAll('.is-num').length;
    expect(nums).toBe(1 + t.querySelectorAll('tbody tr').length);
  });
});
