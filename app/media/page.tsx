import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import MediaGallery from "@/components/MediaGallery";
import { loadSheetKeyValues, normaliseImageUrl, withDefaults } from "@/lib/sheets";
import { toMediaItems } from "@/lib/media";
import { DUMMY_MEDIA, showDummy } from "@/lib/dummy";

export const metadata: Metadata = {
  title: "Media | Eagle's Wings UK",
  description:
    "Documentaries, podcasts, videos and photos from Eagle's Wings UK.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT — loaded from the "media" tab of the Google Sheet (key | value).
//   Page intro & types:    title, subtitle, subtitle_highlight, type1_*, type2_*, type3_*
//   Gallery headings/text: videos_heading, videos_empty, photos_heading, photos_empty, empty_message
//   Gallery items:         media1_type (video|image), media1_title, media1_url,
//                          media1_thumbnail_url, media2_..., ...
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULTS = {
  title: "Media",
  subtitle: "Telling the story of what God is doing among church leaders and in the land of the Bible.",
  subtitle_highlight: "in the land of the Bible",
  type1_title: "Documentaries",
  type1_text: "Feature films following the people and places of our journeys.",
  type1_tag: "Coming soon",
  type1_image: "/images/israel5-web.jpg",
  type1_link: "",
  type2_title: "Podcasts",
  type2_text: "Conversations on faith, leadership, and the land of the Bible.",
  type2_tag: "",
  type2_image: "/images/israel6-web.jpg",
  type2_link: "",
  type3_title: "Videos & Photos",
  type3_text: "Moments from our gatherings, teaching, and trips.",
  type3_tag: "",
  type3_image: "/images/israel3-web.jpg",
  type3_link: "#gallery",
  videos_heading: "Videos",
  videos_empty: "Films and stories from Eagles\u2019 Wings UK are coming soon.",
  photos_heading: "Photos",
  photos_empty: "",
  empty_message: "Films and stories from Eagles\u2019 Wings UK are coming soon.",
};

type Content = typeof DEFAULTS;

// Links from the sheet must be https (or the on-page #gallery anchor)
const safeLink = (url: string) => (/^https?:[/][/]/i.test(url) || url === "#gallery" ? url : "");

export default async function MediaPage() {
  const pageText = await loadSheetKeyValues("media");
  const content = withDefaults(DEFAULTS, pageText);

  // Extract numbered media items (media1_*, media2_*, ...) in numerical order
  const mediaNums = Array.from(
    new Set(
      Object.keys(pageText)
        .map((k) => k.match(/^media(\d+)_url$/)?.[1])
        .filter((n): n is string => Boolean(n)),
    ),
  ).sort((a, b) => Number(a) - Number(b));

  const mediaRows = mediaNums
    .map((n) => {
      const type = (pageText[`media${n}_type`] ?? "image").trim();
      const rawUrl = (pageText[`media${n}_url`] ?? "").trim();
      const rawThumb = (pageText[`media${n}_thumbnail_url`] ?? "").trim();
      return {
        type,
        title: (pageText[`media${n}_title`] ?? "").trim(),
        url: type.toLowerCase() === "image" ? normaliseImageUrl(rawUrl) : rawUrl,
        thumbnail_url: rawThumb ? normaliseImageUrl(rawThumb) : "",
      };
    })
    .filter((m) => m.url !== "");

  let { videos, images } = toMediaItems(mediaRows);
  // Sample content for previewing the design (development only; see lib/dummy.ts)
  if (videos.length === 0 && images.length === 0 && showDummy()) {
    ({ videos, images } = toMediaItems(DUMMY_MEDIA));
  }
  const isEmpty =
    videos.length === 0 &&
    images.length === 0 &&
    !content.videos_empty &&
    !content.photos_empty;

  const hasSheetKey = (key: string) => Object.prototype.hasOwnProperty.call(pageText, key);

  const types = [1, 2, 3].map((n) => {
    const tagKey = `type${n}_tag` as keyof Content;
    const linkKey = `type${n}_link` as keyof Content;
    return {
      title: content[`type${n}_title` as keyof Content],
      text: content[`type${n}_text` as keyof Content],
      // Allow clearing a tag (e.g. removing "Coming soon") by leaving the sheet cell blank
      tag: hasSheetKey(tagKey) ? pageText[tagKey].trim() : content[tagKey],
      image: normaliseImageUrl(content[`type${n}_image` as keyof Content]),
      link: safeLink(hasSheetKey(linkKey) ? pageText[linkKey].trim() : content[linkKey]),
    };
  });

  const highlight = content.subtitle_highlight.trim();

  return (
    <>
      <main className="md-page">

        {/* ── Header ─────────────────────────────────────────── */}
        <section className="md-hero">
          <h1 className="md-hero__title">{content.title}</h1>
          <p className="md-hero__subtitle">
            {highlight && content.subtitle.includes(highlight) ? (
              <>
                {content.subtitle.split(highlight)[0]}
                <mark className="md-mark">{highlight}</mark>
                {content.subtitle.split(highlight).slice(1).join(highlight)}
              </>
            ) : (
              content.subtitle
            )}
          </p>
        </section>

        {/* ── What we produce ─────────────────────────────────── */}
        <section className="md-types" aria-label="What we produce">
          {types.map((t) => {
            const inner = (
              <>
                <img src={t.image} alt="" className="md-type__img" loading="lazy" referrerPolicy="no-referrer" />
                <span className="md-type__shade" aria-hidden="true" />
                {t.tag && <span className="md-type__tag">{t.tag}</span>}
                <span className="md-type__text">
                  <span className="md-type__title">{t.title}</span>
                  <span className="md-type__line">{t.text}</span>
                </span>
              </>
            );
            return t.link ? (
              <a key={t.title} href={t.link} className="md-type md-type--link">{inner}</a>
            ) : (
              <div key={t.title} className="md-type">{inner}</div>
            );
          })}
        </section>

        {/* ── Gallery ─────────────────────────────────────────── */}
        <div id="gallery" className="md-gallery">
          {isEmpty ? (
            <p className="md-empty">{content.empty_message}</p>
          ) : (
            <MediaGallery
              videos={videos}
              images={images}
              videosHeading={content.videos_heading}
              videosEmpty={hasSheetKey("videos_empty") ? pageText.videos_empty.trim() : content.videos_empty}
              photosHeading={content.photos_heading}
              photosEmpty={hasSheetKey("photos_empty") ? pageText.photos_empty.trim() : content.photos_empty}
            />
          )}
        </div>

      </main>

      <Footer />

      <style>{`
        .md-page {
          background: #ffffff;
          color: #0a0a0a;
          min-height: 100vh;
          padding-top: 72px;
          font-family: var(--font-manrope), sans-serif;
        }

        /* ── Header ─ */
        .md-hero {
          max-width: 900px;
          margin: 0 auto;
          padding: 3rem 2rem 1rem;
          text-align: center;
        }
        .md-hero__title {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(2.8rem, 7vw, 5.5rem);
          font-weight: 900;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          line-height: 1.05;
          color: #0a0a0a;
          margin: 0 0 1rem;
        }
        .md-hero__subtitle {
          font-size: clamp(0.95rem, 1.4vw, 1.1rem);
          font-weight: 400;
          color: #555555;
          max-width: 46ch;
          margin: 0 auto;
        }
        .md-mark {
          color: inherit;
          font-weight: 600;
          background: linear-gradient(transparent 58%, rgba(233, 196, 106, 0.6) 58%);
          padding: 0 0.1em;
          -webkit-box-decoration-break: clone;
          box-decoration-break: clone;
        }

        /* ── What we produce ─ */
        .md-types {
          max-width: 1280px;
          margin: 0 auto;
          padding: 1.25rem 2rem 4.5rem;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }
        .md-type {
          position: relative;
          display: block;
          aspect-ratio: 4 / 5;
          max-height: 520px;
          overflow: hidden;
          border-radius: 8px;
          background: #0b1424;
          text-decoration: none;
        }
        .md-type__img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s ease;
        }
        .md-type--link:hover .md-type__img { transform: scale(1.05); }
        .md-type__shade {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(8, 14, 30, 0.85) 0%, rgba(8, 14, 30, 0.2) 50%, rgba(8, 14, 30, 0) 70%);
        }
        .md-type__tag {
          position: absolute;
          top: 1rem;
          left: 1rem;
          font-size: 0.66rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #0038A8;
          background: rgba(255, 255, 255, 0.92);
          border-radius: 100px;
          padding: 0.35rem 0.8rem;
        }
        .md-type__text {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 1.5rem 1.4rem;
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }
        .md-type__title {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(1.35rem, 2.2vw, 1.9rem);
          font-weight: 900;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #ffffff;
          line-height: 1.05;
        }
        .md-type__line {
          font-size: 0.88rem;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.85);
        }

        .md-gallery { scroll-margin-top: 90px; }
        .md-empty {
          text-align: center;
          color: #666666;
          padding: 1rem 2rem 6rem;
        }

        @media (max-width: 860px) {
          .md-hero { padding: 2rem 1.25rem 0.75rem; }
          .md-types { grid-template-columns: 1fr; padding: 1rem 1.25rem 3rem; gap: 8px; }
          .md-type { aspect-ratio: 16 / 10; }
        }
      `}</style>
    </>
  );
}
