import { toAssameseDigits } from './digits.js';

export interface TimeAgoOptions {
  /** Reference "now" timestamp. Defaults to `new Date()`. */
  now?: Date;
  /** Output ASCII digits instead of Assamese numerals. Default: false. */
  asciiDigits?: boolean;
}

/**
 * Format a timestamp as human-friendly relative time in Assamese.
 *
 * @example
 * timeAgo(new Date(Date.now() - 5 * 60 * 1000)) // "৫ মিনিট আগতে"
 * timeAgo(new Date(Date.now() + 2 * 86_400_000)) // "২ দিন পিছত"
 */
export function timeAgo(date: Date, options: TimeAgoOptions = {}): string {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new RangeError('Invalid Date passed to timeAgo');
  }

  const now = options.now ?? new Date();
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new RangeError('Invalid reference Date passed to timeAgo');
  }

  const asciiDigits = options.asciiDigits ?? false;
  const num = (n: number): string => (asciiDigits ? String(n) : toAssameseDigits(n));

  const diffMs = now.getTime() - date.getTime();
  const isFuture = diffMs < 0;
  const absSeconds = Math.floor(Math.abs(diffMs) / 1000);

  if (absSeconds < 10) {
    return 'এতিয়াই';
  }

  const suffix = isFuture ? 'পিছত' : 'আগতে';

  if (absSeconds < 60) {
    return `${num(absSeconds)} ছেকেণ্ড ${suffix}`;
  }

  const minutes = Math.floor(absSeconds / 60);
  if (minutes < 60) {
    return `${num(minutes)} মিনিট ${suffix}`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${num(hours)} ঘণ্টা ${suffix}`;
  }

  const days = Math.floor(hours / 24);
  if (days === 1) {
    return isFuture ? 'কাইলৈ' : 'কালি';
  }
  if (days < 30) {
    return `${num(days)} দিন ${suffix}`;
  }

  const months = Math.floor(days / 30);
  if (months < 12) {
    return `${num(months)} মাহ ${suffix}`;
  }

  const years = Math.floor(days / 365);
  return `${num(years)} বছৰ ${suffix}`;
}
