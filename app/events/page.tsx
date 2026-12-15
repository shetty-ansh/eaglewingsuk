import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { SubtleDitherBg } from "@/components/ui/subtle-dither-bg";
import { loadSheetKeyValues, normaliseImageUrl, withDefaults } from "@/lib/sheets";

export const metadata: Metadata = {
  title: "Events | Eagle’s Wings UK",
  description:
    "Upcoming events, retreats, and gatherings from Eagle’s Wings UK — equipping and encouraging church leaders.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT — loaded from the "events" tab of the Google Sheet (key | value):
//   page text + numbered events (event1_title, event1_date, …)
//             + numbered past-gathering photos (gallery1_image_url, gallery1_caption, …)
// The defaults below are used if a tab can't be read or a cell is left blank.
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULTS = {
  title: "Events",
  title_accent: "& Gatherings",
  subtitle: "Join us in the UK to listen, learn and pray together.",
  subtitle_highlight: "to listen, learn and pray together",
  upcoming_heading: "Coming Up",
  empty_message: "There are no confirmed upcoming events.",
  gallery_heading: "Previous Gatherings",
  gallery_subtitle: "A glimpse of the people and places we have gathered.",
  gallery_empty_message: "Photos from previous gatherings will appear here soon.",
  cta_heading: "Can’t find what you’re looking for?",
  cta_body:
    "Reach out to us directly — we’d love to hear from you and help you find the right gathering, retreat, or connection.",
  cta_primary_label: "Reach Out",
  cta_primary_href: "/#reach-out",
  cta_ghost_label: "What We Do",
  cta_ghost_href: "/what-we-do",
};

// Only http(s) links are rendered as buttons, so a mistyped sheet cell can't create an unsafe link.
function safeUrl(url: string | undefined): string | null {
  if (!url) return null;
  return /^https?:\/\//i.test(url.trim()) ? url.trim() : null;
}

export default async function EventsPage() {
  const pageText = await loadSheetKeyValues("events");

  const content = withDefaults(DEFAULTS, pageText);

  // Extract numbered events (event1_*, event2_*, ...) in numerical order
  const eventNums = Array.from(
    new Set(
      Object.keys(pageText)
        .map((k) => k.match(/^event(\d+)_title$/)?.[1])
        .filter((n): n is string => Boolean(n)),
    ),
  ).sort((a, b) => Number(a) - Number(b));

  const realEvents = eventNums
    .map((n) => ({
      title: (pageText[`event${n}_title`] ?? "").trim(),
      date: (pageText[`event${n}_date`] ?? "").trim(),
      time: (pageText[`event${n}_time`] ?? "").trim(),
      location: (pageText[`event${n}_location`] ?? "").trim(),
      description: (pageText[`event${n}_description`] ?? "").trim(),
      image_url: (pageText[`event${n}_image_url`] ?? "").trim(),
      button_label: (pageText[`event${n}_button_label`] ?? "").trim(),
      button_url: (pageText[`event${n}_button_url`] ?? "").trim(),
    }))
    .filter((e) => e.title !== "");

  // Extract numbered past-gathering photos (gallery1_*, gallery2_*, ...) in numerical order
  const galleryNums = Array.from(
    new Set(
      Object.keys(pageText)
        .map((k) => k.match(/^gallery(\d+)_image_url$/)?.[1])
        .filter((n): n is string => Boolean(n)),
    ),
  ).sort((a, b) => Number(a) - Number(b));

  const events = realEvents;
  const gallery = galleryNums
    .map((n) => ({
      image_url: (pageText[`gallery${n}_image_url`] ?? "").trim(),
      caption: (pageText[`gallery${n}_caption`] ?? "").trim(),
    }))
    .filter((g) => g.image_url !== "");

  return (
    <>
      <SubtleDitherBg />
      <main className="ev-page">

        {/* ── Page Header ───────────────────────────────────────── */}
        <div className="ev-header">
          <h1 className="ev-header__title">
            {content.title}{" "}
            <span className="ev-header__title-em">{content.title_accent}</span>
          </h1>
          <p className="ev-header__subtitle">
            {content.subtitle_highlight && content.subtitle.includes(content.subtitle_highlight) ? (
              <>
                {content.subtitle.split(content.subtitle_highlight)[0]}
                <mark className="ev-mark">{content.subtitle_highlight}</mark>
                {content.subtitle.split(content.subtitle_highlight).slice(1).join(content.subtitle_highlight)}
              </>
            ) : (
              <mark className="ev-mark">{content.subtitle}</mark>
            )}
          </p>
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
                          <img
                            src={normaliseImageUrl(e.image_url)}
                            alt={e.title}
                            className="ev-tl__img"
                            loading="lazy"
                            referrerPolicy="no-referrer"
                          />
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
        <section className="ev-gallery" aria-labelledby="ev-gallery-heading">
          <h2 id="ev-gallery-heading" className="ev-section__heading">
            {content.gallery_heading}
          </h2>
          <p className="ev-section__subtitle">{content.gallery_subtitle}</p>
          {gallery.length === 0 ? (
            <p className="ev-empty">{content.gallery_empty_message}</p>
          ) : (
            <div className="ev-gallery__grid">
              {gallery.map((g, i) => (
                <figure key={`${g.image_url}-${i}`} className="ev-gallery__item">
                  <img
                    src={normaliseImageUrl(g.image_url)}
                    alt={g.caption || "Photo from a previous Eagle’s Wings gathering"}
                    className="ev-gallery__img"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  {g.caption && (
                    <figcaption className="ev-gallery__caption">
                      <mark className="ev-mark">{g.caption}</mark>
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
        </section>

        {/* ── CTA Band ──────────────────────────────────────────── */}
        <div className="ev-cta">
          <div className="ev-cta__inner">
            <h2 className="ev-cta__heading">{content.cta_heading}</h2>
            <p className="ev-cta__body">{content.cta_body}</p>
            <div className="ev-cta__actions">
              <Link href={content.cta_primary_href} className="ev-cta__btn ev-cta__btn--primary">
                {content.cta_primary_label}
              </Link>
              <Link href={content.cta_ghost_href} className="ev-cta__btn ev-cta__btn--ghost">
                {content.cta_ghost_label}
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
          position: relative;
          z-index: 1;
          background: transparent;
          min-height: 100vh;
          padding-top: 72px;
        }

        /* ═══════════════════════════════════════════════════════════
           HEADER
        ═══════════════════════════════════════════════════════════ */
        .ev-header {
          max-width: 1280px;
          margin: 0 auto;
          padding: 3rem 2rem 1.5rem;
          text-align: center;
        }

        .ev-header__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.35rem, 6vw, 4.1rem);
          font-weight: 900;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #0a0a0a;
          line-height: 1.1;
          white-space: nowrap;
          margin: 0 0 1rem;
        }

        .ev-header__title-em {
          color: #0038A8;
          font-weight: 900;
          font-style: normal;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          font-family: var(--font-primary), serif;
        }

        .ev-header__subtitle {
          font-family: var(--font-manrope), sans-serif;
          font-size: clamp(0.95rem, 1.4vw, 1.1rem);
          font-weight: 400;
          color: #555555;
          max-width: 46ch;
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
          max-width: 1060px;
          margin: 0 auto;
          padding: 0.5rem 2rem 3.5rem;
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
          margin: 1.5rem 0 0;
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
          margin-bottom: 1.5rem;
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
          border-radius: 8px;
          background: #ffffff;
          overflow: hidden;
        }
        .ev-tl__media {
          flex: 0 0 230px;
          background: #e8ecf5;
        }
        .ev-tl__img {
          display: block;
          width: 100%;
          height: 100%;
          min-height: 200px;
          object-fit: cover;
        }
        .ev-tl__body {
          flex: 1;
          min-width: 0;
          padding: 1.5rem 1.75rem 1.6rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.45rem;
        }
        .ev-tl__title {
          font-family: var(--font-primary), sans-serif;
          font-size: 1.15rem;
          font-weight: 900;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          line-height: 1.25;
          color: #0a0a0a;
          margin: 0;
        }
        .ev-tl__loc {
          font-size: 0.78rem;
          color: #888888;
          margin: 0;
        }
        .ev-tl__desc {
          font-size: 0.9rem;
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
            padding-left: 22px;
            position: relative;
          }
          .ev-tl__date { text-align: left; padding: 0 0 0.45rem; }
          .ev-tl__time { display: inline; margin-left: 0.6rem; }
          .ev-tl__dot { position: absolute; left: 0; top: 0; width: 14px; }
          .ev-tl__dot::after { top: 0.15rem; }
          .ev-tl__card {
            flex-direction: column;
          }
          .ev-tl__media {
            flex: none;
            width: 100%;
            height: 185px;
          }
          .ev-tl__img {
            min-height: 0;
            height: 100%;
          }
          .ev-tl__body { padding: 1.15rem 1.2rem 1.25rem; }
          .ev-tl__title { font-size: 1.05rem; }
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
          border-radius: 10px;
          background: #e8ecf5;
        }
        .ev-gallery__caption {
          font-family: var(--font-manrope), sans-serif;
          font-size: clamp(0.95rem, 1.25vw, 1.05rem);
          font-weight: 400;
          color: #555555;
          margin-top: 0.65rem;
        }
        .ev-mark {
          color: inherit;
          font-weight: 600;
          background: linear-gradient(transparent 58%, rgba(233, 196, 106, 0.6) 58%);
          padding: 0 0.1em;
          -webkit-box-decoration-break: clone;
          box-decoration-break: clone;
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
          .ev-header {
            padding: 2rem 1rem 1.25rem;
          }
          .ev-header__title,
          .ev-header__title-em {
            letter-spacing: 0.02em;
          }
          .ev-upcoming,
          .ev-gallery {
            display: block;
            padding-left: 1.25rem;
            padding-right: 1.25rem;
          }
          .ev-gallery__grid {
            display: grid;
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
