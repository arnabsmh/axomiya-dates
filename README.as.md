# অসমীয়া দিন-বাৰ · axomiya-dates

**অসমীয়া ভাষাত তাৰিখ, বাৰ, সংখ্যা, সময়ৰ ব্যৱধান আৰু পৰম্পৰাগত অসমীয়া কেলেণ্ডাৰ (ভাস্কৰাব্দ আৰু শকাব্দ) দেখুৱাবলৈ এটা সৰু TypeScript/JavaScript লাইব্ৰেৰী আৰু CLI।**

> Read in English → [README.md](README.md)

## বৈশিষ্ট্যসমূহ

- **কোনো বাহ্যিক নিৰ্ভৰশীলতা (zero dependency) নাই** — Node.js আৰু ব্ৰাউজাৰ দুয়োটাতে চলে।
- **অসমীয়া অংক ৰূপান্তৰ** — `0–9` আৰু `০–৯`ৰ মাজত সহজ ৰূপান্তৰ।
- **তাৰিখ আৰু সময়ৰ ফৰ্মেট** — বাৰৰ নাম (`দেওবাৰ`–`শনিবাৰ`), মাহৰ নাম আৰু দিনৰ ভাগ (`ৰাতিপুৱা`, `দুপৰীয়া`, `আবেলি`, `গধূলি`, `ৰাতি`)।
- **অসমীয়া কেলেণ্ডাৰ** — ব'হাগৰ পৰা চ'তলৈ মাহ, ষড়ঋতু, আৰু ভাস্কৰাব্দ / শকাব্দ গণনা।
- **আপেক্ষিক সময় (`timeAgo`)** — যেনে `১৫ মিনিট আগতে`, `কালি`, `কাইলৈ`, `২ দিন পিছত`।
- **কমাণ্ড লাইন (CLI)** — টাৰ্মিনেলতে `npx axomiya-dates` চলাই আজিৰ তাৰিখ চাওক।

## ইনষ্টল কৰা

```sh
npm install axomiya-dates
```

## ব্যৱহাৰ

```ts
import { formatDate, toAssameseCalendar, timeAgo, toAssameseDigits } from 'axomiya-dates';

formatDate(new Date(2026, 10, 17), 'dddd, DD MMMM YYYY');
// => "মঙলবাৰ, ১৭ নৱেম্বৰ ২০২৬"

toAssameseCalendar(new Date(2026, 3, 15)).formatted;
// => "১ ব'হাগ, ১৪৩৩ ভাস্কৰাব্দ"

timeAgo(new Date(Date.now() - 15 * 60 * 1000));
// => "১৫ মিনিট আগতে"

toAssameseDigits(456);
// => "৪৫৬"
```

## নিৰ্মাতা

- **অৰ্ণৱ শৰ্মা** ([@arnabsmh](https://github.com/arnabsmh))

## অনুজ্ঞাপত্ৰ

[MIT](LICENSE)
