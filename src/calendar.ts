import {
  ASSAMESE_DAYS,
  ASSAMESE_MONTHS,
  getAssameseSeason,
  type AssameseSeason,
} from './constants.js';
import { toAssameseDigits } from './digits.js';

export type CalendarEra = 'bhaskarabda' | 'shaka';

export interface AssameseDate {
  /** Year in the selected era (default: Bhaskarabda / ভাস্কৰাব্দ). */
  year: number;
  /** Era identifier. */
  era: CalendarEra;
  /** Era name in Assamese script ('ভাস্কৰাব্দ' or 'শকাব্দ'). */
  eraName: string;
  /** Assamese month name (e.g. "ব'হাগ"). */
  month: string;
  /** 1-based month number (1 = ব'হাগ .. 12 = চ'ত). */
  monthIndex: number;
  /** Day of the Assamese month (1..32). */
  day: number;
  /** Day of the week in Assamese (e.g. "মঙলবাৰ"). */
  weekday: string;
  /** Traditional Assamese season (ষড়ঋতু). */
  season: AssameseSeason;
  /** Formatted string representation in Assamese script. */
  formatted: string;
}

export interface AssameseCalendarOptions {
  /** Calendar era to use: 'bhaskarabda' (default, epoch 593 CE) or 'shaka' (epoch 78 CE). */
  era?: CalendarEra;
  /** Use ASCII digits (0-9) instead of Assamese numerals (০-৯) in the formatted string. */
  asciiDigits?: boolean;
}

interface MonthStart {
  /** 0-based Gregorian month (0 = Jan .. 11 = Dec). */
  gMonth: number;
  /** 1-based Gregorian day of month when the Assamese month begins. */
  gDay: number;
  /** 0-based Assamese month index (0 = ব'হাগ .. 11 = চ'ত). */
  asMonthIndex: number;
}

/**
 * Standard Assamese solar calendar transitions aligned to traditional panjika dates:
 * - ব'হাগ 1 (Bohag Bihu / Manuh Bihu): April 15
 * - কাতি 1 (Kati Bihu): October 18
 * - মাঘ 1 (Magh Bihu / Bhogali Bihu): January 15
 * Month lengths: 31, 31, 32, 31, 31, 30, 30, 29, 30, 29, 30 (31 in leap year), 31 = 365/366 days.
 */
const SOLAR_TRANSITIONS: readonly MonthStart[] = [
  { gMonth: 0, gDay: 15, asMonthIndex: 9 }, // মাঘ (Jan 15)
  { gMonth: 1, gDay: 13, asMonthIndex: 10 }, // ফাগুন (Feb 13)
  { gMonth: 2, gDay: 15, asMonthIndex: 11 }, // চ'ত (Mar 15)
  { gMonth: 3, gDay: 15, asMonthIndex: 0 }, // ব'হাগ (Apr 15)
  { gMonth: 4, gDay: 16, asMonthIndex: 1 }, // জেঠ (May 16)
  { gMonth: 5, gDay: 16, asMonthIndex: 2 }, // আহাৰ (Jun 16)
  { gMonth: 6, gDay: 18, asMonthIndex: 3 }, // শাওন (Jul 18)
  { gMonth: 7, gDay: 18, asMonthIndex: 4 }, // ভাদ (Aug 18)
  { gMonth: 8, gDay: 18, asMonthIndex: 5 }, // আহিন (Sep 18)
  { gMonth: 9, gDay: 18, asMonthIndex: 6 }, // কাতি (Oct 18)
  { gMonth: 10, gDay: 17, asMonthIndex: 7 }, // আঘোণ (Nov 17)
  { gMonth: 11, gDay: 16, asMonthIndex: 8 }, // পুহ (Dec 16)
];

function isGregorianLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function daysBetweenUtcDates(
  y1: number,
  m1: number,
  d1: number,
  y2: number,
  m2: number,
  d2: number,
): number {
  const t1 = Date.UTC(y1, m1, d1);
  const t2 = Date.UTC(y2, m2, d2);
  return Math.round((t2 - t1) / 86_400_000);
}

/**
 * Convert a Gregorian Date into the traditional Assamese Solar Calendar
 * (Bhaskarabda / ভাস্কৰাব্দ or Shaka / শকাব্দ).
 *
 * @example
 * toAssameseCalendar(new Date(2026, 3, 15))
 * // => { year: 1433, month: "ব'হাগ", day: 1, era: 'bhaskarabda', ... }
 */
export function toAssameseCalendar(
  date: Date = new Date(),
  options: AssameseCalendarOptions = {},
): AssameseDate {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new RangeError('Invalid Date passed to toAssameseCalendar');
  }

  const era: CalendarEra = options.era ?? 'bhaskarabda';
  const asciiDigits = options.asciiDigits ?? false;

  const gYear = date.getFullYear();
  const gMonth = date.getMonth();
  const gDay = date.getDate();

  // Determine the Assamese year offset relative to April 15 (Bohag 1).
  const isBeforeBohag = gMonth < 3 || (gMonth === 3 && gDay < 15);
  const baseEpoch = era === 'shaka' ? 78 : 593;
  const asYear = isBeforeBohag ? gYear - (baseEpoch + 1) : gYear - baseEpoch;
  const eraName = era === 'shaka' ? 'শকাব্দ' : 'ভাস্কৰাব্দ';

  // Find the active solar month transition on or before (gMonth, gDay).
  let activeStartYear = gYear;
  let activeStartMonth = 11; // Dec 16 of previous year (পুহ)
  let activeStartDay = 16;
  let asMonthIndex = 8; // পুহ

  if (gMonth === 0 && gDay < 15) {
    activeStartYear = gYear - 1;
    activeStartMonth = 11;
    activeStartDay = 16;
    asMonthIndex = 8; // পুহ
  } else {
    for (let i = SOLAR_TRANSITIONS.length - 1; i >= 0; i--) {
      const t = SOLAR_TRANSITIONS[i]!;
      if (gMonth > t.gMonth || (gMonth === t.gMonth && gDay >= t.gDay)) {
        activeStartYear = gYear;
        activeStartMonth = t.gMonth;
        activeStartDay = t.gDay;
        asMonthIndex = t.asMonthIndex;
        break;
      }
    }
  }

  const asDay =
    daysBetweenUtcDates(
      activeStartYear,
      activeStartMonth,
      activeStartDay,
      gYear,
      gMonth,
      gDay,
    ) + 1;

  const monthName = ASSAMESE_MONTHS[asMonthIndex] ?? "ব'হাগ";
  const weekday = ASSAMESE_DAYS[date.getDay()] ?? 'দেওবাৰ';
  const season = getAssameseSeason(asMonthIndex);

  const dayStr = asciiDigits ? String(asDay) : toAssameseDigits(asDay);
  const yearStr = asciiDigits ? String(asYear) : toAssameseDigits(asYear);
  const formatted = `${dayStr} ${monthName}, ${yearStr} ${eraName}`;

  // Suppress unused helper warning while preserving leap-year helper export if needed
  void isGregorianLeapYear;

  return {
    year: asYear,
    era,
    eraName,
    month: monthName,
    monthIndex: asMonthIndex + 1,
    day: asDay,
    weekday,
    season,
    formatted,
  };
}
