# অসমীয়া দিন-বাৰ · axomiya-dates

**A lightweight, zero-dependency TypeScript & JavaScript library and CLI for Assamese dates, numerals, relative timestamps, and the traditional Assamese Solar Calendar (ভাস্কৰাব্দ / Bhaskarabda & শকাব্দ / Shaka).**

> অসমীয়াত পঢ়ক → [README.as.md](README.as.md)

## Features

- **Zero runtime dependencies** — works in Node.js and browsers (ESM & CommonJS).
- **Assamese numerals** — effortless conversion between `0–9` and `০–৯`.
- **Flexible date & time formatting** — full/short weekdays, Gregorian months in Assamese, and native time-of-day periods (`ৰাতিপুৱা`, `দুপৰীয়া`, `আবেলি`, `গধূলি`, `ৰাতি`).
- **Traditional Assamese Calendar** — converts Gregorian dates to Assamese months (`ব'হাগ` through `চ'ত`), six seasons (`ষড়ঋতু`), and both **Bhaskarabda (ভাস্কৰাব্দ)** and **Shaka (শকাব্দ)** eras.
- **Relative time (`timeAgo`)** — human-friendly timestamps like `৫ মিনিট আগতে`, `কালি`, `কাইলৈ`, `২ দিন পিছত`.
- **Built-in CLI** — run `npx axomiya-dates` straight from your terminal.

---

## Install

```sh
npm install axomiya-dates
```

Or run the CLI directly without installing:

```sh
npx axomiya-dates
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
} from 'axomiya-dates';

// 1. Format Gregorian dates in Assamese
formatDate(new Date(2026, 10, 17, 23, 5), 'dddd, DD MMMM YYYY');
// => "মঙলবাৰ, ১৭ নৱেম্বৰ ২০২৬"

formatDate(new Date(2026, 10, 17, 23, 5), 'A hh:mm');
// => "ৰাতি ১১:০৫"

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

// 3. Relative timestamps
timeAgo(new Date(Date.now() - 15 * 60 * 1000));
// => "১৫ মিনিট আগতে"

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

Example output:

```
তাৰিখ (Gregorian) : বুধবাৰ, ১৫ এপ্ৰিল ২০২৬
অসমীয়া কেলেণ্ডাৰ  : ১ ব'হাগ, ১৪৩৩ ভাস্কৰাব্দ
ঋতু (Season)      : গ্ৰীষ্ম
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
