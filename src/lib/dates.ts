import type { PartialDate } from './schemas';

const MONTHS = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  nl: ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
} as const;

/**
 * "2026" -> "2026", "2026-07" -> "Jul 2026", "2026-12-03" -> "3 Dec 2026".
 * In Dutch: "jul 2026", "3 dec 2026".
 */
export function formatPartialDate(date: PartialDate, language: 'en' | 'nl' = 'en'): string {
  const [year, month, day] = date.split('-');
  const monthName = month ? MONTHS[language][Number(month) - 1] : undefined;
  if (day && monthName) return `${Number(day)} ${monthName} ${year}`;
  if (monthName) return `${monthName} ${year}`;
  return year ?? date;
}

/** "2023-10" to now -> "Oct 2023 to present", "2015"/"2020" -> "2015 to 2020". */
export function formatPeriod(start?: PartialDate, end?: PartialDate, isCurrent = false): string {
  if (!start) return '';
  const formattedStart = formatPartialDate(start);
  if (isCurrent) return `${formattedStart} to present`;
  if (!end || end === start) return formattedStart;
  return `${formattedStart} to ${formatPartialDate(end)}`;
}

/**
 * Newest first. Partial dates compare as strings, which sorts correctly because
 * they are ISO 8601 prefixes. Undated entries go last.
 */
export function compareDatesDescending(first?: PartialDate, second?: PartialDate): number {
  if (first === second) return 0;
  if (!first) return 1;
  if (!second) return -1;
  return second.localeCompare(first);
}

/** Today's date in Europe/Amsterdam as YYYY-MM-DD. */
export function todayInAmsterdam(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Amsterdam',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/**
 * Upcoming only when the exact day is known and is today or later. Month or year
 * precision is never marked upcoming: we cannot know. Evaluated at build time,
 * so the site needs a rebuild after the event to drop the label.
 */
export function isUpcoming(date: PartialDate | undefined, today: string): boolean {
  if (!date || date.length !== 10) return false;
  return date >= today;
}

export type DatePrecision = 'year' | 'month' | 'day';

/**
 * A partial date as a full ISO date plus how much of it is known, for APIs
 * that need a real date: "2018" -> 2018-01-01 (year), "2026-07" -> 2026-07-01
 * (month), "2026-12-03" -> 2026-12-03 (day).
 */
export function toFullDate(date: PartialDate): { date: string; datePrecision: DatePrecision } {
  if (date.length === 4) return { date: `${date}-01-01`, datePrecision: 'year' };
  if (date.length === 7) return { date: `${date}-01`, datePrecision: 'month' };
  return { date, datePrecision: 'day' };
}
