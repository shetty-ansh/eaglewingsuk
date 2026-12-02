This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Page content from Google Sheets

Page text is read from one Google Sheet, with one tab per page. Add or change content in the sheet and the site picks it up after the cache refreshes (usually within a few minutes).

### One-time setup

1. Create a Google Sheet and add a tab for each page. Tab names are exact and lower-case, e.g. `events`.
2. Share the sheet: **Share → General access → Anyone with the link → Viewer**. The site reads it as a public CSV, so no API key is needed.
3. Set the sheet ID (the long string in the sheet URL between `/d/` and `/edit`):
   - Locally, in `.env.local`: `GOOGLE_SHEET_ID=your-sheet-id`
   - In production, as an environment variable on the host (e.g. Vercel project settings).

### Tab formats

- **Key/value tabs** (single pieces of text): two columns, `key` and `value`. Keys must match the names in the page's `DEFAULTS` object.
- **List tabs** (repeated items such as cards): a header row, then one item per row.

A blank cell keeps the built-in default text, so a field can be left empty without breaking the page. If the sheet can't be read, the site shows the defaults and logs a warning on the server.

### Pages

| Page | Tab | Status |
| --- | --- | --- |
| `/about` | `about` (key/value) | Wired up. Template: `sheet-templates/about.csv` |
| `/what-we-do` | cards + testimonials | Not yet wired |
| `/visit-israel`, `/visit-israel/church-leaders`, `/visit-israel/young-adults` | — | Not yet wired |
| `/events` | — | Not from the sheet; the calendar comes from Luma |

The loader lives in `lib/sheets.ts`. To wire up another page, copy the pattern in `app/about/page.tsx`.
