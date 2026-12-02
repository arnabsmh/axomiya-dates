import { formatDate, toAssameseCalendar } from './index.js';

const VERSION = '0.1.1';

function printHelp(): void {
  console.log(`axomiya-dates v${VERSION} — অসমীয়া দিন-বাৰ আৰু তাৰিখ

Usage:
  axomiya-dates [options]

Options:
  -d, --date <YYYY-MM-DD>  Show details for a specific Gregorian date
  --shaka                  Display traditional calendar in Shaka (শকাব্দ) era
  --ascii                  Use ASCII digits (0-9) instead of Assamese numerals (০-৯)
  -v, --version            Show version number
  -h, --help               Show this help message
`);
}

function parseDateArg(value: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    throw new Error(`Invalid date format "${value}". Expected YYYY-MM-DD (e.g. 2026-04-15).`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const d = new Date(year, month, day, 12, 0, 0);
  if (d.getFullYear() !== year || d.getMonth() !== month || d.getDate() !== day) {
    throw new Error(`Calendar date "${value}" does not exist.`);
  }
  return d;
}

function main(): void {
  const args = process.argv.slice(2);
  let targetDate = new Date();
  let useShaka = false;
  let asciiDigits = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '-h' || arg === '--help') {
      printHelp();
      return;
    }
    if (arg === '-v' || arg === '--version') {
      console.log(VERSION);
      return;
    }
    if (arg === '--shaka') {
      useShaka = true;
      continue;
    }
    if (arg === '--ascii') {
      asciiDigits = true;
      continue;
    }
    if (arg === '-d' || arg === '--date') {
      const next = args[i + 1];
      if (!next) {
        console.error('Error: --date requires a YYYY-MM-DD value.');
        process.exit(2);
      }
      try {
        targetDate = parseDateArg(next);
      } catch (err) {
        console.error(`Error: ${err instanceof Error ? err.message : String(err)}`);
        process.exit(2);
      }
      i++;
      continue;
    }
    console.error(`Unknown option: ${arg}`);
    process.exit(2);
  }

  const gregorian = formatDate(targetDate, 'dddd, DD MMMM YYYY', { asciiDigits });
  const timeStr = formatDate(targetDate, 'A h:mm', { asciiDigits });
  const assamese = toAssameseCalendar(targetDate, {
    era: useShaka ? 'shaka' : 'bhaskarabda',
    asciiDigits,
  });

  console.log(`তাৰিখ (Gregorian) : ${gregorian}`);
  console.log(`অসমীয়া কেলেণ্ডাৰ  : ${assamese.formatted}`);
  console.log(`ঋতু (Season)      : ${assamese.season}`);
  if (!args.includes('-d') && !args.includes('--date')) {
    console.log(`সময় (Time)       : ${timeStr}`);
  }
}

main();
