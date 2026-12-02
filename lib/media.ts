import type { SheetRow } from "@/lib/sheets";

// ─────────────────────────────────────────────────────────────────────────────
// Media items from the "media" tab of the Google Sheet.
//
// Columns:  type | title | url | thumbnail_url
//   type           "video" or "image" (blank = image, unless the url is YouTube/Vimeo)
//   title          the small name shown over the item
//   url            Google Drive share link, YouTube, Vimeo, or any direct https link
//   thumbnail_url  optional, videos only (Drive link or direct image); if blank we use the
//                  YouTube thumbnail or the Drive file's own preview image
//
// Drive files must be shared as "Anyone with the link → Viewer" to display.
// ─────────────────────────────────────────────────────────────────────────────

export interface MediaItem {
  kind: "video" | "image";
  title: string;
  /** Small image used in the grid */
  thumb: string;
  /** Large image (images only) */
  full: string;
  /** Player URL (videos only); null means we can't embed it, so link out instead */
  embed: string | null;
  /** Original link, used when a video can't be embedded */
  href: string;
}

// Accepts https links and site-relative paths like /images/photo.jpg (but not //host)
const isHttp = (url: string) => {
  const u = url.trim();
  return /^https?:[/][/]/i.test(u) || (u.startsWith("/") && !u.startsWith("//"));
};

function driveId(url: string): string | null {
  const m = url.match(/\/d\/([A-Za-z0-9_-]+)/) ?? url.match(/[?&]id=([A-Za-z0-9_-]+)/);
  return m ? m[1] : null;
}

function youtubeId(url: string): string | null {
  const m = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/,
  );
  return m ? m[1] : null;
}

function vimeoId(url: string): string | null {
  const m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return m ? m[1] : null;
}

/** Turns a Drive share link into a displayable image URL; other links pass through. */
function imageUrl(url: string, width: number): string {
  const u = url.trim();
  if (!isHttp(u)) return "";
  const id = u.includes("drive.google.com") || u.includes("docs.google.com") ? driveId(u) : null;
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w${width}` : u;
}

function videoThumb(url: string, thumbCell: string): string {
  if (thumbCell) return imageUrl(thumbCell, 800);
  const yt = youtubeId(url);
  if (yt) return `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`;
  const drive = driveId(url);
  if (drive && url.includes("google.com")) return `https://drive.google.com/thumbnail?id=${drive}&sz=w800`;
  return "";
}

function embedUrl(url: string): string | null {
  const yt = youtubeId(url);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`;
  const vimeo = vimeoId(url);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo}?autoplay=1`;
  const drive = driveId(url);
  if (drive && url.includes("google.com")) return `https://drive.google.com/file/d/${drive}/preview`;
  return null;
}

/** Splits sheet rows into videos and images. Videos are shown first; sheet order is kept within each group. */
export function toMediaItems(rows: SheetRow[] | null): { videos: MediaItem[]; images: MediaItem[] } {
  const videos: MediaItem[] = [];
  const images: MediaItem[] = [];

  for (const row of rows ?? []) {
    const url = (row.url ?? "").trim();
    if (!url || !isHttp(url)) continue; // also skips rows from the wrong tab

    const declared = (row.type ?? "").trim().toLowerCase();
    const looksLikeVideo = Boolean(youtubeId(url) || vimeoId(url));
    const kind: "video" | "image" =
      declared === "video" ? "video" : declared === "image" ? "image" : looksLikeVideo ? "video" : "image";

    if (kind === "video") {
      videos.push({
        kind,
        title: row.title ?? "",
        thumb: videoThumb(url, (row.thumbnail_url ?? "").trim()),
        full: "",
        embed: embedUrl(url),
        href: url,
      });
    } else {
      images.push({
        kind,
        title: row.title ?? "",
        thumb: imageUrl(url, 800),
        full: imageUrl(url, 1800),
        embed: null,
        href: url,
      });
    }
  }
  return { videos, images };
}
