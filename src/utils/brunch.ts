/**
 * Determines whether the BRUT Bar Brunch Menu should be displayed right now.
 * Schedule (Buenos Aires time, America/Argentina/Buenos_Aires):
 * - Every day from 14:00 to 17:00 (14:00 <= time < 17:00)
 * - All day on Sundays
 */
export function isBrunchTimeNow(date: Date = new Date()): boolean {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Argentina/Buenos_Aires',
      weekday: 'short',
      hour: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(date);

    const weekday = parts.find((p) => p.type === 'weekday')?.value;
    const hourStr = parts.find((p) => p.type === 'hour')?.value;
    const hour = hourStr !== undefined ? parseInt(hourStr, 10) : date.getHours();

    if (weekday === 'Sun') {
      return true;
    }

    return hour >= 14 && hour < 17;
  } catch {
    const day = date.getDay();
    const hour = date.getHours();
    return day === 0 || (hour >= 14 && hour < 17);
  }
}
