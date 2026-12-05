import { describe, expect, it } from 'vitest';
import {
  compareDatesDescending,
  formatPartialDate,
  formatPeriod,
  toFullDate,
  isUpcoming,
  todayInAmsterdam,
} from './dates';

describe('formatPartialDate', () => {
  it('keeps the precision it is given', () => {
    expect(formatPartialDate('2025')).toBe('2025');
    expect(formatPartialDate('2026-07')).toBe('Jul 2026');
    expect(formatPartialDate('2026-12-03')).toBe('3 Dec 2026');
  });
});

describe('formatPeriod', () => {
  it('formats ranges, open ranges and single points', () => {
    expect(formatPeriod('2023-10', undefined, true)).toBe('Oct 2023 to present');
    expect(formatPeriod('2015', '2020')).toBe('2015 to 2020');
    expect(formatPeriod('2015')).toBe('2015');
    expect(formatPeriod(undefined)).toBe('');
  });
});

describe('compareDatesDescending', () => {
  it('sorts newest first and undated last', () => {
    const sorted = ['2025-06', undefined, '2026-11', '2026'].sort(compareDatesDescending);
    expect(sorted).toEqual(['2026-11', '2026', '2025-06', undefined]);
  });
});

describe('isUpcoming', () => {
  it('is true only for exact days today or later', () => {
    expect(isUpcoming('2026-12-03', '2026-12-02')).toBe(true);
    expect(isUpcoming('2026-12-02', '2026-12-02')).toBe(true);
    expect(isUpcoming('2026-12-01', '2026-12-02')).toBe(false);
    expect(isUpcoming('2027-01', '2026-12-02')).toBe(false);
    expect(isUpcoming('2027', '2026-12-02')).toBe(false);
    expect(isUpcoming(undefined, '2026-12-02')).toBe(false);
  });
});

describe('todayInAmsterdam', () => {
  it('uses the Amsterdam calendar day, not UTC', () => {
    // 23:30 UTC on 2 Dec is 00:30 on 3 Dec in Amsterdam (CET, UTC+1).
    expect(todayInAmsterdam(new Date('2026-12-02T23:30:00Z'))).toBe('2026-12-03');
  });
});

describe('formatPartialDate in Dutch', () => {
  it('uses Dutch month abbreviations', () => {
    expect(formatPartialDate('2026-03-25', 'nl')).toBe('25 mrt 2026');
    expect(formatPartialDate('2025-10', 'nl')).toBe('okt 2025');
  });
});

describe('toFullDate', () => {
  it('pads a year or month to a full date and says how much is known', () => {
    expect(toFullDate('2018')).toEqual({ date: '2018-01-01', datePrecision: 'year' });
    expect(toFullDate('2026-07')).toEqual({ date: '2026-07-01', datePrecision: 'month' });
    expect(toFullDate('2026-12-03')).toEqual({ date: '2026-12-03', datePrecision: 'day' });
  });
});
