import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import { loadSheetKeyValues, normaliseImageUrl, withDefaults } from "@/lib/sheets";
import {
  TestimonialCarousel,
  type Testimonial,
} from "@/components/ui/profile-card-testimonial-carousel";

export const metadata: Metadata = {
  title: "Visit Israel | Eagle\u2019s Wings Ministries UK",
  description:
    "Walk where Jesus walked. Eagle\u2019s Wings Ministries UK leads transformative pilgrimages to the Holy Land for church leaders and young adults.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT — loaded from "visit_israel" tab of the Google Sheet (key | value)
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULTS = {
  hero_eyebrow: "Holy Land Pilgrimage",
  hero_title: "Walk Where",
  hero_title_accent: "Jesus Walked",
  hero_subtitle: "Some encounters with God cannot be explained — they must be experienced.",
  hero_primary_cta: "Church Leaders",
  hero_secondary_cta: "Young Adults",
  hero_events_cta: "See upcoming events",
  hero_image: "/images/visit-israel2-web.jpg",
  hero_image_alt: "Eagle's Wings group in front of the Dome of the Rock in Jerusalem",
  pull_quote:
    "\u201cStanding at the Sea of Galilee, knowing He stood there too, changed everything. I returned a different pastor.\u201d",
  pull_quote_attribution: "Rev. Jonathan H., Bristol",
  routes_label: "Choose your journey",
  route1_eyebrow: "For Pastors & Elders",
  route1_title: "Church Leaders",
  route1_body: "A pilgrimage for those who carry the congregation.",
  route1_cta: "Explore this trip",
  route2_eyebrow: "Ages 18\u201335",
  route2_title: "Young Adults",
  route2_body: "A journey to anchor the next generation in the story of Jesus.",
  route2_cta: "Explore this trip",
  testimonies_eyebrow: "Voices from the journey",
  testimonies_title: "What travellers",
  testimonies_title_accent: "say",
  testimony1_name: "Pastor Sarah L.",
  testimony1_title: "Church Leader, Manchester",
  testimony1_text:
    "I had read Luke 24 a hundred times. Walking the Emmaus road changed what I saw in every single verse. I wept for an hour and have never preached the same since.",
  testimony1_image:
    "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&h=600&fit=crop&crop=face",
  testimony2_name: "Daniel K.",
  testimony2_title: "Young Adult, Birmingham",
  testimony2_text:
    "As a young adult who had wrestled with faith, standing in the empty tomb left me with nothing to argue about. It was simply and utterly real.",
  testimony2_image:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&crop=face",
  testimony3_name: "Elder Ruth & Team",
  testimony3_title: "Church Leadership Team, London",
  testimony3_text:
    "Our elders\u2019 team went together. We came home unified in a way years of meetings hadn\u2019t achieved. God did it on the mount of Beatitudes.",
  testimony3_image:
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=600&fit=crop&crop=face",
  cta_eyebrow: "Register your interest",
  cta_title: "Take the first",
  cta_title_accent: "step",
  cta_subtitle: "Get in touch through our enquiry form and we\u2019ll send you the details. No commitment.",
  cta_button: "Register interest",
};

type Content = typeof DEFAULTS;

// ─────────────────────────────────────────────────────────────────────────────

export default async function VisitIsraelPage() {
  const c = withDefaults(DEFAULTS, await loadSheetKeyValues("visit_israel"));

  const routes = [
    {
      id: "church-leaders",
      href: "/visit-israel/church-leaders",
      eyebrow: c.route1_eyebrow,
      title: c.route1_title,
      body: c.route1_body,
      cta: c.route1_cta,
    },
    {
      id: "young-adults",
      href: "/visit-israel/young-adults",
      eyebrow: c.route2_eyebrow,
      title: c.route2_title,
      body: c.route2_body,
      cta: c.route2_cta,
    },
  ];

  const testimonies: Testimonial[] = [1, 2, 3].map((n) => ({
    name: c[`testimony${n}_name` as keyof Content],
    title: c[`testimony${n}_title` as keyof Content],
    description: c[`testimony${n}_text` as keyof Content],
    imageUrl: normaliseImageUrl(c[`testimony${n}_image` as keyof Content]),
  }));

  return (
    <>
      <main className="vi-page">

        {/* ── Topbar ───────────────────────────────────────────── */}
        <div className="vi-topbar">
          <Link href="/" className="vi-topbar__back">
            <span aria-hidden="true">&larr;</span> Home
          </Link>
          <span className="vi-topbar__breadcrumb">
            Eagle&apos;s Wings Ministries UK
          </span>
        </div>

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="vi-hero">
          <div className="vi-hero__inner">
            <span className="vi-hero__eyebrow">{c.hero_eyebrow}</span>
            <h1 className="vi-hero__title">
              {c.hero_title}
              <br />
              <span className="vi-hero__title-em">{c.hero_title_accent}</span>
            </h1>
            <p className="vi-hero__subtitle">{c.hero_subtitle}</p>
            <div className="vi-hero__ctas">
              <Link href="/visit-israel/church-leaders" className="vi-hero__btn vi-hero__btn--primary">
                {c.hero_primary_cta}
              </Link>
              <Link href="/visit-israel/young-adults" className="vi-hero__btn vi-hero__btn--ghost">
                {c.hero_secondary_cta}
              </Link>
            </div>
            <Link href="/events" className="vi-hero__events">
              {c.hero_events_cta} &rarr;
            </Link>
          </div>
          {/* Hero image — full bleed right panel */}
          <div className="vi-hero__img-panel">
            <Image
              src={normaliseImageUrl(c.hero_image)}
              alt={c.hero_image_alt}
              fill
              className="vi-hero__img"
              priority
              sizes="(max-width: 900px) 100vw, 55vw"
            />
            <div className="vi-hero__img-overlay" aria-hidden="true" />
          </div>
        </section>

        {/* ── Pull quote ───────────────────────────────────────── */}
        <div className="vi-pull-quote">
          <span className="vi-pull-quote__rule" aria-hidden="true" />
          <blockquote className="vi-pull-quote__text">{c.pull_quote}</blockquote>
          <cite className="vi-pull-quote__attr">{c.pull_quote_attribution}</cite>
          <span className="vi-pull-quote__rule" aria-hidden="true" />
        </div>

        {/* ── Route cards ──────────────────────────────────────── */}
        <section className="vi-routes">
          <div className="vi-routes__label">
            <span className="vi-routes__label-text">{c.routes_label}</span>
          </div>
          <div className="vi-routes__grid">
            {routes.map((r) => (
              <Link key={r.id} href={r.href} className="vi-route-card">
                <span className="vi-route-card__eyebrow">{r.eyebrow}</span>
                <h2 className="vi-route-card__title">{r.title}</h2>
                <span className="vi-route-card__rule" aria-hidden="true" />
                <p className="vi-route-card__body">{r.body}</p>
                <span className="vi-route-card__cta">
                  {r.cta} <span aria-hidden="true">↗</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Testimonies ──────────────────────────────────────── */}
        <section className="vi-testimonies">
          <div className="vi-testimonies__header">
            <span className="vi-testimonies__eyebrow">{c.testimonies_eyebrow}</span>
            <h2 className="vi-testimonies__title">
              {c.testimonies_title}{" "}
              <span className="vi-testimonies__title-em">{c.testimonies_title_accent}</span>
            </h2>
          </div>
          <TestimonialCarousel testimonials={testimonies} />
        </section>

        {/* ── CTA Band ─────────────────────────────────────────── */}
        <section className="vi-cta">
          <div className="vi-cta__inner">
            <span className="vi-cta__eyebrow">{c.cta_eyebrow}</span>
            <h2 className="vi-cta__title">
              {c.cta_title} <span className="vi-cta__title-em">{c.cta_title_accent}</span>
            </h2>
            <p className="vi-cta__subtitle">{c.cta_subtitle}</p>
            <Link href="/#reach-out" className="vi-cta__btn">
              {c.cta_button} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </section>

      </main>

      <Footer />

      <style>{`
        /* ═══════════════════════════════════════════════════════════
           PAGE SHELL
        ═══════════════════════════════════════════════════════════ */
        .vi-page {
          background: #ffffff;
          min-height: 100vh;
          padding-top: 72px;
        }

        /* ═══════════════════════════════════════════════════════════
           TOPBAR
        ═══════════════════════════════════════════════════════════ */
        .vi-topbar {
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
        .vi-topbar__back {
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
        .vi-topbar__back:hover { color: #0038A8; }
        .vi-topbar__breadcrumb {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 400;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #bbbbbb;
        }

        /* ═══════════════════════════════════════════════════════════
           HERO — split: text left / photo right
        ═══════════════════════════════════════════════════════════ */
        .vi-hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 88vh;
          border-bottom: 1px solid rgba(0, 56, 168, 0.12);
        }

        .vi-hero__inner {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 4rem 3rem 4rem 2rem;
          max-width: 640px;
        }

        .vi-hero__eyebrow {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #0038A8;
          display: block;
          margin-bottom: 1.25rem;
        }

        .vi-hero__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(3rem, 6vw, 5.5rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          line-height: 1.0;
          margin: 0 0 1.75rem;
        }

        .vi-hero__title-em {
          color: #0038A8;
        }

        .vi-hero__subtitle {
          font-family: var(--font-manrope), sans-serif;
          font-size: clamp(0.9rem, 1.3vw, 1.05rem);
          font-weight: 300;
          line-height: 1.9;
          color: #555555;
          letter-spacing: 0.02em;
          margin: 0 0 2.5rem;
          max-width: 480px;
        }

        .vi-hero__ctas {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .vi-hero__btn {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          padding: 0.85rem 2rem;
          border-radius: 2px;
          transition: all 0.2s;
        }
        .vi-hero__btn--primary {
          background: #0038A8;
          color: #ffffff;
          border: 1.5px solid #0038A8;
        }
        .vi-hero__btn--primary:hover {
          background: #002870;
          border-color: #002870;
        }
        .vi-hero__btn--ghost {
          background: transparent;
          color: #0a0a0a;
          border: 1.5px solid rgba(0,0,0,0.25);
        }
        .vi-hero__btn--ghost:hover {
          border-color: #0038A8;
          color: #0038A8;
        }

        /* Hero image panel */
        .vi-hero__img-panel {
          position: relative;
          overflow: hidden;
          border-left: 1px solid rgba(0, 56, 168, 0.12);
        }
        .vi-hero__img {
          object-fit: cover;
          object-position: center;
          transition: transform 0.8s ease;
        }
        .vi-hero__img-panel:hover .vi-hero__img {
          transform: scale(1.03);
        }
        .vi-hero__img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(255,255,255,0.08) 0%, transparent 40%);
          pointer-events: none;
        }

        /* ═══════════════════════════════════════════════════════════
           PULL QUOTE
        ═══════════════════════════════════════════════════════════ */
        .vi-pull-quote {
          display: flex;
          align-items: center;
          gap: 2rem;
          padding: 3.5rem 2rem;
          max-width: 1200px;
          margin: 0 auto;
          border-bottom: 1px solid rgba(0, 56, 168, 0.1);
        }
        .vi-pull-quote__rule {
          flex: 1;
          height: 1px;
          background: rgba(0, 56, 168, 0.18);
          display: block;
          min-width: 2rem;
          flex-shrink: 0;
        }
        .vi-pull-quote__text {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.1rem, 2vw, 1.6rem);
          font-weight: 400;
          letter-spacing: 0.04em;
          color: #0a0a0a;
          line-height: 1.65;
          margin: 0 0 0.75rem;
          text-align: center;
          flex: 0 1 680px;
        }
        .vi-pull-quote__attr {
          display: block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: #0038A8;
          text-align: center;
          font-style: normal;
        }

        /* ═══════════════════════════════════════════════════════════
           ROUTE CARDS
        ═══════════════════════════════════════════════════════════ */
        .vi-routes {
          border-top: 1px solid rgba(0, 56, 168, 0.1);
        }
        .vi-routes__label {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 2.5rem 2rem 0;
          max-width: 1280px;
          margin: 0 auto;
        }
        .vi-routes__label::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(0,56,168,0.15);
        }
        .vi-routes__label-text {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #0038A8;
          white-space: nowrap;
        }
        .vi-routes__grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          border-top: 1px solid rgba(0, 56, 168, 0.12);
          border-left: 1px solid rgba(0, 56, 168, 0.12);
          margin-top: 2rem;
        }
        .vi-route-card {
          display: flex;
          flex-direction: column;
          padding: 3rem 2.5rem;
          border-right: 1px solid rgba(0, 56, 168, 0.12);
          border-bottom: 1px solid rgba(0, 56, 168, 0.12);
          text-decoration: none;
          background: #ffffff;
          transition: background 0.2s;
        }
        .vi-route-card:hover {
          background: #f4f7ff;
        }
        .vi-route-card__eyebrow {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #0038A8;
          display: block;
          margin-bottom: 1rem;
        }
        .vi-route-card__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.6rem, 3vw, 2.6rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          line-height: 1.1;
          margin: 0 0 1.5rem;
        }
        .vi-route-card__rule {
          display: block;
          width: 2.5rem;
          height: 1.5px;
          background: #0038A8;
          margin-bottom: 1.25rem;
          flex-shrink: 0;
        }
        .vi-route-card__body {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.88rem;
          font-weight: 300;
          line-height: 1.9;
          color: #444444;
          margin: 0 0 2rem;
          flex: 1;
        }
        .vi-route-card__cta {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #0038A8;
          align-self: flex-start;
          transition: letter-spacing 0.2s;
        }
        .vi-route-card:hover .vi-route-card__cta {
          letter-spacing: 0.28em;
        }

        /* ═══════════════════════════════════════════════════════════
           TESTIMONIES
        ═══════════════════════════════════════════════════════════ */
        .vi-testimonies {
          background: #ffffff;
          padding: 5rem 2rem;
          border-top: 1px solid rgba(0, 56, 168, 0.1);
        }
        .vi-testimonies__header {
          text-align: center;
          margin-bottom: 3.5rem;
        }
        .vi-testimonies__eyebrow {
          display: block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #0038A8;
          margin-bottom: 0.75rem;
        }
        .vi-testimonies__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          margin: 0;
          line-height: 1.1;
        }
        .vi-testimonies__title-em { color: #0038A8; }

        /* ═══════════════════════════════════════════════════════════
           CTA SECTION
        ═══════════════════════════════════════════════════════════ */
        .vi-cta {
          background: #fafbfd;
          border-top: 1px solid rgba(0, 56, 168, 0.12);
          padding: 4.5rem 2rem 5rem;
          text-align: center;
        }
        .vi-cta__inner {
          max-width: 640px;
          margin: 0 auto;
        }
        .vi-cta__eyebrow {
          display: block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #0038A8;
          margin-bottom: 0.75rem;
        }
        .vi-cta__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          margin: 0 0 1rem;
          line-height: 1.1;
        }
        .vi-cta__title-em { color: #0038A8; }
        .vi-cta__subtitle {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.9rem;
          font-weight: 300;
          line-height: 1.8;
          color: #666666;
          margin: 0 0 2rem;
        }
        .vi-cta__btn {
          display: inline-block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          text-decoration: none;
          color: #ffffff;
          background: #0038A8;
          border: 1.5px solid #0038A8;
          border-radius: 2px;
          padding: 0.9rem 2.25rem;
          transition: background 0.2s, border-color 0.2s;
        }
        .vi-cta__btn:hover {
          background: #002870;
          border-color: #002870;
        }

        /* ═══════════════════════════════════════════════════════════
           TABLET
        ═══════════════════════════════════════════════════════════ */
        @media (max-width: 900px) {
          .vi-hero {
            grid-template-columns: 1fr;
            min-height: unset;
          }
          .vi-hero__img-panel {
            height: 55vw;
            min-height: 320px;
            border-left: none;
            border-top: 1px solid rgba(0,56,168,0.12);
          }
          .vi-hero__inner {
            padding: 3rem 1.5rem 2.5rem;
            max-width: 100%;
          }
          .vi-routes__grid {
            grid-template-columns: 1fr;
          }
          .vi-pull-quote {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
          .vi-pull-quote__rule {
            width: 3rem;
            height: 1px;
            flex: unset;
          }
        }

        /* ═══════════════════════════════════════════════════════════
           MOBILE
        ═══════════════════════════════════════════════════════════ */
        @media (max-width: 580px) {
          .vi-topbar {
            padding: 1rem 1.25rem;
          }
          .vi-hero__inner {
            padding: 2.5rem 1.25rem 2rem;
          }
          .vi-route-card {
            padding: 2rem 1.25rem;
          }
          .vi-testimonies {
            padding: 3.5rem 1.25rem 4rem;
          }
          .vi-cta {
            padding: 3.5rem 1.25rem 4rem;
          }
          .vi-routes__label {
            padding: 2rem 1.25rem 0;
          }
        }
        .vi-hero__events {
          display: block;
          width: fit-content;
          margin-top: 1.1rem;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          text-decoration: none;
          color: #0038A8;
          border-bottom: 1.5px solid rgba(0, 56, 168, 0.35);
          padding-bottom: 2px;
          transition: border-color 0.2s;
        }
        .vi-hero__events:hover { border-color: #0038A8; }
      `}</style>
    </>
  );
}
