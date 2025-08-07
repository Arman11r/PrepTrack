import { format, parseISO, isValid } from "date-fns";

export function getCurrentDate(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

export function formatDisplayDate(dateString: string): string {
  try {
    const date = parseISO(dateString);
    if (!isValid(date)) return dateString;
    return format(date, 'EEEE, MMMM d');
  } catch {
    return dateString;
  }
}

export function getDateFromDay(dayNumber: number): string {
  const startDate = new Date("2025-08-07");
  const targetDate = new Date(startDate);
  targetDate.setDate(startDate.getDate() + dayNumber - 1);
  return format(targetDate, 'yyyy-MM-dd');
}

export function getDayFromDate(dateString: string): number {
  try {
    const startDate = new Date("2025-08-07");
    const targetDate = parseISO(dateString);
    const diffTime = targetDate.getTime() - startDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(1, Math.min(40, diffDays + 1));
  } catch {
    return 1;
  }
}
