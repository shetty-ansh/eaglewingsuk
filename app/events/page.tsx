import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Events | Eagle\u2019s Wings Ministries UK",
  description:
    "Upcoming events, retreats, and gatherings from Eagle\u2019s Wings Ministries UK — equipping and encouraging church leaders.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT — replace these with spreadsheet fetch later
// ─────────────────────────────────────────────────────────────────────────────

const PAGE_HEADER = {
  title: "Events",
  titleAccent: "&amp;\u00a0Gatherings",
  subtitle:
    "Retreats, conferences, and moments of renewal for the leaders who carry the church.",
};

const EMBED = {
  src: "https://luma.com/embed/calendar/cal-MyV8SGS5L4CmXU4/events?lt=light",
  title: "Eagle\u2019s Wings Ministries UK \u2014 Event Calendar",
};

// ─────────────────────────────────────────────────────────────────────────────

export default function EventsPage() {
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
            {PAGE_HEADER.title}{" "}
            <span className="ev-header__title-em">
              {/* render the ampersand entity safely */}
              &amp;&nbsp;Gatherings
            </span>
          </h1>
          <p className="ev-header__subtitle">{PAGE_HEADER.subtitle}</p>
        </div>

        {/* ── Luma Calendar Embed ────────────────────────────────── */}
        <section className="ev-calendar">
          <div className="ev-calendar__frame-wrap">
            <iframe
              src={EMBED.src}
              title={EMBED.title}
              className="ev-calendar__iframe"
              allowFullScreen
              aria-hidden="false"
              tabIndex={0}
            />
          </div>

        </section>

        {/* ── CTA Band ──────────────────────────────────────────── */}
        <div className="ev-cta">
          <div className="ev-cta__inner">
            <h2 className="ev-cta__heading">Can&apos;t find what you&apos;re looking for?</h2>
            <p className="ev-cta__body">
              Reach out to us directly &mdash; we&apos;d love to hear from you and help you
              find the right gathering, retreat, or connection.
            </p>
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
           CALENDAR EMBED
        ═══════════════════════════════════════════════════════════ */
        .ev-calendar {
          max-width: 960px;
          margin: 0 auto;
          padding: 0 2rem 3rem;
        }

        .ev-calendar__frame-wrap {
          position: relative;
          width: 100%;
          border: 1px solid rgba(0, 56, 168, 0.15);
          border-radius: 2px;
          overflow: hidden;
          background: #fafbfd;
        }

        .ev-calendar__iframe {
          display: block;
          width: 100%;
          height: 680px;
          border: none;
        }

        .ev-calendar__caption {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.7rem;
          font-weight: 400;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #bbbbbb;
          text-align: right;
          margin: 0.75rem 0 0;
        }

        .ev-calendar__luma-link {
          color: #0038A8;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.2s;
        }
        .ev-calendar__luma-link:hover {
          color: #002870;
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
          .ev-calendar__iframe {
            height: 580px;
          }
        }

        /* ═══════════════════════════════════════════════════════════
           MOBILE
        ═══════════════════════════════════════════════════════════ */
        @media (max-width: 580px) {
          .ev-topbar {
            padding: 1rem 1.25rem;
          }
          .ev-header {
            padding: 2.5rem 1.25rem 2rem;
          }
          .ev-calendar {
            padding: 0 1.25rem 2.5rem;
          }
          .ev-calendar__iframe {
            height: 500px;
          }
          .ev-cta {
            padding: 3.5rem 1.25rem 4rem;
          }
        }
      `}</style>
    </>
  );
}
