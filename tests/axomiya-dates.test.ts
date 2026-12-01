import { describe, expect, it } from 'vitest';
import {
  formatDate,
  fromAssameseDigits,
  getAssameseSeason,
  getTimePeriod,
  timeAgo,
  toAssameseCalendar,
  toAssameseDigits,
} from '../src/index.js';

describe('digits conversion', () => {
  it('converts ASCII digits to Assamese numerals', () => {
    expect(toAssameseDigits(0)).toBe('০');
    expect(toAssameseDigits(2026)).toBe('২০২৬');
    expect(toAssameseDigits('17-11-2026')).toBe('১৭-১১-২০২৬');
    expect(toAssameseDigits('456 downloads')).toBe('৪৫৬ downloads');
  });

  it('converts Assamese numerals back to ASCII digits', () => {
    expect(fromAssameseDigits('২০২৬')).toBe('2026');
    expect(fromAssameseDigits('১৭ নৱেম্বৰ, ২০২৬')).toBe('17 নৱেম্বৰ, 2026');
  });
});

describe('formatDate', () => {
  it('formats full Gregorian dates into Assamese script', () => {
    const d = new Date(2026, 10, 17, 23, 5, 9); // Tue Nov 17 2026 23:05:09
    expect(formatDate(d, 'dddd, DD MMMM YYYY')).toBe('মঙলবাৰ, ১৭ নৱেম্বৰ ২০২৬');
    expect(formatDate(d, 'DD/MM/YY')).toBe('১৭/১১/২৬');
    expect(formatDate(d, 'A hh:mm:ss')).toBe('ৰাতি ১১:০৫:০৯');
    expect(formatDate(d, 'HH:mm')).toBe('২৩:০৫');
  });

  it('supports ASCII digits option', () => {
    const d = new Date(2026, 3, 15, 8, 30, 0); // Wed Apr 15 2026 08:30
    expect(formatDate(d, 'dddd, DD MMMM YYYY', { asciiDigits: true })).toBe(
      'বুধবাৰ, 15 এপ্ৰিল 2026',
    );
    expect(formatDate(d, 'A h:mm', { asciiDigits: true })).toBe('ৰাতিপুৱা 8:30');
  });

  it('throws on invalid dates', () => {
    expect(() => formatDate(new Date('invalid'))).toThrow(RangeError);
  });
});

describe('getTimePeriod', () => {
  it('returns correct Assamese time-of-day periods', () => {
    expect(getTimePeriod(6)).toBe('ৰাতিপুৱা');
    expect(getTimePeriod(13)).toBe('দুপৰীয়া');
    expect(getTimePeriod(16)).toBe('আবেলি');
    expect(getTimePeriod(19)).toBe('গধূলি');
    expect(getTimePeriod(22)).toBe('ৰাতি');
    expect(getTimePeriod(2)).toBe('ৰাতি');
  });
});

describe('toAssameseCalendar', () => {
  it('maps Bohag Bihu (April 15) to 1 Bohag and Bhaskarabda year', () => {
    const bohag1 = toAssameseCalendar(new Date(2026, 3, 15));
    expect(bohag1.year).toBe(1433);
    expect(bohag1.era).toBe('bhaskarabda');
    expect(bohag1.eraName).toBe('ভাস্কৰাব্দ');
    expect(bohag1.month).toBe("ব'হাগ");
    expect(bohag1.monthIndex).toBe(1);
    expect(bohag1.day).toBe(1);
    expect(bohag1.season).toBe('গ্ৰীষ্ম');
    expect(bohag1.formatted).toBe("১ ব'হাগ, ১৪৩৩ ভাস্কৰাব্দ");
  });

  it('maps Goru Bihu (April 14) to last day of Chot in previous Bhaskarabda year', () => {
    const goruBihu = toAssameseCalendar(new Date(2026, 3, 14));
    expect(goruBihu.year).toBe(1432);
    expect(goruBihu.month).toBe("চ'ত");
    expect(goruBihu.monthIndex).toBe(12);
    expect(goruBihu.day).toBe(31);
    expect(goruBihu.season).toBe('বসন্ত');
  });

  it('maps Magh Bihu (January 15) to 1 Magh and Uruka (January 14) to 30 Puh', () => {
    const uruka = toAssameseCalendar(new Date(2026, 0, 14));
    expect(uruka.month).toBe('পুহ');
    expect(uruka.day).toBe(30);
    expect(uruka.year).toBe(1432);

    const maghBihu = toAssameseCalendar(new Date(2026, 0, 15));
    expect(maghBihu.month).toBe('মাঘ');
    expect(maghBihu.day).toBe(1);
    expect(maghBihu.year).toBe(1432);
    expect(maghBihu.season).toBe('শীত');
  });

  it('maps Kati Bihu (October 18) to 1 Kati', () => {
    const katiBihu = toAssameseCalendar(new Date(2026, 9, 18));
    expect(katiBihu.month).toBe('কাতি');
    expect(katiBihu.day).toBe(1);
    expect(katiBihu.year).toBe(1433);
    expect(katiBihu.season).toBe('হেমন্ত');
  });

  it('supports Shaka era and ASCII digits', () => {
    const shaka = toAssameseCalendar(new Date(2026, 3, 15), {
      era: 'shaka',
      asciiDigits: true,
    });
    expect(shaka.year).toBe(1948);
    expect(shaka.eraName).toBe('শকাব্দ');
    expect(shaka.formatted).toBe("1 ব'হাগ, 1948 শকাব্দ");
  });

  it('handles leap year Phagun having 31 days', () => {
    // 2024 is a leap year: Feb 13..Feb 29 (17 days) + Mar 1..Mar 14 (14 days) = 31 days
    const lastPhagunLeap = toAssameseCalendar(new Date(2024, 2, 14));
    expect(lastPhagunLeap.month).toBe('ফাগুন');
    expect(lastPhagunLeap.day).toBe(31);

    // 2025 is non-leap: Feb 13..Feb 28 (16 days) + Mar 1..Mar 14 (14 days) = 30 days
    const lastPhagunCommon = toAssameseCalendar(new Date(2025, 2, 14));
    expect(lastPhagunCommon.month).toBe('ফাগুন');
    expect(lastPhagunCommon.day).toBe(30);
  });

  it('returns correct seasons for all 12 months', () => {
    expect(getAssameseSeason(0)).toBe('গ্ৰীষ্ম');
    expect(getAssameseSeason(2)).toBe('বৰ্ষা');
    expect(getAssameseSeason(4)).toBe('শৰৎ');
    expect(getAssameseSeason(6)).toBe('হেমন্ত');
    expect(getAssameseSeason(8)).toBe('শীত');
    expect(getAssameseSeason(10)).toBe('বসন্ত');
  });
});

describe('timeAgo', () => {
  const now = new Date('2026-11-17T12:00:00Z');

  it('formats past relative times in Assamese', () => {
    expect(timeAgo(new Date('2026-11-17T11:59:55Z'), { now })).toBe('এতিয়াই');
    expect(timeAgo(new Date('2026-11-17T11:59:30Z'), { now })).toBe('৩০ ছেকেণ্ড আগতে');
    expect(timeAgo(new Date('2026-11-17T11:45:00Z'), { now })).toBe('১৫ মিনিট আগতে');
    expect(timeAgo(new Date('2026-11-17T09:00:00Z'), { now })).toBe('৩ ঘণ্টা আগতে');
    expect(timeAgo(new Date('2026-11-16T12:00:00Z'), { now })).toBe('কালি');
    expect(timeAgo(new Date('2026-11-12T12:00:00Z'), { now })).toBe('৫ দিন আগতে');
    expect(timeAgo(new Date('2026-09-17T12:00:00Z'), { now })).toBe('২ মাহ আগতে');
    expect(timeAgo(new Date('2024-11-17T12:00:00Z'), { now })).toBe('২ বছৰ আগতে');
  });

  it('formats future relative times in Assamese', () => {
    expect(timeAgo(new Date('2026-11-17T12:10:00Z'), { now })).toBe('১০ মিনিট পিছত');
    expect(timeAgo(new Date('2026-11-18T12:00:00Z'), { now })).toBe('কাইলৈ');
    expect(timeAgo(new Date('2026-11-22T12:00:00Z'), { now })).toBe('৫ দিন পিছত');
  });

  it('supports ASCII digits option', () => {
    expect(
      timeAgo(new Date('2026-11-17T11:45:00Z'), { now, asciiDigits: true }),
    ).toBe('15 মিনিট আগতে');
  });
});
