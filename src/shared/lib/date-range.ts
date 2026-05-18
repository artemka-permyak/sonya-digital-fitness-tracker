import { endOfWeek, startOfWeek } from 'date-fns';

export type DateRange = {
  fromIso: string;
  toIso: string;
};

export function getThisWeek(now: Date = new Date()): DateRange {
  const from = startOfWeek(now, { weekStartsOn: 1 });
  const to = endOfWeek(now, { weekStartsOn: 1 });
  return { fromIso: from.toISOString(), toIso: to.toISOString() };
}
