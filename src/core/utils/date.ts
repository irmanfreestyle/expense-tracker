import dayjs from 'dayjs';

import type { DateRange, Timestamp, YearMonth } from '@/core/types/common';

const YEAR_MONTH_FORMAT = 'YYYY-MM';

export const toYearMonth = (date: Date | Timestamp): YearMonth => dayjs(date).format(YEAR_MONTH_FORMAT);

export const currentYearMonth = (): YearMonth => toYearMonth(Date.now());

const parseYearMonth = (month: YearMonth) => dayjs(`${month}-01`);

export const shiftMonth = (month: YearMonth, delta: number): YearMonth =>
  parseYearMonth(month).add(delta, 'month').format(YEAR_MONTH_FORMAT);

/** Local-time bounds of a month: [first day 00:00, first day of next month 00:00). */
export const monthRange = (month: YearMonth): DateRange => {
  const start = parseYearMonth(month).startOf('month');
  return { start: start.valueOf(), end: start.add(1, 'month').valueOf() };
};

/** Range covering `count` months ending with (and including) `month`. */
export const monthsRange = (month: YearMonth, count: number): DateRange => ({
  start: monthRange(shiftMonth(month, -(count - 1))).start,
  end: monthRange(month).end,
});

/** Ordered list of `count` months ending with `month`. */
export const lastMonths = (month: YearMonth, count: number): YearMonth[] =>
  Array.from({ length: count }, (_, index) => shiftMonth(month, index - (count - 1)));

export const formatMonthLabel = (month: YearMonth): string => parseYearMonth(month).format('MMMM YYYY');

export const formatMonthShort = (month: YearMonth): string => parseYearMonth(month).format('MMM');

export const formatDayHeader = (timestamp: Timestamp): string => {
  const day = dayjs(timestamp);
  const today = dayjs();
  if (day.isSame(today, 'day')) return 'Today';
  if (day.isSame(today.subtract(1, 'day'), 'day')) return 'Yesterday';
  return day.format('ddd, D MMM YYYY');
};

export const formatDate = (timestamp: Timestamp | Date): string => dayjs(timestamp).format('ddd, D MMM YYYY');

export const formatTime = (timestamp: Timestamp | Date): string => dayjs(timestamp).format('HH:mm');

export const formatDateTime = (timestamp: Timestamp | Date): string =>
  dayjs(timestamp).format('ddd, D MMM YYYY · HH:mm');

export const dayKey = (timestamp: Timestamp): string => dayjs(timestamp).format('YYYY-MM-DD');

/** Keep the calendar day of `date`, replace hours and minutes. */
export const withTime = (date: Date, hours: number, minutes: number): Date =>
  dayjs(date).hour(hours).minute(minutes).second(0).millisecond(0).toDate();

/** Keep the time of `current`, replace the calendar day with `day`. */
export const withDay = (current: Date, day: Date): Date =>
  dayjs(day).hour(current.getHours()).minute(current.getMinutes()).second(0).millisecond(0).toDate();
