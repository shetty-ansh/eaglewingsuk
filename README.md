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
| `/` | `home` (key/value) | Wired up (`HomePillars`). Template: `sheet-templates/home.csv` |
| `/about` | `about` (key/value) | Wired up. Template: `sheet-templates/about.csv` |
| `/what-we-do` | `what_we_do` (key/value), `testaments` (list) | Wired up. Templates: `sheet-templates/what_we_do.csv`, `sheet-templates/testaments.csv` |
| `/visit-israel` | `visit_israel` (key/value) | Wired up. Template: `sheet-templates/visit_israel.csv` |
| `/visit-israel/church-leaders` | `visit_israel_church_leaders` (key/value) | Wired up. Template: `sheet-templates/visit_israel_church_leaders.csv` |
| `/visit-israel/young-adults` | `visit_israel_young_adults` (key/value) | Wired up. Template: `sheet-templates/visit_israel_young_adults.csv` |
| `/covenant` | — | Static essay (`app/covenant/page.tsx`) |
| `/media` | `media` (key/value) | Wired up. Template: `sheet-templates/media.csv` |
| `/events` | `events` (key/value), `event_gallery` (list) | Wired up. Templates: `sheet-templates/events.csv`, `sheet-templates/event_gallery.csv` |

### Adding more events (`events` tab)

Each event uses a numbered prefix (`event1_`, `event2_`, `event3_`, …). To add a new event:

1. Copy the 8 `event1_*` rows (`title`, `date`, `time`, `location`, `description`, `image_url`, `button_label`, `button_url`) and change the number to the next one (`event2_title`, `event2_date`, etc.).
2. Fill in `event<N>_title` — any event with a blank title is ignored, so you can keep empty templates ready or hide an event by clearing its title.
3. Events appear in numerical order (`event1`, `event2`, `event3`, …). For `image_url`, you can paste a normal Google Drive share link (just share the image file as **Anyone with the link → Viewer**). For `button_url`, use a full `https://...` link (if left blank, no button is shown).

**Warnings:**
- **Do not rename or add spaces to keys** — `event3_title` works, `event 3 title` or `Event3_Title` will be ignored.
- **No duplicate keys** — if two rows have the same key (e.g. `event2_title` twice), the lower row overwrites the first.
- **Google Drive images** — the image file itself must be shared as **Anyone with the link → Viewer**, not just the spreadsheet.
- **Button links** — must start with `https://` or `http://`, otherwise the button is hidden.
- **Date & time format:** `date` is displayed as plain text in a compact `120px` timeline column — use **`Day, DD-MM-YYYY`** (e.g. `Sat, 13-03-2027`) or **`TBC`**, and **`19:00`** (`HH:MM`) for `time` (or leave blank). In Google Sheets, format the `value` column as **Plain text** (or prefix with `'`) so Sheets doesn't auto-reformat dates or times.
- **Cache delay** — edits can take a few minutes to appear on the live site.

### Saving queries to the Google Sheet (`queries` tab)

The homepage query form (`components/ReachOut.tsx`) posts to `/api/query`, which forwards submissions to `GOOGLE_SHEET_WEBHOOK_URL`:

1. In your Google Sheet, create a tab named **`queries`** with headers: `Timestamp`, `Name`, `Email`, `Query`.
2. Open **Extensions → Apps Script**, paste the following, and deploy as a **Web app** (**Execute as:** Me, **Who has access:** Anyone):

```javascript
function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("queries");
  sheet.appendRow([data.timestamp, data.name, data.email, data.query]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
```

3. Set `GOOGLE_SHEET_WEBHOOK_URL=<your-web-app-url>` in `.env.local` and in your Vercel project environment variables.

The loader lives in `lib/sheets.ts`. To wire up another page, copy the pattern in `app/about/page.tsx`.
