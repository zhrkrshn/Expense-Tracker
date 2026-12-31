import { parseToCents } from './money';

describe('parseToCents', () => {
  it('parses whole and decimal amounts', () => {
    expect(parseToCents('12')).toBe(1200);
    expect(parseToCents('12.5')).toBe(1250);
    expect(parseToCents(' 0.99 ')).toBe(99);
  });

  it('rejects invalid input', () => {
    expect(parseToCents('')).toBeNull();
    expect(parseToCents('-3')).toBeNull();
    expect(parseToCents('1.234')).toBeNull();
    expect(parseToCents('abc')).toBeNull();
  });
});
