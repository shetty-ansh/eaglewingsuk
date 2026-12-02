import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { loadSheetKeyValues, loadSheetRows, withDefaults } from "@/lib/sheets";
import { DUMMY_EVENTS, DUMMY_EVENT_GALLERY, showDummy } from "@/lib/dummy";

export const metadata: Metadata = {
  title: "Events | Eagle’s Wings Ministries UK",
  description:
    "Upcoming events, retreats, and gatherings from Eagle’s Wings Ministries UK — equipping and encouraging church leaders.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT — loaded from the Google Sheet:
//   "events_page"   key | value   page header, empty-state and CTA text
//   "events"        list          one row per upcoming event (shown top to bottom)
//   "event_gallery" list          photos of previous events (image_url, caption)
// The defaults below are used if a tab can't be read or a cell is left blank.
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULTS = {
  title: "Events",
  title_accent: "& Gatherings",
  subtitle:
    "Retreats, conferences, and moments of renewal for the leaders who carry the church.",
  upcoming_heading: "Upcoming",
  empty_message: "No upcoming events have been announced yet. Please check back soon.",
  gallery_heading: "Previous Gatherings",
  gallery_subtitle: "A glimpse of the people and places we have gathered.",
  cta_heading: "Can’t find what you’re looking for?",
  cta_body:
    "Reach out to us directly — we’d love to hear from you and help you find the right gathering, retreat, or connection.",
};

// Only http(s) links are rendered as buttons, so a mistyped sheet cell can't create an unsafe link.
function safeUrl(url: string | undefined): string | null {
  if (!url) return null;
  return /^https?:\/\//i.test(url.trim()) ? url.trim() : null;
}

export default async function EventsPage() {
  const [pageText, eventRows, galleryRows] = await Promise.all([
    loadSheetKeyValues("events_page"),
    loadSheetRows("events"),
    loadSheetRows("event_gallery"),
  ]);

  const content = withDefaults(DEFAULTS, pageText);

  const realEvents = (eventRows ?? []).filter((e) => e.title);
  const realGallery = (galleryRows ?? []).filter((g) => g.image_url);
  // Sample content for previewing the design (development only; see lib/dummy.ts)
  const events = realEvents.length > 0 || !showDummy() ? realEvents : DUMMY_EVENTS;
  const gallery = realGallery.length > 0 || !showDummy() ? realGallery : DUMMY_EVENT_GALLERY;

  return (
    <>
      <main className="ev-page">

        {/* ── Topbar ────────────────────────────────────────────── */}
        <div className="ev-topbar">
          <Link href="/" className="ev-topbar__back">
            <span aria-hidden="true">&larr;</span> Home
          </Link>
          <span className="ev-topbar__breadcrumb">
            Eagle&apos;s Wings Ministries UK
          </span>
        </div>

        {/* ── Page Header ───────────────────────────────────────── */}
        <div className="ev-header">
          <h1 className="ev-header__title">
            {content.title}{" "}
            <span className="ev-header__title-em">{content.title_accent}</span>
          </h1>
          <p className="ev-header__subtitle">{content.subtitle}</p>
        </div>

        {/* ── Upcoming events: compact timeline ─────────────────── */}
        <section className="ev-upcoming" aria-labelledby="ev-upcoming-heading">
          <h2 id="ev-upcoming-heading" className="ev-section__heading">
            {content.upcoming_heading}
          </h2>

          {events.length === 0 ? (
            <p className="ev-empty">{content.empty_message}</p>
          ) : (
            <ol className="ev-tl">
              {events.map((e, i) => {
                const href = safeUrl(e.button_url);
                return (
                  <li key={`${e.title}-${i}`} className="ev-tl__item">
                    <div className="ev-tl__date">
                      {e.date}
                      {e.time && <span className="ev-tl__time">{e.time}</span>}
                    </div>
                    <span className="ev-tl__dot" aria-hidden="true" />
                    <article className="ev-tl__card">
                      {e.image_url && (
                        <div className="ev-tl__media">
                          <img src={e.image_url} alt={e.title} className="ev-tl__img" loading="lazy" />
                        </div>
                      )}
                      <div className="ev-tl__body">
                        <h3 className="ev-tl__title">{e.title}</h3>
                        {e.location && <p className="ev-tl__loc">{e.location}</p>}
                        {e.description && <p className="ev-tl__desc">{e.description}</p>}
                        {href && (
                          <a href={href} className="ev-tl__btn">
                            {e.button_label || "View"}
                          </a>
                        )}
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>
          )}
        </section>

        {/* ── Gallery of previous events ────────────────────────── */}
        {gallery.length > 0 && (
          <section className="ev-gallery" aria-labelledby="ev-gallery-heading">
            <h2 id="ev-gallery-heading" className="ev-section__heading">
              {content.gallery_heading}
            </h2>
            <p className="ev-section__subtitle">{content.gallery_subtitle}</p>
            <div className="ev-gallery__grid">
              {gallery.map((g, i) => (
                <figure key={`${g.image_url}-${i}`} className="ev-gallery__item">
                  <img
                    src={g.image_url}
                    alt={g.caption || "Photo from a previous Eagle’s Wings gathering"}
                    className="ev-gallery__img"
                    loading="lazy"
                  />
                  {g.caption && <figcaption className="ev-gallery__caption">{g.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* ── CTA Band ──────────────────────────────────────────── */}
        <div className="ev-cta">
          <div className="ev-cta__inner">
            <h2 className="ev-cta__heading">{content.cta_heading}</h2>
            <p className="ev-cta__body">{content.cta_body}</p>
            <div className="ev-cta__actions">
              <Link href="/#reach-out" className="ev-cta__btn ev-cta__btn--primary">
                Reach Out
              </Link>
              <Link href="/what-we-do" className="ev-cta__btn ev-cta__btn--ghost">
                What We Do
              </Link>
            </div>
          </div>
        </div>

      </main>

      <Footer />

      <style>{`
        /* ═══════════════════════════════════════════════════════════
           PALETTE
           White: #FFFFFF  |  Blue: #0038A8  (used sparingly)
        ═══════════════════════════════════════════════════════════ */

        /* ═══════════════════════════════════════════════════════════
           PAGE SHELL
        ═══════════════════════════════════════════════════════════ */
        .ev-page {
          background: #ffffff;
          min-height: 100vh;
          padding-top: 72px;
        }

        /* ═══════════════════════════════════════════════════════════
           TOPBAR — matches /what-we-do topbar
        ═══════════════════════════════════════════════════════════ */
        .ev-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
          max-width: 1400px;
          margin: 0 auto;
          padding: 1.25rem 2rem;
          border-bottom: 1px solid rgba(0, 56, 168, 0.12);
        }
        .ev-topbar__back {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #888888;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          transition: color 0.2s;
        }
        .ev-topbar__back:hover { color: #0038A8; }

        .ev-topbar__breadcrumb {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 400;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #bbbbbb;
        }

        /* ═══════════════════════════════════════════════════════════
           HEADER
        ═══════════════════════════════════════════════════════════ */
        .ev-header {
          max-width: 1280px;
          margin: 0 auto;
          padding: 4rem 2rem 3rem;
          text-align: center;
        }

        .ev-header__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(2.8rem, 7vw, 5.5rem);
          font-weight: 900;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #0a0a0a;
          line-height: 1.1;
          margin: 0 0 1rem;
        }

        .ev-header__title-em {
          color: #0038A8;
          font-weight: 900;
          font-style: normal;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-family: var(--font-primary), serif;
        }

        .ev-header__subtitle {
          font-family: var(--font-manrope), sans-serif;
          font-size: clamp(0.88rem, 1.4vw, 1.05rem);
          font-weight: 300;
          line-height: 1.8;
          letter-spacing: 0.03em;
          color: #666666;
          max-width: 600px;
          margin: 0 auto;
        }

        /* ═══════════════════════════════════════════════════════════
           SECTION HEADINGS
        ═══════════════════════════════════════════════════════════ */
        .ev-section__heading {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.5rem, 3vw, 2.1rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          text-align: center;
          margin: 0 0 0.75rem;
        }
        .ev-section__subtitle {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.95rem;
          font-weight: 300;
          color: #666666;
          text-align: center;
          margin: 0 0 2.5rem;
        }

        /* ═══════════════════════════════════════════════════════════
           UPCOMING — vertical stack of rectangular cards
        ═══════════════════════════════════════════════════════════ */
        .ev-upcoming {
          max-width: 960px;
          margin: 0 auto;
          padding: 1rem 2rem 4rem;
        }
        .ev-empty {
          font-family: var(--font-manrope), sans-serif;
          font-size: 1rem;
          font-weight: 300;
          color: #666666;
          text-align: center;
          margin: 2rem 0 0;
        }


        /* ═══════════════════════════════════════════════════════════
           TIMELINE — compact cards along a vertical line
        ═══════════════════════════════════════════════════════════ */
        .ev-tl {
          position: relative;
          list-style: none;
          margin: 2.5rem 0 0;
          padding: 0;
        }
        .ev-tl::before {
          content: "";
          position: absolute;
          top: 1.2rem;
          bottom: 1.2rem;
          left: 134px;
          width: 2px;
          background: rgba(0, 56, 168, 0.18);
        }
        .ev-tl__item {
          display: grid;
          grid-template-columns: 120px 28px 1fr;
          align-items: start;
          margin-bottom: 1.25rem;
        }
        .ev-tl__date {
          padding-top: 0.85rem;
          text-align: right;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          line-height: 1.5;
          color: #0038A8;
        }
        .ev-tl__time {
          display: block;
          font-weight: 500;
          letter-spacing: 0.06em;
          color: #888888;
        }
        .ev-tl__dot {
          position: relative;
          align-self: stretch;
        }
        .ev-tl__dot::after {
          content: "";
          position: absolute;
          top: 1rem;
          left: 50%;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #ffffff;
          border: 3px solid #0038A8;
          transform: translateX(-50%);
        }
        .ev-tl__card {
          display: flex;
          border: 1px solid rgba(0, 56, 168, 0.16);
          border-radius: 2px;
          background: #ffffff;
          overflow: hidden;
        }
        .ev-tl__media {
          flex: 0 0 150px;
          background: #e8ecf5;
        }
        .ev-tl__img {
          display: block;
          width: 100%;
          height: 100%;
          min-height: 120px;
          object-fit: cover;
        }
        .ev-tl__body {
          flex: 1;
          min-width: 0;
          padding: 0.9rem 1.15rem 1rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.3rem;
        }
        .ev-tl__title {
          font-family: var(--font-primary), sans-serif;
          font-size: 1rem;
          font-weight: 900;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          line-height: 1.25;
          color: #0a0a0a;
          margin: 0;
        }
        .ev-tl__loc {
          font-size: 0.75rem;
          color: #888888;
          margin: 0;
        }
        .ev-tl__desc {
          font-size: 0.85rem;
          font-weight: 300;
          line-height: 1.6;
          color: #555555;
          margin: 0.1rem 0 0.5rem;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .ev-tl__btn {
          margin-top: auto;
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          text-decoration: none;
          color: #ffffff;
          background: #0038A8;
          border: 1.5px solid #0038A8;
          border-radius: 2px;
          padding: 0.5rem 1.2rem;
          transition: background 0.25s, color 0.25s;
        }
        .ev-tl__btn:hover { background: #ffffff; color: #0038A8; }

        @media (max-width: 640px) {
          .ev-tl::before { left: 6px; }
          .ev-tl__item {
            grid-template-columns: 1fr;
            padding-left: 28px;
            position: relative;
          }
          .ev-tl__date { text-align: left; padding: 0 0 0.35rem; }
          .ev-tl__time { display: inline; margin-left: 0.6rem; }
          .ev-tl__dot { position: absolute; left: 0; top: 0; width: 14px; }
          .ev-tl__dot::after { top: 0.15rem; }
          .ev-tl__media { flex-basis: 96px; }
          .ev-tl__body { padding: 0.75rem 0.9rem 0.85rem; }
        }

        /* ═══════════════════════════════════════════════════════════
           GALLERY — previous events, shows scale
        ═══════════════════════════════════════════════════════════ */
        .ev-gallery {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1rem 2rem 5rem;
        }
        .ev-gallery__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }
        .ev-gallery__item {
          margin: 0;
        }
        .ev-gallery__img {
          display: block;
          width: 100%;
          aspect-ratio: 4 / 3;
          object-fit: cover;
          border-radius: 2px;
          background: #e8ecf5;
        }
        .ev-gallery__caption {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.78rem;
          font-weight: 400;
          color: #888888;
          margin-top: 0.5rem;
        }

        /* ═══════════════════════════════════════════════════════════
           CTA BAND — echoes the About page Block 4
        ═══════════════════════════════════════════════════════════ */
        .ev-cta {
          background: #0038A8;
          padding: 5rem 2rem 6rem;
        }

        .ev-cta__inner {
          max-width: 760px;
          margin: 0 auto;
          text-align: center;
        }

        .ev-cta__heading {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.6rem, 3.5vw, 2.6rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #ffffff;
          line-height: 1.2;
          margin: 0 0 1.5rem;
        }

        .ev-cta__body {
          font-family: var(--font-manrope), sans-serif;
          font-size: clamp(0.92rem, 1.3vw, 1.05rem);
          font-weight: 300;
          line-height: 2;
          letter-spacing: 0.03em;
          color: rgba(255, 255, 255, 0.78);
          margin: 0 0 2.5rem;
        }

        .ev-cta__actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .ev-cta__btn {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          text-decoration: none;
          padding: 0.9rem 2.25rem;
          border-radius: 2px;
          transition: all 0.25s;
        }

        .ev-cta__btn--primary {
          background: #ffffff;
          color: #0038A8;
          border: 1.5px solid #ffffff;
        }
        .ev-cta__btn--primary:hover {
          background: rgba(255,255,255,0.88);
        }

        .ev-cta__btn--ghost {
          background: transparent;
          color: #ffffff;
          border: 1.5px solid rgba(255, 255, 255, 0.45);
        }
        .ev-cta__btn--ghost:hover {
          border-color: #ffffff;
          background: rgba(255,255,255,0.1);
        }

        /* ═══════════════════════════════════════════════════════════
           TABLET
        ═══════════════════════════════════════════════════════════ */
        @media (max-width: 900px) {
          .ev-gallery__grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* ═══════════════════════════════════════════════════════════
           MOBILE — cards stack image above text
        ═══════════════════════════════════════════════════════════ */
        @media (max-width: 580px) {
          .ev-topbar {
            padding: 1rem 1.25rem;
          }
          .ev-header {
            padding: 2.5rem 1.25rem 2rem;
          }
          .ev-upcoming,
          .ev-gallery {
            padding-left: 1.25rem;
            padding-right: 1.25rem;
          }
          .ev-gallery__grid {
            grid-template-columns: 1fr;
          }
          .ev-cta {
            padding: 3.5rem 1.25rem 4rem;
          }
        }
      `}</style>
    </>
  );
}
