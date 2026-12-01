const ASSAMESE_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

const DIGIT_TO_ASCII: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

/**
 * Convert ASCII digits (0-9) in a string or number to Assamese numerals (০-৯).
 *
 * @example
 * toAssameseDigits(2026) // "২০২৬"
 * toAssameseDigits("17-11-2026") // "১৭-১১-২০২৬"
 */
export function toAssameseDigits(input: string | number): string {
  return String(input).replace(/[0-9]/g, (ch) => ASSAMESE_DIGITS[Number(ch)] ?? ch);
}

/**
 * Convert Assamese numerals (০-৯) in a string back to ASCII digits (0-9).
 *
 * @example
 * fromAssameseDigits("২০২৬") // "2026"
 */
export function fromAssameseDigits(input: string): string {
  return input.replace(/[০-৯]/g, (ch) => DIGIT_TO_ASCII[ch] ?? ch);
}
