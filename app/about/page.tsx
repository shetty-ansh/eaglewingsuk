import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About | Eagle's Wings Ministries UK",
  description:
    "Eagle's Wings Ministries UK — encouraging and equipping church leaders with renewed strength, rooted in Isaiah 40:31.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT — replace these with spreadsheet fetch later
// ─────────────────────────────────────────────────────────────────────────────

const BLOCK1 = {
  number: "01",
  heading: "Our Foundation",
  body: "Eagle's Wings Ministries UK exists to encourage and equip church leaders to become strong, effective, Christ-like servant leaders. Inspired by Isaiah 40:31, we walk alongside ministers in every season — listening, praying, and pointing them back to the living God.",
};

const BLOCK2 = {
  number: "02",
  heading: "Our Story",
  body: "Founded by Mike and Angie following Mike's miraculous healing from chronic pain in 2003, Eagle's Wings grew from a personal encounter with God's restoring power. That sovereign touch ignited a calling to care for the servants of God who carry unseen, heavy weights in private.",
};

const BLOCK3 = {
  number: "03",
  heading: "Our Calling",
  body: "Through personal consultations and leadership team support, we offer encouragement, guidance, and spiritual renewal — helping leaders rediscover God's vision, grow in their walk with the Lord, and lead with renewed confidence in the power of the Gospel and the Holy Spirit.",
};

const BLOCK4 = {
  scripture: "\u201cThose who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.\u201d",
  reference: "Isaiah 40:31",
  body: "Every faithful leader who has carried the congregation, prayed through the night, wrestled with doubt, and kept going deserves someone standing in their corner. Eagle\u2019s Wings Ministries UK is that place of safety, prayer, and renewed vision. We are not a programme or a platform. We are a ministry of presence \u2014 walking beside you in confidence, without agenda, grounded entirely in the love and authority of Jesus Christ. Whether you need a listening ear, prayerful wisdom for your leadership council, or simply someone to believe in you when belief is hard \u2014 our door is open.",
};

// ─────────────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      <main className="about-page">

        {/* ── Page Title ───────────────────────────────────────────── */}
        <div className="about-page__header">
          {/* <Link href="/" className="about-page__back">
            <span aria-hidden="true">←</span> Home
          </Link> */}
          <h1 className="about-page__title">
            About <span className="about-page__title-em">Us</span>
          </h1>
          <p className="about-page__subtitle">
            Eagle&apos;s Wings Ministries UK &nbsp;·&nbsp; Est. 2003
          </p>
        </div>

        {/* ── Editorial Grid ───────────────────────────────────────── */}
        {/*
          Desktop layout (3 columns × 2 rows):
            Row 1: [Photo A] [Block 1] [Photo B]
            Row 2: [Block 2] [Photo C] [Block 3]

          Mobile: single column, blocks and photos stack naturally.
        */}
        <div className="about-grid">

          {/* ── ROW 1 ──────────────────────────────────────────────── */}

          {/* Photo A — top-left */}
          <div className="about-grid__photo about-grid__photo--a">
            <img
              src="/images/jesus-landscape.png"
              alt="Christ standing in golden light overlooking the Sea of Galilee"
              className="about-grid__img"
            />
          </div>

          {/* Block 1 — top-centre */}
          <div className="about-grid__block about-grid__block--1">
            <span className="about-grid__num">{BLOCK1.number}</span>
            <h2 className="about-grid__heading">{BLOCK1.heading}</h2>
            <p className="about-grid__body">{BLOCK1.body}</p>
          </div>

          {/* Photo B — top-right */}
          <div className="about-grid__photo about-grid__photo--b">
            <img
              src="/images/jesus-potrait.png"
              alt="Christ with open arms, welcoming"
              className="about-grid__img about-grid__img--portrait"
            />
          </div>

          {/* ── ROW 2 ──────────────────────────────────────────────── */}

          {/* Block 2 — bottom-left */}
          <div className="about-grid__block about-grid__block--2">
            <span className="about-grid__num">{BLOCK2.number}</span>
            <h2 className="about-grid__heading">{BLOCK2.heading}</h2>
            <p className="about-grid__body">{BLOCK2.body}</p>
          </div>

          {/* Photo C — bottom-centre */}
          <div className="about-grid__photo about-grid__photo--c">
            <img
              src="https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Tabernacle_of_OP_Edit_1.jpg/500px-Tabernacle_of_OP_Edit_1.jpg"
              alt="Ancient Tabernacle — the sacred dwelling of God"
              className="about-grid__img"
            />
          </div>

          {/* Block 3 — bottom-right */}
          <div className="about-grid__block about-grid__block--3">
            <span className="about-grid__num">{BLOCK3.number}</span>
            <h2 className="about-grid__heading">{BLOCK3.heading}</h2>
            <p className="about-grid__body">{BLOCK3.body}</p>
          </div>

        </div>{/* /about-grid */}

        {/* ── Block 4 — Large scripture + prose ───────────────────── */}
        <div className="about-block4">
          <div className="about-block4__inner">

            <div className="about-block4__scripture-wrap">
              <span className="about-block4__rule" aria-hidden="true" />
              <blockquote className="about-block4__scripture">
                {BLOCK4.scripture}
              </blockquote>
              <cite className="about-block4__ref">{BLOCK4.reference}</cite>
              <span className="about-block4__rule" aria-hidden="true" />
            </div>

            <p className="about-block4__body">{BLOCK4.body}</p>

            <div className="about-block4__cta">
              <Link href="/#reach-out" className="about-block4__btn about-block4__btn--primary">
                Reach Out
              </Link>
              <Link href="/what-we-do" className="about-block4__btn about-block4__btn--ghost">
                What We Do
              </Link>
            </div>

          </div>
        </div>

      </main>

      <Footer />

      <style>{`
        /* ═══════════════════════════════════════════════════════════
           ISRAEL FLAG PALETTE
           White: #FFFFFF  |  Blue: #0038A8  (used sparingly)
        ═══════════════════════════════════════════════════════════ */

        /* ═══════════════════════════════════════════════════════════
           PAGE SHELL
        ═══════════════════════════════════════════════════════════ */
        .about-page {
          background: #ffffff;
          min-height: 100vh;
          padding-top: 72px;
        }

        /* ═══════════════════════════════════════════════════════════
           HEADER
        ═══════════════════════════════════════════════════════════ */
        .about-page__header {
          max-width: 1280px;
          margin: 0 auto;
          padding: 3.5rem 2rem 2.5rem;
          text-align: center;
        }

        .about-page__back {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #888888;
          text-decoration: none;
          margin-bottom: 2rem;
          transition: color 0.2s;
        }
        .about-page__back:hover { color: #0038A8; }

        .about-page__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(2.8rem, 7vw, 5.5rem);
          font-weight: 900;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #0a0a0a;
          line-height: 1.1;
          margin: 0 0 0.  5rem;
        }

        /* "Us" — the one blue touch in the title */
        .about-page__title-em {
          color: #0038A8;
          font-weight: 900;
          font-style: normal;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-family: var(--font-primary), serif;
        }

        .about-page__subtitle {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.78rem;
          font-weight: 400;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: #999999;
          margin: 0;
        }

        /* ═══════════════════════════════════════════════════════════
           EDITORIAL GRID
           Thin blue cage borders — the only blue structural element
        ═══════════════════════════════════════════════════════════ */
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          grid-template-rows: auto auto;
          border-top: 1px solid rgba(0, 56, 168, 0.18);
          border-left: 1px solid rgba(0, 56, 168, 0.18);
        }

        .about-grid__photo,
        .about-grid__block {
          border-right: 1px solid rgba(0, 56, 168, 0.18);
          border-bottom: 1px solid rgba(0, 56, 168, 0.18);
          position: relative;
          overflow: hidden;
        }

        /* ── Photos ── */
        .about-grid__photo {
          aspect-ratio: 1 / 1.1;
          background: #e8ecf5;
        }
        .about-grid__img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transition: transform 0.6s ease;
        }
        .about-grid__img--portrait {
          object-position: center 15%;
        }
        .about-grid__photo:hover .about-grid__img {
          transform: scale(1.04);
        }

        /* ── Text blocks ── */
        .about-grid__block {
          padding: 2.5rem 2rem;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          background: #ffffff;
        }

        /* Number — blue accent, used sparingly */
        .about-grid__num {
          font-family: var(--font-primary), serif;
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          color: #0038A8;
          display: block;
          margin-bottom: 1rem;
        }

        .about-grid__heading {
          font-family: var(--font-primary), serif;
          font-size: clamp(1rem, 1.5vw, 1.4rem);
          font-weight: 900;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #0a0a0a;
          line-height: 1.25;
          margin: 0 0 1.25rem;
        }

        .about-grid__body {
          font-family: var(--font-manrope), sans-serif;
          font-size: clamp(0.82rem, 1vw, 0.95rem);
          font-weight: 300;
          line-height: 1.9;
          letter-spacing: 0.03em;
          color: #444444;
          margin: 0;
        }

        /* ═══════════════════════════════════════════════════════════
           BLOCK 4 — BLUE BAND (the flag's blue stripe)
           This is where blue earns its full presence.
        ═══════════════════════════════════════════════════════════ */
        .about-block4 {
          border-top: 1px solid rgba(0, 56, 168, 0.18);
          background: #0038A8;
          padding: 5rem 2rem 6rem;
        }

        .about-block4__inner {
          max-width: 860px;
          margin: 0 auto;
          text-align: center;
        }

        .about-block4__scripture-wrap {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .about-block4__rule {
          flex: 1;
          min-width: 2.5rem;
          height: 1px;
          background: rgba(255, 255, 255, 0.3);
          display: block;
        }

        .about-block4__scripture {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.3rem, 2.8vw, 2.1rem);
          font-weight: 400;
          letter-spacing: 0.05em;
          color: #ffffff;
          line-height: 1.6;
          margin: 0;
          flex: 0 1 100%;
          padding: 1.5rem 0 0.75rem;
        }

        .about-block4__ref {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.32em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.6);
          display: block;
          text-align: center;
          width: 100%;
          font-style: normal;
          margin-top: 0.25rem;
        }

        .about-block4__body {
          font-family: var(--font-manrope), sans-serif;
          font-size: clamp(0.95rem, 1.4vw, 1.1rem);
          font-weight: 300;
          line-height: 2;
          letter-spacing: 0.03em;
          color: rgba(255, 255, 255, 0.78);
          text-align: center;
          max-width: 740px;
          margin: 0 auto 3rem;
        }

        .about-block4__cta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .about-block4__btn {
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
        /* Primary: white button on blue */
        .about-block4__btn--primary {
          background: #ffffff;
          color: #0038A8;
          border: 1.5px solid #ffffff;
        }
        .about-block4__btn--primary:hover {
          background: rgba(255,255,255,0.88);
        }
        /* Ghost: outlined white */
        .about-block4__btn--ghost {
          background: transparent;
          color: #ffffff;
          border: 1.5px solid rgba(255, 255, 255, 0.45);
        }
        .about-block4__btn--ghost:hover {
          border-color: #ffffff;
          background: rgba(255,255,255,0.1);
        }

        /* ═══════════════════════════════════════════════════════════
           TABLET — 2 columns
        ═══════════════════════════════════════════════════════════ */
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr 1fr;
          }
          .about-grid__photo--a { order: 1; }
          .about-grid__block--1 { order: 2; }
          .about-grid__photo--b { order: 3; }
          .about-grid__block--2 { order: 4; }
          .about-grid__photo--c { order: 5; }
          .about-grid__block--3 { order: 6; }

          .about-grid__photo {
            aspect-ratio: 1 / 1;
          }
          .about-grid__block {
            padding: 2rem 1.5rem;
          }
        }

        /* ═══════════════════════════════════════════════════════════
           MOBILE — single column
        ═══════════════════════════════════════════════════════════ */
        @media (max-width: 580px) {
          .about-grid {
            grid-template-columns: 1fr;
          }
          .about-grid__photo--a { order: 1; }
          .about-grid__block--1 { order: 2; }
          .about-grid__photo--b { order: 3; }
          .about-grid__block--2 { order: 4; }
          .about-grid__photo--c { order: 5; }
          .about-grid__block--3 { order: 6; }

          .about-grid__photo {
            aspect-ratio: 4 / 3;
          }
          .about-grid__block {
            padding: 1.75rem 1.25rem;
          }
          .about-page__header {
            padding: 2.5rem 1.25rem 2rem;
          }
          .about-block4 {
            padding: 3.5rem 1.25rem 4rem;
          }
        }
      `}</style>
    </>
  );
}
