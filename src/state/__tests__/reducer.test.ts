import { describe, expect, it } from 'vitest';
import { dataReducer, EMPTY_DATA, type DataState } from '../data/reducer';
import type { Entry } from '@/types';

const entry = (id: string, amount = 100): Entry => ({
  id,
  type: 'out',
  amount,
  catId: 'c0',
  note: '',
  date: '2026-11-07',
  createdAt: '2026-11-07T10:00:00.000Z',
});

describe('dataReducer', () => {
  it('inserts a new entry and replaces an existing one in place', () => {
    let state: DataState = dataReducer(EMPTY_DATA, { type: 'entry/upsert', entry: entry('a') });
    state = dataReducer(state, { type: 'entry/upsert', entry: entry('b') });
    state = dataReducer(state, { type: 'entry/upsert', entry: entry('a', 900) });
    expect(state.entries.map((e) => [e.id, e.amount])).toEqual([
      ['a', 900],
      ['b', 100],
    ]);
  });

  it('removes entries by id', () => {
    const state = dataReducer(
      { ...EMPTY_DATA, entries: [entry('a'), entry('b')] },
      { type: 'entry/remove', id: 'a' },
    );
    expect(state.entries.map((e) => e.id)).toEqual(['b']);
  });

  it('merges settings patches', () => {
    const state = dataReducer(EMPTY_DATA, {
      type: 'settings/update',
      patch: { name: 'Shubh', budget: 2_500_000 },
    });
    expect(state.settings).toMatchObject({ name: 'Shubh', budget: 2_500_000, currency: '₹' });
  });

  it('drops a month key when its last sticker is removed', () => {
    const sticker = { id: 's1', kind: 'cat' as const, x: 50, y: 50, r: 0 };
    let state = dataReducer(EMPTY_DATA, { type: 'stickers/set', month: '2026-11', stickers: [sticker] });
    expect(state.stickers['2026-11']).toHaveLength(1);
    state = dataReducer(state, { type: 'stickers/set', month: '2026-11', stickers: [] });
    expect('2026-11' in state.stickers).toBe(false);
  });

  it('never mutates the previous state', () => {
    const before = { ...EMPTY_DATA, entries: [entry('a')] };
    const frozen = Object.freeze({ ...before, entries: Object.freeze([...before.entries]) }) as DataState;
    expect(() => dataReducer(frozen, { type: 'entry/upsert', entry: entry('a', 5) })).not.toThrow();
    expect(frozen.entries[0]?.amount).toBe(100);
  });

  it('adds, updates and removes deposits', () => {
    const deposit = { id: 'd1', amount: 100, date: '2026-12-01', note: '', createdAt: 'x' };
    let state = dataReducer(EMPTY_DATA, { type: 'deposit/upsert', deposit });
    state = dataReducer(state, { type: 'deposit/upsert', deposit: { ...deposit, note: 'SBI' } });
    expect(state.deposits).toEqual([{ ...deposit, note: 'SBI' }]);
    expect(dataReducer(state, { type: 'deposit/remove', id: 'd1' }).deposits).toEqual([]);
  });
});
