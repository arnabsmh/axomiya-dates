/** Full Assamese names for days of the week (Sunday = 0 through Saturday = 6). */
export const ASSAMESE_DAYS = [
  'দেওবাৰ',
  'সোমবাৰ',
  'মঙলবাৰ',
  'বুধবাৰ',
  'বৃহস্পতিবাৰ',
  'শুক্ৰবাৰ',
  'শনিবাৰ',
] as const;

/** Short Assamese names for days of the week. */
export const ASSAMESE_DAYS_SHORT = [
  'দেও',
  'সোম',
  'মঙল',
  'বুধ',
  'বৃহঃ',
  'শুক্ৰ',
  'শনি',
] as const;

/** Full Assamese names for Gregorian months (January = 0 through December = 11). */
export const GREGORIAN_MONTHS_AS = [
  'জানুৱাৰী',
  'ফেব্ৰুৱাৰী',
  'মাৰ্চ',
  'এপ্ৰিল',
  "মে'",
  'জুন',
  'জুলাই',
  'আগষ্ট',
  'ছেপ্টেম্বৰ',
  'অক্টোবৰ',
  'নৱেম্বৰ',
  'ডিচেম্বৰ',
] as const;

/** Short Assamese names for Gregorian months. */
export const GREGORIAN_MONTHS_SHORT_AS = [
  'জানুঃ',
  'ফেব্ৰুঃ',
  'মাৰ্চ',
  'এপ্ৰিল',
  "মে'",
  'জুন',
  'জুলাই',
  'আগঃ',
  'ছেপ্টেঃ',
  'অক্টোঃ',
  'নৱেঃ',
  'ডিচেঃ',
] as const;

/** Traditional Assamese solar calendar months (ব'হাগ = 0 through চ'ত = 11). */
export const ASSAMESE_MONTHS = [
  "ব'হাগ",
  'জেঠ',
  'আহাৰ',
  'শাওন',
  'ভাদ',
  'আহিন',
  'কাতি',
  'আঘোণ',
  'পুহ',
  'মাঘ',
  'ফাগুন',
  "চ'ত",
] as const;

/** Traditional Assamese six seasons (ষড়ঋতু). */
export const ASSAMESE_SEASONS = [
  'গ্ৰীষ্ম',
  'বৰ্ষা',
  'শৰৎ',
  'হেমন্ত',
  'শীত',
  'বসন্ত',
] as const;

export type AssameseSeason = (typeof ASSAMESE_SEASONS)[number];

/** Map traditional Assamese month index (0-11) to its season (ষড়ঋতু). */
export function getAssameseSeason(monthIndexZeroBased: number): AssameseSeason {
  const normalized = ((monthIndexZeroBased % 12) + 12) % 12;
  const seasonIdx = Math.floor(normalized / 2);
  return ASSAMESE_SEASONS[seasonIdx] ?? 'গ্ৰীষ্ম';
}

/** Return the Assamese time-of-day label for a 24-hour clock hour (0-23). */
export function getTimePeriod(hour: number): string {
  const h = ((hour % 24) + 24) % 24;
  if (h >= 4 && h < 12) return 'ৰাতিপুৱা';
  if (h >= 12 && h < 16) return 'দুপৰীয়া';
  if (h >= 16 && h < 18) return 'আবেলি';
  if (h >= 18 && h < 20) return 'গধূলি';
  return 'ৰাতি';
}
