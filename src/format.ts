import {
  ASSAMESE_DAYS,
  ASSAMESE_DAYS_SHORT,
  GREGORIAN_MONTHS_AS,
  GREGORIAN_MONTHS_SHORT_AS,
  getTimePeriod,
} from './constants.js';
import { toAssameseDigits } from './digits.js';

export interface FormatDateOptions {
  /** Output ASCII digits (0-9) instead of Assamese numerals (০-৯). Default: false. */
  asciiDigits?: boolean;
}

const TOKEN_REGEX = /YYYY|YY|MMMM|MMM|MM|M|dddd|ddd|DD|D|HH|H|hh|h|mm|m|ss|s|A/g;

function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

/**
 * Format a JavaScript `Date` into native Assamese script using familiar format tokens.
 *
 * Supported tokens:
 * - `YYYY` — 4-digit year (২০২৬)
 * - `YY`   — 2-digit year (২৬)
 * - `MMMM` — Full Assamese Gregorian month (নৱেম্বৰ)
 * - `MMM`  — Short Assamese Gregorian month (নৱেঃ)
 * - `MM`   — 2-digit month (১১)
 * - `M`    — Month number (১১)
 * - `DD`   — 2-digit day of month (১৭)
 * - `D`    — Day of month (১৭)
 * - `dddd` — Full weekday name (মঙলবাৰ)
 * - `ddd`  — Short weekday name (মঙল)
 * - `HH`   — 2-digit 24-hour (২৩)
 * - `H`    — 24-hour (২৩)
 * - `hh`   — 2-digit 12-hour (১১)
 * - `h`    — 12-hour (১১)
 * - `mm`   — 2-digit minutes (০৫)
 * - `m`    — Minutes (৫)
 * - `ss`   — 2-digit seconds (০৯)
 * - `s`    — Seconds (৯)
 * - `A`    — Assamese time period (ৰাতিপুৱা / দুপৰীয়া / আবেলি / গধূলি / ৰাতি)
 *
 * @example
 * formatDate(new Date(2026, 10, 17), 'dddd, DD MMMM YYYY')
 * // => "মঙলবাৰ, ১৭ নৱেম্বৰ ২০২৬"
 */
export function formatDate(
  date: Date = new Date(),
  pattern = 'DD MMMM, YYYY',
  options: FormatDateOptions = {},
): string {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new RangeError('Invalid Date passed to formatDate');
  }

  const asciiDigits = options.asciiDigits ?? false;
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();
  const weekday = date.getDay();
  const hours24 = date.getHours();
  const hours12 = hours24 % 12 || 12;
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();

  const num = (v: string | number): string => (asciiDigits ? String(v) : toAssameseDigits(v));

  return pattern.replace(TOKEN_REGEX, (token) => {
    switch (token) {
      case 'YYYY':
        return num(year);
      case 'YY':
        return num(pad2(year % 100));
      case 'MMMM':
        return GREGORIAN_MONTHS_AS[month] ?? '';
      case 'MMM':
        return GREGORIAN_MONTHS_SHORT_AS[month] ?? '';
      case 'MM':
        return num(pad2(month + 1));
      case 'M':
        return num(month + 1);
      case 'DD':
        return num(pad2(day));
      case 'D':
        return num(day);
      case 'dddd':
        return ASSAMESE_DAYS[weekday] ?? '';
      case 'ddd':
        return ASSAMESE_DAYS_SHORT[weekday] ?? '';
      case 'HH':
        return num(pad2(hours24));
      case 'H':
        return num(hours24);
      case 'hh':
        return num(pad2(hours12));
      case 'h':
        return num(hours12);
      case 'mm':
        return num(pad2(minutes));
      case 'm':
        return num(minutes);
      case 'ss':
        return num(pad2(seconds));
      case 's':
        return num(seconds);
      case 'A':
        return getTimePeriod(hours24);
      default:
        return token;
    }
  });
}
