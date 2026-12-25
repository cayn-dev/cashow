import { describe, expect, it } from 'bun:test';
import { loadInitialSettings } from './useSettings';

function storage(initial: Record<string, string> = {}) {
  const values = { ...initial };
  return {
    getItem: (key: string) => values[key] ?? null,
    setItem: (key: string, value: string) => { values[key] = value; },
  };
}

describe('minimal black default', () => {
  it('starts new users in dark mode', () => {
    expect(loadInitialSettings(storage()).theme).toBe('dark');
  });

  it('replaces the earlier light default once without changing other settings', () => {
    const cache = storage({ finance_settings: JSON.stringify({ theme: 'light', currency: 'CHF' }) });
    const settings = loadInitialSettings(cache);
    expect(settings.theme).toBe('dark');
    expect(settings.currency).toBe('CHF');
    expect(JSON.parse(cache.getItem('finance_settings')!).theme).toBe('dark');
  });

  it('preserves a subsequent explicit light choice', () => {
    const cache = storage();
    loadInitialSettings(cache);
    cache.setItem('finance_settings', JSON.stringify({ theme: 'light' }));
    expect(loadInitialSettings(cache).theme).toBe('light');
  });

  it('falls back to dark when cached settings are malformed', () => {
    expect(loadInitialSettings(storage({ finance_settings: '{invalid' })).theme).toBe('dark');
  });
});