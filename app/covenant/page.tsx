import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { loadSheetKeyValues, withDefaults } from "@/lib/sheets";

export const metadata: Metadata = {
  title: "Covenant | Eagle's Wings Ministries UK",
  description: "The covenant of Eagle's Wings Ministries UK.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT — loaded from the "covenant" tab of the Google Sheet (key | value).
// The defaults are placeholders, used only if the sheet can't be read or a cell is blank.
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULTS = {
  title: "Our Covenant",
  paragraph_1: "[Paragraph 1 - add the covenant text in the covenant tab of the sheet]",
  paragraph_2: "[Paragraph 2 - add the covenant text in the covenant tab of the sheet]",
  paragraph_3: "[Paragraph 3 - add the covenant text in the covenant tab of the sheet]",
  paragraph_4: "[Paragraph 4 - add the covenant text in the covenant tab of the sheet]",
};

// Generic project photos (web-sized copies in public/images/)
const HERO_IMG = "/images/israel1-web.jpg";
const MID_IMG = "/images/israel3-web.jpg";
const END_IMG = "/images/israel5-web.jpg";

// ─────────────────────────────────────────────────────────────────────────────

export default async function CovenantPage() {
  const content = withDefaults(DEFAULTS, await loadSheetKeyValues("covenant"));
  const paragraphs = [content.paragraph_1, content.paragraph_2, content.paragraph_3, content.paragraph_4];

  return (
    <>
      <main className="cv-page">

        <div className="cv-topbar">
          <Link href="/" className="cv-topbar__back">
            <span aria-hidden="true">&larr;</span> Home
          </Link>
          <span className="cv-topbar__breadcrumb">Eagle&apos;s Wings Ministries UK</span>
        </div>

        {/* ── Hero ───────────────────────────────────────────── */}
        <section className="cv-hero">
          <img src={HERO_IMG} alt="Jerusalem and the surrounding hills under a wide sky" className="cv-hero__img" />
          <div className="cv-hero__shade" aria-hidden="true" />
          <h1 className="cv-hero__title">{content.title}</h1>
        </section>

        {/* ── Covenant text, with photo bands between ───────────── */}
        <article className="cv-body">
          <p className="cv-body__para cv-body__para--lead">{paragraphs[0]}</p>
          <p className="cv-body__para">{paragraphs[1]}</p>
        </article>

        <section className="cv-band" aria-hidden="true">
          <img src={MID_IMG} alt="" className="cv-band__img" />
        </section>

        <article className="cv-body">
          <p className="cv-body__para">{paragraphs[2]}</p>
          <p className="cv-body__para">{paragraphs[3]}</p>
        </article>

        <section className="cv-band" aria-hidden="true">
          <img src={END_IMG} alt="" className="cv-band__img" />
        </section>

        <div className="cv-cta">
          <Link href="/#reach-out" className="cv-cta__btn">Reach Out</Link>
          <Link href="/about" className="cv-cta__btn cv-cta__btn--ghost">About Us</Link>
        </div>

      </main>

      <Footer />

      <style>{`
        .cv-page {
          background: #ffffff;
          min-height: 100vh;
          padding-top: 72px;
          font-family: var(--font-manrope), sans-serif;
          color: #0a0a0a;
        }
        .cv-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1400px;
          margin: 0 auto;
          padding: 1.25rem 2rem;
        }
        .cv-topbar__back {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #666666;
          text-decoration: none;
        }
        .cv-topbar__back:hover { color: #0038A8; }
        .cv-topbar__breadcrumb {
          font-size: 0.72rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #aaaaaa;
        }

        /* ── Hero ─ */
        .cv-hero {
          position: relative;
          height: 56vh;
          min-height: 360px;
          max-height: 620px;
          overflow: hidden;
          background: #0b1424;
        }
        .cv-hero__img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 45%;
        }
        .cv-hero__shade {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(8,14,30,0.75) 0%, rgba(8,14,30,0) 60%);
        }
        .cv-hero__title {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          max-width: 860px;
          margin: 0 auto;
          padding: 0 2rem 2.5rem;
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(2.6rem, 6.5vw, 5rem);
          font-weight: 900;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          line-height: 1;
          color: #ffffff;
        }

        /* ── Covenant text ─ */
        .cv-body {
          max-width: 720px;
          margin: 0 auto;
          padding: 4.5rem 2rem 1rem;
        }
        .cv-body__para {
          font-size: clamp(1rem, 1.2vw, 1.1rem);
          font-weight: 400;
          line-height: 1.85;
          color: #2b2b2b;
          margin: 0 0 1.6rem;
        }
        .cv-body__para--lead {
          font-size: clamp(1.15rem, 1.7vw, 1.35rem);
          font-weight: 500;
          line-height: 1.7;
          color: #0a0a0a;
        }

        /* ── Full-width photo bands between text ─ */
        .cv-band {
          margin: 3.5rem 0;
          height: 46vh;
          min-height: 260px;
          max-height: 520px;
          overflow: hidden;
        }
        .cv-band__img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 50%;
          display: block;
        }

        /* ── CTA ─ */
        .cv-cta {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
          padding: 3rem 2rem 6rem;
        }
        .cv-cta__btn {
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          padding: 0.95rem 2.3rem;
          border-radius: 2px;
          background: #0038A8;
          color: #ffffff;
          border: 1.5px solid #0038A8;
          transition: background 0.25s, color 0.25s;
        }
        .cv-cta__btn:hover { background: #002a80; border-color: #002a80; }
        .cv-cta__btn--ghost {
          background: transparent;
          color: #0038A8;
        }
        .cv-cta__btn--ghost:hover { background: rgba(0,56,168,0.08); color: #0038A8; }

        @media (max-width: 760px) {
          .cv-topbar { padding: 1rem 1.25rem; }
          .cv-hero__title { padding: 0 1.25rem 2rem; }
          .cv-body { padding: 3rem 1.25rem 0.5rem; }
          .cv-band { margin: 2.5rem 0; height: 34vh; }
          .cv-cta { padding: 2.5rem 1.25rem 4.5rem; }
        }
      `}</style>
    </>
  );
}
