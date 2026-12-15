import { cacheLife } from "next/cache";

// ─────────────────────────────────────────────────────────────────────────────
// Google Sheets content loader
//
// One spreadsheet (GOOGLE_SHEET_ID) holds one tab per page. Each tab is read
// as CSV through Google's public gviz endpoint, so the sheet must be shared
// as "Anyone with the link → Viewer". No API key is needed.
//
// If the sheet ID is missing, or a tab can't be read, the loaders return
// null / {} and the page falls back to its built-in default text.
// ─────────────────────────────────────────────────────────────────────────────

export type SheetRow = Record<string, string>;

/** Header names are lower-cased and spaces become underscores ("Card Title" → "card_title"). */
function normaliseHeader(h: string): string {
  return h.trim().toLowerCase().replace(/\s+/g, "_");
}

/** Minimal RFC 4180 CSV parser: handles quoted fields, "" escapes and newlines inside quotes. */
export function parseCsv(input: string): string[][] {
  const text = input.charCodeAt(0) === 0xfeff ? input.slice(1) : input;
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\r") {
      // ignored; the \n that follows ends the row
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

/** Turns CSV text into one object per non-empty row, keyed by the header row. */
export function csvToRows(csv: string): SheetRow[] {
  const [header, ...body] = parseCsv(csv);
  if (!header) return [];
  const keys = header.map(normaliseHeader);

  return body
    .filter((cells) => cells.some((c) => c.trim() !== ""))
    .map((cells) => {
      const obj: SheetRow = {};
      keys.forEach((key, i) => {
        if (key) obj[key] = (cells[i] ?? "").trim();
      });
      return obj;
    });
}

/**
 * Fetches one tab as CSV. Cached for 5 minutes (`revalidate: 300`), so edits
 * in the sheet appear on the site within ~5 minutes of saving.
 * Throws on failure so failed reads are not cached.
 */
async function fetchTabCsv(sheetId: string, tab: string): Promise<string> {
  "use cache";
  cacheLife({
    stale: 300,
    revalidate: 300,
    expire: 3600,
  });

  const url =
    `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}` +
    `/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(tab)}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Sheet tab "${tab}" responded with HTTP ${res.status}`);
  }

  const text = await res.text();
  // A private sheet or missing tab returns an HTML page with a 200 status.
  if (text.trimStart().startsWith("<")) {
    throw new Error(
      `Sheet tab "${tab}" is not readable. Check the tab name and that the sheet is shared as "Anyone with the link".`,
    );
  }
  return text;
}

async function readTab(tab: string): Promise<string | null> {
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!sheetId) {
    console.warn("[sheets] GOOGLE_SHEET_ID is not set; using default content.");
    return null;
  }
  try {
    return await fetchTabCsv(sheetId, tab);
  } catch (err) {
    console.warn(`[sheets] ${(err as Error).message}; using default content.`);
    return null;
  }
}

/** Loads a repeating list (header row + one item per row). Returns null if unavailable. */
export async function loadSheetRows(tab: string): Promise<SheetRow[] | null> {
  const csv = await readTab(tab);
  return csv === null ? null : csvToRows(csv);
}

/**
 * Loads a `key | value` tab as a flat object. Returns {} if unavailable.
 * Use `withDefaults` to merge the result over built-in text.
 */
export async function loadSheetKeyValues(
  tab: string,
): Promise<Record<string, string>> {
  const csv = await readTab(tab);
  if (csv === null) return {};

  // Google returns the first tab when the requested tab name doesn't exist.
  // Guard against a typo silently showing another page's content.
  const [header] = parseCsv(csv);
  const cols = (header ?? []).map(normaliseHeader);
  if (!cols.includes("key") || !cols.includes("value")) {
    console.warn(
      `[sheets] Tab "${tab}" must have "key" and "value" headers (check the tab name); using default content.`,
    );
    return {};
  }

  const rows = csvToRows(csv);
  const out: Record<string, string> = {};
  for (const row of rows) {
    if (row.key) out[row.key] = row.value ?? "";
  }
  return out;
}

/**
 * Converts a Google Drive share link (e.g. `.../file/d/<ID>/view`) into a
 * direct image URL that works inside `<img src>`. Non-Drive URLs are returned as-is.
 */
export function normaliseImageUrl(url: string): string {
  const trimmed = url.trim();
  const fileMatch = trimmed.match(
    /^https?:\/\/drive\.google\.com\/file\/d\/([^/]+)/,
  );
  if (fileMatch) {
    return `https://lh3.googleusercontent.com/d/${fileMatch[1]}=w1600`;
  }
  const idMatch = trimmed.match(
    /^https?:\/\/drive\.google\.com\/(?:open|uc|thumbnail)\?.*[?&]id=([^&]+)/,
  );
  if (idMatch) {
    return `https://lh3.googleusercontent.com/d/${idMatch[1]}=w1600`;
  }
  return trimmed;
}

/** Keys for images (and their alt text). These always come from the code, never the sheet. */
const IMAGE_KEY = /(^|_)(image|img|thumbnail)(_|$)/i;

/**
 * Overlays non-empty sheet values onto defaults. A blank cell in the sheet
 * keeps the default, so the admin can leave a field empty without breaking the page.
 * Only text comes from the sheet: image cells are ignored (see IMAGE_KEY).
 */
export function withDefaults<T extends Record<string, string>>(
  defaults: T,
  fromSheet: Record<string, string>,
): T {
  const out = { ...defaults };
  for (const key of Object.keys(defaults) as (keyof T)[]) {
    if (IMAGE_KEY.test(key as string)) continue;
    const value = fromSheet[key as string];
    if (value && value.trim() !== "") out[key] = value as T[keyof T];
  }
  return out;
}
