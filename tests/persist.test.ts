import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { loadState, saveState, STORAGE_KEY } from '../src/srs/persist';
import { emptyState, recordAttempt } from '../src/srs/store';

function fakeStorage(opts: { failWrites?: boolean } = {}) {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => {
      if (opts.failWrites) throw new Error('QuotaExceededError');
      data.set(k, v);
    },
  };
}

describe('persistence', () => {
  beforeEach(() => vi.stubGlobal('localStorage', fakeStorage()));
  afterEach(() => vi.unstubAllGlobals());

  it('saves and reloads progress, and reports success', () => {
    const s = recordAttempt(emptyState(), { drillId: 'count-outs', correct: true, ms: 1500, difficulty: 1 }, new Date('2026-09-17T10:00:00Z'));
    expect(saveState(s)).toBe(true);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toBeTruthy();
    expect(loadState().drills['count-outs']?.attempts).toBe(1);
  });

  it('returns false instead of throwing when storage rejects the write', () => {
    vi.stubGlobal('localStorage', fakeStorage({ failWrites: true }));
    expect(saveState(emptyState())).toBe(false);
  });

  it('falls back to an empty state when the stored value is corrupt', () => {
    localStorage.setItem(STORAGE_KEY, '{not json');
    expect(loadState()).toEqual(emptyState());
  });

  it('falls back to an empty state when storage itself throws on read', () => {
    vi.stubGlobal('localStorage', { getItem: () => { throw new Error('blocked'); }, setItem: () => {} });
    expect(loadState()).toEqual(emptyState());
  });
});
