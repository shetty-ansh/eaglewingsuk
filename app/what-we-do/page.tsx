import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { TestimonialCarousel, type Testimonial } from "@/components/ui/profile-card-testimonial-carousel";
import { SubtleDitherBg } from "@/components/ui/subtle-dither-bg";
import { loadSheetKeyValues, loadSheetRows, normaliseImageUrl, withDefaults } from "@/lib/sheets";

export const metadata: Metadata = {
  title: "What We Do | Eagle's Wings Ministries UK",
  description:
    "How Eagle's Wings Ministries UK walks alongside church leaders: personal consultation, team support, prayer, and vision renewal.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT — loaded from the "what_we_do" tab of the Google Sheet (key | value).
// Four activities, each a large photo with one short line. Defaults are used if a
// cell is blank or the sheet can't be read.
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULTS = {
  title: "What We Do",
  subtitle: "Faithful church leaders deserve someone faithfully in their corner.",
  service1_title: "Personal Consultation",
  service1_text: "One-to-one time in confidence. We listen, pray, and walk with you.",
  service1_image: "/images/bishop-hero.jpg",
  service2_title: "Leadership Team Support",
  service2_text: "Helping elders and leadership teams rebuild trust and find direction together.",
  service2_image: "/images/visit-israel1-web.jpg",
  service3_title: "Prayer & Intercession",
  service3_text: "We pray with and for every leader we serve. It is the foundation of everything.",
  service3_image: "/images/visit-leaders-web.jpg",
  service4_title: "Vision Renewal",
  service4_text: "Helping leaders lift their eyes and reconnect with God's calling.",
  service4_image: "/images/visit-leaders2-web.jpg",
  testimonials_eyebrow: "Voices from the Field",
  testimonials_title: "Testimonials",
};

type Content = typeof DEFAULTS;

export default async function WhatWeDoPage() {
  const [sheetValues, testimonialRows] = await Promise.all([
    loadSheetKeyValues("what_we_do"),
    loadSheetRows("testimonials"),
  ]);
  const content = withDefaults(DEFAULTS, sheetValues);
  const services = [1, 2, 3, 4].map((n) => ({
    title: content[`service${n}_title` as keyof Content],
    text: content[`service${n}_text` as keyof Content],
    image: normaliseImageUrl(content[`service${n}_image` as keyof Content]),
  }));
  const testimonials: Testimonial[] = (testimonialRows ?? [])
    .filter((r) => r.name && r.description)
    .map((r) => ({
      name: r.name,
      title: r.title || "",
      description: r.description,
      imageUrl: normaliseImageUrl(
        r.image_url ||
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&crop=face",
      ),
    }));

  return (
    <>
      <SubtleDitherBg />
      <main className="wwd-page">

        {/* ── Header ─────────────────────────────────────────── */}
        <header className="wwd-header">
          <h1 className="wwd-header__title">
            {content.title.split(/\b(we)\b/i).map((part, i) =>
              part.toLowerCase() === "we" ? (
                <span key={i} className="wwd-header__title-em">
                  {part}
                </span>
              ) : (
                part
              )
            )}
          </h1>
          <p className="wwd-header__subtitle">{content.subtitle}</p>
        </header>

        {/* ── Four activities: large photo + one line ────────────── */}
        <section className="wwd-services" aria-label="Our work">
          {services.map((s, i) => (
            <article key={s.title} className={`wwd-row ${i % 2 === 1 ? "wwd-row--reverse" : ""}`}>
              <div className="wwd-row__media">
                <img
                  src={s.image}
                  alt=""
                  className="wwd-row__img"
                  loading={i === 0 ? "eager" : "lazy"}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="wwd-row__text">
                <h2 className="wwd-row__title">{s.title}</h2>
                <p className="wwd-row__line">{s.text}</p>
                <Link href="/#reach-out" className="wwd-row__link">
                  Talk to us <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </section>

        {/* ── Testimonials ───────────────────────────────────── */}
        <section className="wwd-testimonials">
          <div className="wwd-testimonials__header">
            <span className="wwd-testimonials__eyebrow">{content.testimonials_eyebrow}</span>
            <h2 className="wwd-testimonials__title">{content.testimonials_title}</h2>
          </div>
          <TestimonialCarousel testimonials={testimonials.length > 0 ? testimonials : undefined} />
        </section>

      </main>

      <Footer />

      <style>{`
        .wwd-page {
          position: relative;
          z-index: 1;
          background: transparent;
          color: #0a0a0a;
          min-height: 100vh;
          padding-top: 72px;
          font-family: var(--font-manrope), sans-serif;
        }

        /* ── Header ─ */
        .wwd-header {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem 2rem 1.75rem;
          text-align: center;
        }
        .wwd-header__title {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(1.75rem, 7.5vw, 5.2rem);
          font-weight: 900;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          line-height: 1.05;
          margin: 0 0 1rem;
        }
        .wwd-header__title-em {
          color: #0038A8;
        }
        .wwd-header__subtitle {
          font-size: clamp(1rem, 1.5vw, 1.15rem);
          font-weight: 400;
          color: #555555;
          margin: 0;
        }

        /* ── Activity rows ─ */
        .wwd-services {
          max-width: 1040px;
          margin: 0 auto;
          padding: 0 2rem 2.25rem;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .wwd-row {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          min-height: 460px;
          border-radius: 8px;
          overflow: hidden;
          background: #ffffff;
          border: 1px solid rgba(0, 56, 168, 0.12);
          box-shadow: 0 8px 30px -10px rgba(0, 56, 168, 0.12), 0 2px 10px -2px rgba(0, 0, 0, 0.05);
        }
        .wwd-row--reverse { grid-template-columns: 1fr 1.6fr; }
        .wwd-row--reverse .wwd-row__media { order: 2; }
        .wwd-row__media {
          position: relative;
          overflow: hidden;
          background: #0b1424;
        }
        .wwd-row__img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s ease;
        }
        .wwd-row:hover .wwd-row__img { transform: scale(1.04); }
        .wwd-row__text {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding: 3rem clamp(1.75rem, 4vw, 3.5rem);
        }
        .wwd-row__title {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(1.6rem, 2.8vw, 2.4rem);
          font-weight: 900;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          line-height: 1.05;
          margin: 0 0 1rem;
          text-wrap: balance;
        }
        .wwd-row__line {
          font-size: clamp(1rem, 1.3vw, 1.12rem);
          line-height: 1.65;
          color: #3a3a3a;
          margin: 0 0 1.75rem;
          max-width: 34ch;
        }
        .wwd-row__link {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          color: #0038A8;
        }
        .wwd-row__link:hover { text-decoration: underline; text-underline-offset: 4px; }

        /* ── Testimonials ─ */
        .wwd-testimonials {
          padding: 2.75rem 2rem 3.25rem;
          border-top: 1px solid rgba(0, 56, 168, 0.1);
        }
        .wwd-testimonials__header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .wwd-testimonials__eyebrow {
          display: block;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #0038A8;
          margin-bottom: 0.75rem;
        }
        .wwd-testimonials__title {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin: 0;
          line-height: 1.1;
        }

        @media (max-width: 860px) {
          .wwd-header { padding: 1.5rem 1.25rem 1.25rem; }
          .wwd-services { padding: 0 1.25rem 2rem; }
          .wwd-row,
          .wwd-row--reverse { grid-template-columns: 1fr; min-height: unset; }
          .wwd-row--reverse .wwd-row__media { order: 0; }
          .wwd-row__media { height: 52vw; min-height: 240px; }
          .wwd-row__text { padding: 1.75rem 1.5rem 2rem; }
          .wwd-testimonials { padding: 2.25rem 1.25rem 2.5rem; }
        }
      `}</style>
    </>
  );
}
