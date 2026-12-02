# অসমীয়া দিন-বাৰ · axomiya-dates

**A lightweight, zero-dependency TypeScript & JavaScript library and CLI for Assamese dates, numerals, relative timestamps, six seasons (ষড়ঋতু), and the traditional Assamese Solar Calendar (ভাস্কৰাব্দ / Bhaskarabda & শকাব্দ / Shaka).**

> অসমীয়াত পঢ়ক → [README.as.md](README.as.md)

## Try it right now (no install needed)

```sh
npx axomiya-dates
```

Or inspect a specific date (like Bohag Bihu):

```sh
npx axomiya-dates --date 2026-04-15
```

```
তাৰিখ (Gregorian) : বুধবাৰ, ১৫ এপ্ৰিল ২০২৬
অসমীয়া কেলেণ্ডাৰ  : ১ ব'হাগ, ১৪৩৩ ভাস্কৰাব্দ
ঋতু (Season)      : গ্ৰীষ্ম
```

---

## Highlight Features

1. **Traditional Assamese Solar Calendar (`toAssameseCalendar`)** — Converts any Gregorian `Date` into traditional Assamese months (`ব'হাগ` through `চ'ত`) and calculates the year in both **Bhaskarabda (`ভাস্কৰাব্দ`)** and **Shaka (`শকাব্দ`)** eras, including leap-year handling.
2. **Six Assamese Seasons (`getAssameseSeason`)** — Automatically maps dates to the traditional six seasons (`ষড়ঋতু`: `গ্ৰীষ্ম`, `বৰ্ষা`, `শৰৎ`, `হেমন্ত`, `শীত`, `বসন্ত`).
3. **Human-Friendly Relative Time (`timeAgo`)** — Formats both past and future timestamps naturally in Assamese: `"এতিয়াই"` (just now), `"১৫ মিনিট আগতে"`, `"কালি"` (yesterday), `"কাইলৈ"` (tomorrow), `"৫ দিন পিছত"`, `"২ বছৰ আগতে"`.
4. **Assamese Time-of-Day Periods (`getTimePeriod` / token `A`)** — Labels 24-hour clock times natively: `ৰাতিপুৱা` (morning), `দুপৰীয়া` (noon), `আবেলি` (afternoon), `গধূলি` (evening), and `ৰাতি` (night).
5. **Flexible Token Formatting (`formatDate`)** — Supports familiar tokens (`YYYY`, `MMMM`, `MMM`, `DD`, `dddd`, `ddd`, `HH:mm`, `hh:mm`, `A`) with full and short Assamese month & weekday names, plus `{ asciiDigits: true }` for `0–9` output.
6. **Two-Way Assamese Numeral Converter (`toAssameseDigits` / `fromAssameseDigits`)** — Converts numbers and strings effortlessly between `0–9` and `০–৯`.
7. **Built-in Terminal CLI (`npx axomiya-dates`)** — Ready to run in any terminal with `--date YYYY-MM-DD`, `--shaka`, and `--ascii` options.
8. **Zero Dependencies & Dual ESM/CJS** — Lightweight (~16 kB), full TypeScript declarations, and works seamlessly in Node.js, React/Next.js, and browsers (`import` or `require`).

---

## Install

```sh
npm install axomiya-dates
```

---

## Usage

```ts
import {
  formatDate,
  toAssameseCalendar,
  timeAgo,
  toAssameseDigits,
  fromAssameseDigits,
  getTimePeriod,
  getAssameseSeason,
} from 'axomiya-dates';

// 1. Format Gregorian dates & time-of-day in Assamese
formatDate(new Date(2026, 10, 17, 23, 5), 'dddd, DD MMMM YYYY');
// => "মঙলবাৰ, ১৭ নৱেম্বৰ ২০২৬"

formatDate(new Date(2026, 10, 17, 23, 5), 'A hh:mm');
// => "ৰাতি ১১:০৫"

getTimePeriod(8);  // => "ৰাতিপুৱা"
getTimePeriod(18); // => "গধূলি"

// 2. Convert to Traditional Assamese Calendar (Bhaskarabda)
toAssameseCalendar(new Date(2026, 3, 15));
// => {
//   year: 1433,
//   era: 'bhaskarabda',
//   eraName: 'ভাস্কৰাব্দ',
//   month: "ব'হাগ",
//   monthIndex: 1,
//   day: 1,
//   weekday: 'বুধবাৰ',
//   season: 'গ্ৰীষ্ম',
//   formatted: "১ ব'হাগ, ১৪৩৩ ভাস্কৰাব্দ"
// }

// Shaka era support
toAssameseCalendar(new Date(2026, 3, 15), { era: 'shaka' }).formatted;
// => "১ ব'হাগ, ১৯৪৮ শকাব্দ"

// Season lookup (0 = ব'হাগ .. 11 = চ'ত)
getAssameseSeason(0); // => "গ্ৰীষ্ম"

// 3. Relative timestamps (past & future)
timeAgo(new Date(Date.now() - 15 * 60 * 1000)); // => "১৫ মিনিট আগতে"
timeAgo(new Date(Date.now() + 86_400_000));     // => "কাইলৈ"

// 4. Numeral conversion
toAssameseDigits('2026');     // => "২০২৬"
fromAssameseDigits('২০২৬');   // => "2026"
```

---

## Format Tokens

| Token  | Description                | Example   |
| ------ | -------------------------- | --------- |
| `YYYY` | 4-digit year               | `২০২৬`    |
| `YY`   | 2-digit year               | `২৬`      |
| `MMMM` | Full Gregorian month       | `নৱেম্বৰ` |
| `MMM`  | Short Gregorian month      | `নৱেঃ`    |
| `MM`   | Zero-padded month          | `১১`      |
| `M`    | Month number               | `১১`      |
| `DD`   | Zero-padded day            | `১৭`      |
| `D`    | Day number                 | `১৭`      |
| `dddd` | Full weekday               | `মঙলবাৰ`  |
| `ddd`  | Short weekday              | `মঙল`     |
| `HH`   | 24-hour clock (padded)     | `২৩`      |
| `hh`   | 12-hour clock (padded)     | `১১`      |
| `mm`   | Minutes (padded)           | `০৫`      |
| `ss`   | Seconds (padded)           | `০৯`      |
| `A`    | Assamese time-of-day label | `ৰাতি`    |

Pass `{ asciiDigits: true }` to `formatDate`, `toAssameseCalendar`, or `timeAgo` to display standard `0-9` digits instead of `০-৯`.

---

## CLI Usage

```sh
axomiya-dates                     # Today's date in Gregorian & Assamese calendar
axomiya-dates --date 2026-04-15   # Inspect a specific date (Bohag Bihu)
axomiya-dates --shaka             # Use Shaka era (শকাব্দ)
axomiya-dates --ascii             # Display 0-9 numerals
```

> **Note on Solar Calendar Transitions**: `toAssameseCalendar` uses the standard Assamese solar calendar alignment (`ব'হাগ ১` = April 15, `কাতি ১` = October 18, `মাঘ ১` = January 15). Astronomical panjikas may occasionally vary by ±1 day based on exact Sankranti solar transit timing.

---

## Development

```sh
npm install
npm test
npm run typecheck
npm run build
```

## Author

- **Arnab Sharmah** ([@arnabsmh](https://github.com/arnabsmh))

## License

[MIT](LICENSE)
