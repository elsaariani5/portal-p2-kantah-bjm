export interface WorkingDaysEstimate {
  startDateFormatted: string;
  endDateFormatted: string;
  calendarDays: number;
  weekendDaysSkipped: number;
}

const ID_DATE_FORMATTER = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export function getTodayInputValue(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calculateWorkingDaysEstimate(
  dateIso: string,
  workingDaysToAdd = 10,
): WorkingDaysEstimate | null {
  if (!dateIso || !/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) return null;
  const [year, month, day] = dateIso.split('-').map(Number);
  const start = new Date(year, month - 1, day);
  if (Number.isNaN(start.getTime())) return null;

  const cursor = new Date(start.getTime());
  let added = 0;
  let calendarDays = 0;
  let weekendDaysSkipped = 0;

  while (added < workingDaysToAdd) {
    cursor.setDate(cursor.getDate() + 1);
    calendarDays += 1;
    const dow = cursor.getDay();
    if (dow === 0 || dow === 6) {
      weekendDaysSkipped += 1;
    } else {
      added += 1;
    }
  }

  return {
    startDateFormatted: ID_DATE_FORMATTER.format(start),
    endDateFormatted: ID_DATE_FORMATTER.format(cursor),
    calendarDays,
    weekendDaysSkipped,
  };
}
