import { describe, expect, it } from 'vitest';
import type { Category, Entry } from '@/types';
import { parseCsv, parseCsvRows, parseEntryRows, planDepositImport, planImport, toCsv } from '../csv';

const NOW = Date.UTC(2026, 11, 12, 10);

const cats: Category[] = [{ id: 'c2', name: 'Café', icon: 'cafe', type: 'out', order: 2, budget: 0 }];

describe('csv', () => {
  it('parses quotes, escaped quotes and CRLF', () => {
    expect(parseCsv('a,"b, c","say ""hi"""\r\n1,2,3\n')).toEqual([
      ['a', 'b, c', 'say "hi"'],
      ['1', '2', '3'],
    ]);
  });

  it('reads entry rows and skips invalid ones', () => {
    const rows = parseEntryRows(
      'date,type,amount,category,note\n2026-11-22,out,90.00,Café,Chai\nbad,out,1,x,y\n2026-11-22,,-50,,\n',
    );
    expect(rows).toEqual([
      { date: '2026-11-22', type: 'out', amount: 9000, category: 'Café', note: 'Chai' },
      { date: '2026-11-22', type: 'out', amount: 5000, category: 'Other', note: '' },
    ]);
  });

  it('round-trips through export and import', () => {
    const entry: Entry = {
      id: 'x',
      date: '2026-11-22',
      type: 'out',
      amount: 9050,
      catId: 'c2',
      note: 'Chai, "large"',
      createdAt: '',
    };
    const csv = toCsv([entry], () => 'Café');
    const [row] = parseEntryRows(csv);
    expect(row).toEqual({
      date: '2026-11-22',
      type: 'out',
      amount: 9050,
      category: 'Café',
      note: 'Chai, "large"',
    });
  });

  it('skips rows that already exist but keeps genuine repeats within the file', () => {
    let n = 0;
    const id = () => `id${n++}`;
    const rows = parseEntryRows(
      'date,type,amount,category,note\n2026-11-08,out,261,Café,Blinkit\n2026-11-08,out,261,Café,Blinkit\n2026-11-08,out,261,Café,Blinkit\n',
    );
    const first = planImport(rows, { entries: [], categories: cats }, id, NOW);
    expect(first.entries).toHaveLength(3);
    const again = planImport(rows, { entries: first.entries, categories: cats }, id, NOW);
    expect(again.entries).toHaveLength(0);
  });

  it('creates missing categories', () => {
    const rows = parseEntryRows('date,type,amount,category,note\n2026-10-18,out,97000,Vehicle,Pushpa\n');
    const plan = planImport(rows, { entries: [], categories: cats }, () => 'new', NOW);
    expect(plan.categories).toEqual([
      { id: 'new', name: 'Vehicle', icon: 'tag', type: 'out', order: 101, budget: 0 },
    ]);
    expect(plan.entries[0]?.catId).toBe('new');
  });

  it('stamps entries in file order so later rows sort as newer', () => {
    const rows = parseEntryRows(
      'date,type,amount,category,note\n2026-11-08,out,10,Café,A\n2026-11-08,out,20,Café,B\n',
    );
    const plan = planImport(rows, { entries: [], categories: cats }, () => 'x', NOW);
    expect(plan.entries.map((e) => e.createdAt)).toEqual([
      '2026-12-12T10:00:00.000Z',
      '2026-12-12T10:00:00.001Z',
    ]);
  });

  it('writes FD deposits as type fd and reads them back separately', () => {
    const entry: Entry = {
      id: 'e',
      date: '2026-11-22',
      type: 'out',
      amount: 9000,
      catId: 'c2',
      note: 'Chai',
      createdAt: '',
    };
    const deposit = { id: 'd', date: '2026-11-10', amount: 8_500_000, note: 'SBI, 1 year', createdAt: '' };
    const csv = toCsv([entry], () => 'Café', [deposit]);
    expect(csv.split('\n')).toEqual([
      'date,type,amount,category,note',
      '2026-11-10,fd,85000.00,Fixed deposit,"SBI, 1 year"',
      '2026-11-22,out,90.00,Café,Chai',
    ]);
    expect(parseCsvRows(csv)).toEqual({
      entries: [{ date: '2026-11-22', type: 'out', amount: 9000, category: 'Café', note: 'Chai' }],
      deposits: [{ date: '2026-11-10', amount: 8_500_000, note: 'SBI, 1 year' }],
    });
    // FD rows never turn into income entries.
    expect(parseEntryRows(csv)).toHaveLength(1);
  });

  it('skips deposits that already exist but keeps genuine repeats', () => {
    const existing = [{ id: 'd', date: '2026-11-10', amount: 100, note: 'SBI', createdAt: '' }];
    const rows = [
      { date: '2026-11-10', amount: 100, note: 'SBI' },
      { date: '2026-11-10', amount: 100, note: 'SBI' },
      { date: '2026-12-01', amount: 200, note: '' },
    ];
    const added = planDepositImport(rows, existing, () => 'new', NOW);
    expect(added.map((d) => [d.date, d.amount])).toEqual([
      ['2026-11-10', 100],
      ['2026-12-01', 200],
    ]);
    expect(added[1]?.createdAt).toBe('2026-12-12T10:00:00.001Z');
  });
});
