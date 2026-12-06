import type { SheetRow } from "@/lib/sheets";

// ─────────────────────────────────────────────────────────────────────────────
// Sample content so the Events and Media designs can be previewed.
//
// It appears only when the matching sheet tab has no rows, and only in development
// (npm run dev) or when SHOW_DUMMY_CONTENT=true is set. Production builds never show
// it by default. Once real rows are added to the sheet, the samples disappear.
// ─────────────────────────────────────────────────────────────────────────────

export function showDummy(): boolean {
  return process.env.NODE_ENV !== "production" || process.env.SHOW_DUMMY_CONTENT === "true";
}

export const DUMMY_EVENTS: SheetRow[] = [
  {
    title: "Sample: Leaders' Retreat Weekend",
    date: "Sat, 13-03-2027",
    time: "10:00",
    location: "Sample venue, London",
    description:
      "A sample description for a retreat weekend. Two or three short lines about what happens and who it is for.",
    image_url: "/images/our-story-web.jpg",
    button_label: "Book now",
    button_url: "https://example.com/retreat",
  },
  {
    title: "Sample: Prayer Evening",
    date: "Fri, 09-04-2027",
    time: "19:00",
    location: "Sample church, Manchester",
    description: "A sample description for an evening of worship and prayer for church leaders and their families.",
    image_url: "/images/visit-leaders-web.jpg",
    button_label: "View",
    button_url: "https://example.com/prayer",
  },
  {
    title: "Sample: Holy Land Info Session",
    date: "Sun, 02-05-2027",
    time: "15:00",
    location: "Online",
    description: "A sample description for an information session about the pilgrimage to Israel, with time for questions.",
    image_url: "/images/israel3-web.jpg",
    button_label: "Register",
    button_url: "https://example.com/info-session",
  },
  {
    title: "Sample: Leaders' Conference",
    date: "Sat, 05-06-2027",
    time: "09:30",
    location: "Sample conference centre, Birmingham",
    description: "A sample description for a one-day conference with teaching, worship and small-group conversation.",
    image_url: "/images/visit-israel2-web.jpg",
    button_label: "Book now",
    button_url: "https://example.com/conference",
  },
];

export const DUMMY_EVENT_GALLERY: SheetRow[] = [
  { image_url: "/images/visit-israel1-web.jpg", caption: "Sample caption: a large group gathered" },
  { image_url: "/images/visit-leaders2-web.jpg", caption: "Sample caption: a moment of celebration" },
  { image_url: "/images/israel1-web.jpg", caption: "Sample caption: overlooking Jerusalem" },
];

export const DUMMY_MEDIA: SheetRow[] = [
  // Videos (shown first). The first one opens a working sample player.
  { type: "video", title: "Sample video: Gathering highlights", url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ", thumbnail_url: "/images/visit-israel2-web.jpg" },
  { type: "video", title: "Sample video: A message for leaders", url: "https://example.com/video-2", thumbnail_url: "/images/our-story-web.jpg" },
  { type: "video", title: "Sample video: Journey to Israel", url: "https://example.com/video-3", thumbnail_url: "/images/israel1-web.jpg" },
  // Photos, mixed shapes
  { type: "image", title: "Prayer at the Western Wall", url: "/images/visit-leaders-web.jpg" },
  { type: "image", title: "Eyes closed in prayer", url: "/images/visit-youth-1-web.jpg" },
  { type: "image", title: "Olive terraces", url: "/images/israel3-web.jpg" },
  { type: "image", title: "A painting of Galilee (portrait)", url: "/images/jesus-potrait.png" },
  { type: "image", title: "Capernaum", url: "/images/israel5-web.jpg" },
  { type: "image", title: "Jordan River", url: "/images/visit-leaders2-web.jpg" },
  { type: "image", title: "Gethsemane", url: "/images/israel2-web.jpg" },
  { type: "image", title: "The group", url: "/images/visit-israel1-web.jpg" },
];
