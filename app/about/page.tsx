import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { loadSheetKeyValues, normaliseImageUrl, withDefaults } from "@/lib/sheets";

export const metadata: Metadata = {
  title: "About | Eagle's Wings Ministries UK",
  description:
    "Eagle's Wings Ministries UK — encouraging and equipping church leaders with renewed strength, rooted in Isaiah 40:31.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT — loaded from the "about" tab of the Google Sheet (key | value).
// These defaults are used if the sheet can't be read or a cell is left blank.
// Note: a value already in the sheet overrides these defaults, so update the
// sheet's header_subtitle cell to "… Est. 2024" as well.
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULTS = {
  hero_image_url: "/images/about-hero-web.jpg",
  hero_image_alt: "A man in a Eagles' Wings cap places his hand on the Western Wall in Jerusalem",
  header_title: "About",
  header_accent: "Us",
  intro_text: "Encouraging and equipping church leaders across the nation.",
  header_subtitle: "Eagle's Wings Ministries UK  ·  Est. 2024",
  block1_heading: "Our Foundation",
  block1_body: "Eagle's Wings Ministries UK exists to encourage and equip church leaders to become strong, effective, Christ-like servant leaders. Inspired by Isaiah 40:31, we walk alongside ministers in every season — listening, praying, and pointing them back to the living God.",
  block1_image_url: "/images/bishop-hero.jpg",
  block1_image_alt: "A speaker in a blue shirt raises one hand while addressing an outdoor gathering",
  block2_heading: "Our Story",
  block2_body: "Founded by Mike and Angie following Mike's miraculous healing from chronic pain in 2003, Eagle's Wings grew from a personal encounter with God's restoring power. That sovereign touch ignited a calling to care for the servants of God who carry unseen, heavy weights in private.",
  block2_image_url: "images/our-story.jpg",
  block2_image_alt: "Christ standing in golden light overlooking the Sea of Galilee",
  block3_heading: "Our Calling",
  block3_body: "Through personal consultations and leadership team support, we offer encouragement, guidance, and spiritual renewal — helping leaders rediscover God's vision, grow in their walk with the Lord, and lead with renewed confidence in the power of the Gospel and the Holy Spirit.",
  block3_image_url: "/images/visit-israel3-web.jpg",
  block3_image_alt: "A baptism in the Jordan River",
  scripture: "“Those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.”",
  scripture_reference: "Isaiah 40:31",
  block4_body: "Every faithful leader who has carried the congregation, prayed through the night, wrestled with doubt, and kept going deserves someone standing in their corner. Eagle’s Wings Ministries UK is that place of safety, prayer, and renewed vision. We are not a programme or a platform. We are a ministry of presence — walking beside you in confidence, without agenda, grounded entirely in the love and authority of Jesus Christ. Whether you need a listening ear, prayerful wisdom for your leadership council, or simply someone to believe in you when belief is hard — our door is open.",
};

// ─────────────────────────────────────────────────────────────────────────────

// Each story block alternates image and text sides. Labels are fixed layout text.
const STORY = [
  { key: "1", label: "Foundation" },
  { key: "2", label: "Story" },
  { key: "3", label: "Calling" },
] as const;

export default async function AboutPage() {
  const content = withDefaults(DEFAULTS, await loadSheetKeyValues("about"));

  return (
    <>
      <main className="ab-page">

        {/* ── Hero ───────────────────────────────────────────────── */}
        <section className="ab-hero">
          <img
            src={normaliseImageUrl(content.hero_image_url)}
            alt={content.hero_image_alt}
            className="ab-hero__img"
            referrerPolicy="no-referrer"
          />
          <div className="ab-hero__shade" aria-hidden="true" />
          <div className="ab-hero__text">
            <p className="ab-hero__eyebrow">{content.header_subtitle}</p>
            <h1 className="ab-hero__title">
              {content.header_title}{" "}
              <span className="ab-hero__title-em">{content.header_accent}</span>
            </h1>
          </div>
        </section>

        {/* ── Intro line ─────────────────────────────────────────── */}
        <p className="ab-intro">{content.intro_text}</p>

        {/* ── Story: image and text panels ───────────────────────── */}
        {STORY.map((s, i) => (
          <section
            key={s.key}
            className={`ab-split ${i % 2 === 1 ? "ab-split--reverse" : ""} ${i === 1 ? "ab-split--tint" : ""}`}
          >
            <div className="ab-split__media">
              <img
                src={normaliseImageUrl(content[`block${s.key}_image_url` as const])}
                alt={content[`block${s.key}_image_alt` as const]}
                className="ab-split__img"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="ab-split__text">
              <p className="ab-split__label">{s.label}</p>
              <h2 className="ab-split__heading">{content[`block${s.key}_heading` as const]}</h2>
              <p className="ab-split__body">{content[`block${s.key}_body` as const]}</p>
            </div>
          </section>
        ))}

        {/* ── Scripture band ─────────────────────────────────────── */}
        <section className="ab-band">
          <div className="ab-band__inner">
            <p className="ab-band__scripture">{content.scripture}</p>
            <p className="ab-band__ref">{content.scripture_reference}</p>
            <p className="ab-band__body">{content.block4_body}</p>
            <div className="ab-band__cta">
              <Link href="/#reach-out" className="ab-btn ab-btn--light">
                Reach Out
              </Link>
              <Link href="/what-we-do" className="ab-btn ab-btn--outline">
                What We Do
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />

      <style>{`
        /* ═══════════════════════════════════════════════════════════
           PALETTE — white, Israel blue #0038A8 (used for emphasis)
        ═══════════════════════════════════════════════════════════ */

        .ab-page {
          background: #ffffff;
          min-height: 100vh;
          font-family: var(--font-manrope), sans-serif;
        }

        /* ── Hero ────────────────────────────────────────────────── */
        .ab-hero {
          position: relative;
          height: 66vh;
          min-height: 420px;
          max-height: 720px;
          overflow: hidden;
          background: #d9d2c3;
        }
        .ab-hero__img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 40%;
          display: block;
        }
        .ab-hero__shade {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(8, 14, 30, 0.78) 0%,
            rgba(8, 14, 30, 0.35) 38%,
            rgba(8, 14, 30, 0) 62%
          );
        }
        .ab-hero__text {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 2rem clamp(2.5rem, 6vh, 4.5rem);
        }
        .ab-hero__eyebrow {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.85);
          margin: 0 0 0.9rem;
        }
        .ab-hero__title {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(3.2rem, 9vw, 7.5rem);
          font-weight: 900;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          line-height: 0.95;
          color: #ffffff;
          margin: 0;
        }
        .ab-hero__title-em {
          color: #7fa6ff;
        }

        /* ── Intro line between hero and story ──────────────────── */
        .ab-intro {
          max-width: 1280px;
          margin: 0 auto;
          padding: 2.5rem 2rem 2rem;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #0038A8;
          text-align: center;
        }

        /* ── Story panels: image and text side by side ──────────── */
        .ab-split {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 420px;
        }
        .ab-split--reverse .ab-split__media { order: 2; }
        .ab-split--tint .ab-split__text { background: #f3f6fc; }

        .ab-split__media {
          position: relative;
          overflow: hidden;
          background: #dfe6f3;
        }
        .ab-split__img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 70% 30%;
          display: block;
        }

        .ab-split__text {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 3.25rem clamp(1.75rem, 4.5vw, 4.5rem);
          background: #ffffff;
        }
        .ab-split__label {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: #0038A8;
          margin: 0 0 1.1rem;
        }
        .ab-split__label::before {
          content: "";
          width: 2.5rem;
          height: 2px;
          background: #0038A8;
        }
        .ab-split__heading {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(1.6rem, 2.8vw, 2.45rem);
          font-weight: 900;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          line-height: 1.02;
          color: #0a0a0a;
          margin: 0 0 1.1rem;
          text-wrap: balance;
        }
        .ab-split__body {
          font-size: clamp(0.92rem, 1.1vw, 1rem);
          font-weight: 400;
          line-height: 1.7;
          color: #3a3a3a;
          margin: 0;
          max-width: 48ch;
        }
        .ab-split__body::first-letter {
          float: left;
          font-family: var(--font-primary), sans-serif;
          font-size: 3.6em;
          font-weight: 900;
          line-height: 0.85;
          color: #0038A8;
          padding: 0.08em 0.12em 0 0;
        }

        /* ── Scripture band ──────────────────────────────────────── */
        .ab-band {
          background: #0038A8;
          padding: 6rem 2rem 6.5rem;
        }
        .ab-band__inner {
          max-width: 860px;
          margin: 0 auto;
          text-align: center;
        }
        .ab-band__scripture {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(1.5rem, 3.2vw, 2.4rem);
          font-weight: 700;
          line-height: 1.4;
          color: #ffffff;
          margin: 0 0 1.25rem;
        }
        .ab-band__ref {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.7);
          margin: 0 0 3.5rem;
        }
        .ab-band__body {
          font-size: clamp(0.98rem, 1.3vw, 1.08rem);
          font-weight: 300;
          line-height: 1.95;
          color: rgba(255, 255, 255, 0.85);
          margin: 0 0 3rem;
        }
        .ab-band__cta {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .ab-btn {
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          padding: 0.95rem 2.3rem;
          border-radius: 2px;
          border: 1.5px solid #ffffff;
          transition: background 0.25s, color 0.25s;
        }
        .ab-btn--light {
          background: #ffffff;
          color: #0038A8;
        }
        .ab-btn--light:hover {
          background: rgba(255, 255, 255, 0.88);
        }
        .ab-btn--outline {
          background: transparent;
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.5);
        }
        .ab-btn--outline:hover {
          border-color: #ffffff;
          background: rgba(255, 255, 255, 0.1);
        }

        /* ── Mobile: stack image above text ──────────────────────── */
        @media (max-width: 860px) {
          .ab-hero {
            height: 70vh;
            min-height: 440px;
          }
          .ab-hero__text {
            padding: 0 1.25rem 2.25rem;
          }
          .ab-intro {
            padding: 1.75rem 1.25rem 1.5rem;
          }
          .ab-split,
          .ab-split--reverse {
            grid-template-columns: 1fr;
            min-height: unset;
          }
          .ab-split--reverse .ab-split__media { order: 0; }
          .ab-split__media {
            height: 40vh;
            min-height: 240px;
          }
          .ab-split__text {
            padding: 3rem 1.5rem 3.5rem;
          }
          .ab-band {
            padding: 4.5rem 1.25rem 5rem;
          }
        }
      `}</style>
    </>
  );
}
