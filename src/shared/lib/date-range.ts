import { addWeeks, endOfWeek, format, startOfWeek } from 'date-fns';
import { type Locale } from 'date-fns/locale';

export type DateRange = {
  fromIso: string;
  toIso: string;
};

export type WeekBucket = {
  startIso: string;
  endIso: string;
  label: string;
};

export function getThisWeek(now: Date = new Date()): DateRange {
  const from = startOfWeek(now, { weekStartsOn: 1 });
  const to = endOfWeek(now, { weekStartsOn: 1 });
  return { fromIso: from.toISOString(), toIso: to.toISOString() };
}

export function getLastNWeeks(
  count: number,
  now: Date = new Date(),
  locale?: Locale,
): WeekBucket[] {
  const current = startOfWeek(now, { weekStartsOn: 1 });
  const buckets: WeekBucket[] = [];
  for (let i = count - 1; i >= 0; i -= 1) {
    const start = addWeeks(current, -i);
    const end = endOfWeek(start, { weekStartsOn: 1 });
    buckets.push({
      startIso: start.toISOString(),
      endIso: end.toISOString(),
      label: format(start, 'd MMM', locale ? { locale } : undefined),
    });
  }
  return buckets;
}
