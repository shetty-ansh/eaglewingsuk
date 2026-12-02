import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import MediaGallery from "@/components/MediaGallery";
import { loadSheetKeyValues, loadSheetRows, withDefaults } from "@/lib/sheets";
import { toMediaItems } from "@/lib/media";
import { DUMMY_MEDIA, showDummy } from "@/lib/dummy";

export const metadata: Metadata = {
  title: "Media | Eagle's Wings Ministries UK",
  description:
    "Documentaries, podcasts, videos and photos from Eagle's Wings Ministries UK.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT
//   "media_page" tab (key | value)  page intro and the three kinds of media
//   "media" tab (list)              the videos and photos themselves
//                                   (columns: type | title | url | thumbnail_url; see lib/media.ts)
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULTS = {
  hero_image: "/images/visit-israel1-web.jpg",
  title: "Media",
  subtitle: "Telling the story of what God is doing among church leaders and in the land of the Bible.",
  type1_title: "Documentaries",
  type1_text: "Feature films following the people and places of our journeys.",
  type1_tag: "Coming soon",
  type1_image: "/images/israel1-web.jpg",
  type1_link: "",
  type2_title: "Podcasts",
  type2_text: "Conversations on faith, leadership, and the land of the Bible.",
  type2_tag: "",
  type2_image: "/images/visit-youth2-web.jpg",
  type2_link: "",
  type3_title: "Videos & Photos",
  type3_text: "Moments from our gatherings, teaching, and trips.",
  type3_tag: "",
  type3_image: "/images/visit-leaders2-web.jpg",
  type3_link: "#gallery",
};

type Content = typeof DEFAULTS;

// Links from the sheet must be https (or the on-page #gallery anchor)
const safeLink = (url: string) => (/^https?:[/][/]/i.test(url) || url === "#gallery" ? url : "");

export default async function MediaPage() {
  const [pageText, mediaRows] = await Promise.all([
    loadSheetKeyValues("media_page"),
    loadSheetRows("media"),
  ]);
  const content = withDefaults(DEFAULTS, pageText);

  let { videos, images } = toMediaItems(mediaRows);
  // Sample content for previewing the design (development only; see lib/dummy.ts)
  if (videos.length === 0 && images.length === 0 && showDummy()) {
    ({ videos, images } = toMediaItems(DUMMY_MEDIA));
  }
  const isEmpty = videos.length === 0 && images.length === 0;

  const types = [1, 2, 3].map((n) => ({
    title: content[`type${n}_title` as keyof Content],
    text: content[`type${n}_text` as keyof Content],
    tag: content[`type${n}_tag` as keyof Content],
    image: content[`type${n}_image` as keyof Content],
    link: safeLink(content[`type${n}_link` as keyof Content]),
  }));

  return (
    <>
      <main className="md-page">

        <div className="md-topbar">
          <Link href="/" className="md-topbar__back">
            <span aria-hidden="true">&larr;</span> Home
          </Link>
          <span className="md-topbar__breadcrumb">Eagle&apos;s Wings Ministries UK</span>
        </div>

        {/* ── Hero with an organisation photo ────────────────── */}
        <section className="md-hero">
          <img src={content.hero_image} alt="" className="md-hero__img" />
          <div className="md-hero__shade" aria-hidden="true" />
          <div className="md-hero__text">
            <h1 className="md-hero__title">{content.title}</h1>
            <p className="md-hero__subtitle">{content.subtitle}</p>
          </div>
        </section>

        {/* ── What we produce ─────────────────────────────────── */}
        <section className="md-types" aria-label="What we produce">
          {types.map((t) => {
            const inner = (
              <>
                <img src={t.image} alt="" className="md-type__img" loading="lazy" />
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
            <p className="md-empty">Videos and photos are coming soon. Please check back.</p>
          ) : (
            <MediaGallery videos={videos} images={images} />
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
        .md-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1400px;
          margin: 0 auto;
          padding: 1.25rem 2rem;
        }
        .md-topbar__back {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #666666;
          text-decoration: none;
        }
        .md-topbar__back:hover { color: #0038A8; }
        .md-topbar__breadcrumb {
          font-size: 0.72rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #aaaaaa;
        }

        /* ── Hero ─ */
        .md-hero {
          position: relative;
          height: 60vh;
          min-height: 380px;
          max-height: 640px;
          overflow: hidden;
          background: #0b1424;
        }
        .md-hero__img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 40%;
        }
        .md-hero__shade {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(8, 14, 30, 0.82) 0%, rgba(8, 14, 30, 0.3) 50%, rgba(8, 14, 30, 0) 75%);
        }
        .md-hero__text {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 2rem 2.75rem;
        }
        .md-hero__title {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(3rem, 8vw, 6.5rem);
          font-weight: 900;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          line-height: 0.95;
          color: #ffffff;
          margin: 0 0 0.9rem;
        }
        .md-hero__subtitle {
          font-size: clamp(0.95rem, 1.4vw, 1.1rem);
          color: rgba(255, 255, 255, 0.88);
          max-width: 46ch;
          margin: 0;
        }

        /* ── What we produce ─ */
        .md-types {
          max-width: 1280px;
          margin: 0 auto;
          padding: 4rem 2rem 4.5rem;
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
          .md-topbar { padding: 1rem 1.25rem; }
          .md-hero__text { padding: 0 1.25rem 2rem; }
          .md-types { grid-template-columns: 1fr; padding: 2.5rem 1.25rem 3rem; gap: 8px; }
          .md-type { aspect-ratio: 16 / 10; }
        }
      `}</style>
    </>
  );
}
