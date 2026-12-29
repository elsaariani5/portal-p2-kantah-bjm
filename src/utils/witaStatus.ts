import { siteConfig } from '../data/siteConfig';

export interface WitaServiceStatus {
  isOpen: boolean;
  label: string;
  timeText: string;
  dayName: string;
  hoursLabel: string;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const ID_DAY_NAMES: Record<number, string> = {
  0: 'Minggu',
  1: 'Senin',
  2: 'Selasa',
  3: 'Rabu',
  4: 'Kamis',
  5: 'Jumat',
  6: 'Sabtu',
};

export function getWitaServiceStatus(now: Date = new Date()): WitaServiceStatus {
  const { timeZone, openHour, closeHour, fullLabel } =
    siteConfig.institution.serviceHours;

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const weekdayShort = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '00';

  const dayIndex = WEEKDAY_MAP[weekdayShort] ?? 1;
  const hour = Number(hourStr) % 24;
  const minute = Number(minuteStr);

  const isWeekday = dayIndex >= 1 && dayIndex <= 5;
  const isWithinHours = hour >= openHour && hour < closeHour;
  const isOpen = isWeekday && isWithinHours;

  const paddedHour = String(hour).padStart(2, '0');
  const paddedMin = String(minute).padStart(2, '0');

  return {
    isOpen,
    label: isOpen ? 'Loket Sedang Buka' : 'Loket Tutup (Di Luar Jam Layanan)',
    timeText: `${paddedHour}.${paddedMin} WITA`,
    dayName: ID_DAY_NAMES[dayIndex] ?? 'Senin',
    hoursLabel: fullLabel,
  };
}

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
