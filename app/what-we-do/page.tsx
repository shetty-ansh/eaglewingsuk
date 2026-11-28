import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import WhatWeDoCards, { type ServiceCard } from "@/components/WhatWeDoCards";
import { TestimonialCarousel } from "@/components/ui/profile-card-testimonial-carousel";

export const metadata: Metadata = {
  title: "What We Do | Eagle's Wings Ministries UK",
  description:
    "Discover how Eagle's Wings Ministries UK walks alongside church leaders — through personal consultation, team support, prayer, and vision renewal.",
};

// ─────────────────────────────────────────────────────────────────────────────
// PAGE HEADER CONTENT — replace with spreadsheet fetch later
// ─────────────────────────────────────────────────────────────────────────────
const PAGE_HEADER = {
  eyebrow: "Ministry & Services",
  title: "What We Do",
  subtitle:
    "Every service we offer is built on one conviction: that faithful church leaders deserve someone faithfully in their corner.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CARDS — replace with spreadsheet fetch later
// Each card maps to one row in your spreadsheet:
//   id | heading | body | imageUrl (optional) | linkHref (optional)
// ─────────────────────────────────────────────────────────────────────────────
const CARDS: ServiceCard[] = [
  {
    id: "01",
    heading: "Personal Consultation",
    body: "Unhurried, one-to-one sessions in complete confidence. We listen, pray, and walk alongside you through every demanding season of pastoral ministry — with no agenda other than your renewal in Christ.",
    imageUrl:
      "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=720&h=480&fit=crop&crop=center",
    linkHref: "/#reach-out",
  },
  {
    id: "02",
    heading: "Leadership Team Support",
    body: "When a team loses unity or direction, we come alongside elders, trustees, and leadership councils to untangle friction, rebuild trust, and discern God's fresh purpose together.",
    linkHref: "/#reach-out",
  },
  {
    id: "03",
    heading: "Vision Renewal",
    body: "Helping ministers lift their gaze above the daily grind and reconnect with the God-given vision for their church, their community, and their own calling — renewed from the inside out.",
    linkHref: "/#reach-out",
  },
  {
    id: "04",
    heading: "Prayer & Intercession",
    body: "We commit to pray with and for every leader we serve. This is not a formality — it is the foundation of everything. We bring your church, your family, and your burdens before the Lord in persistent intercession.",
    linkHref: "/#reach-out",
  },
  {
    id: "05",
    heading: "Ministry Rest & Retreat",
    body: "Practical help in creating intentional seasons of rest, reflection, and spiritual retreat — equipping leaders to step back, breathe, and return to ministry refreshed and anchored in God's strength.",
    linkHref: "/#reach-out",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// TESTIMONIALS SECTION HEADER — replace with spreadsheet fetch later
// ─────────────────────────────────────────────────────────────────────────────
const TESTIMONIALS_HEADER = {
  eyebrow: "Voices from the Field",
  title: "What leaders say",
};

// ─────────────────────────────────────────────────────────────────────────────

export default function WhatWeDoPage() {
  return (
    <>
      <main className="wwd-page">

        {/* ── Back link ────────────────────────────────────────────── */}
        <div className="wwd-topbar">
          <Link href="/" className="wwd-topbar__back">
            <span aria-hidden="true">←</span> Home
          </Link>
          <span className="wwd-topbar__breadcrumb">
            Eagle&apos;s Wings Ministries UK
          </span>
        </div>

        {/* ── Hero split: title left / scroll rail right ───────────── */}
        <section className="wwd-hero">

          {/* Left column */}
          <div className="wwd-hero__left">
            <span className="wwd-hero__eyebrow">{PAGE_HEADER.eyebrow}</span>

            <h1 className="wwd-hero__title">
              {PAGE_HEADER.title}
              <span className="wwd-hero__arrow" aria-hidden="true"> ↓</span>
            </h1>

            <p className="wwd-hero__subtitle">{PAGE_HEADER.subtitle}</p>

            <Link href="/about" className="wwd-hero__pill">
              About Us
              <span className="wwd-hero__pill-arrow" aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* Right column — horizontally scrollable cards */}
          <div className="wwd-hero__right">
            <WhatWeDoCards cards={CARDS} />
          </div>

        </section>

        {/* ── Testimonials ─────────────────────────────────────────── */}
        <section className="wwd-testimonials">
          <div className="wwd-testimonials__header">
            <span className="wwd-testimonials__eyebrow">
              {TESTIMONIALS_HEADER.eyebrow}
            </span>
            <h2 className="wwd-testimonials__title">
              {TESTIMONIALS_HEADER.title}
            </h2>
          </div>
          <TestimonialCarousel />
        </section>

      </main>

      <Footer />

      <style>{`
        /* ═══════════════════════════════════════════════════════════
           PAGE SHELL
           Palette: white #fff, blue #0038A8 (sparse), near-black #0a0a0a
        ═══════════════════════════════════════════════════════════ */
        .wwd-page {
          background: #ffffff;
          min-height: 100vh;
          padding-top: 72px; /* navbar */
        }

        /* ═══════════════════════════════════════════════════════════
           TOPBAR
        ═══════════════════════════════════════════════════════════ */
        .wwd-topbar {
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
        .wwd-topbar__back {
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
        .wwd-topbar__back:hover { color: #0038A8; }

        .wwd-topbar__breadcrumb {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 400;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #bbbbbb;
        }

        /* ═══════════════════════════════════════════════════════════
           HERO SPLIT LAYOUT
           Desktop: left sidebar + right scroll rail
           Mobile: stacked
        ═══════════════════════════════════════════════════════════ */
        .wwd-hero {
          display: grid;
          grid-template-columns: 320px 1fr;
          min-height: calc(100vh - 72px - 56px); /* full minus navbar + topbar */
          border-bottom: 1px solid rgba(0, 56, 168, 0.12);
        }

        /* ── Left column ── */
        .wwd-hero__left {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 3rem 2rem 2rem;
          border-right: 1px solid rgba(0, 56, 168, 0.12);
          position: sticky;
          top: 72px;
          height: calc(100vh - 72px);
          align-self: start;
        }

        .wwd-hero__eyebrow {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #0038A8;
          display: block;
          margin-bottom: 1rem;
        }

        .wwd-hero__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(2.4rem, 5vw, 4rem);
          font-weight: 900;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #0a0a0a;
          line-height: 1.1;
          margin: 0 0 1.5rem;
        }

        .wwd-hero__arrow {
          color: #0038A8;
          font-weight: 400;
          font-family: var(--font-manrope), sans-serif;
        }

        .wwd-hero__subtitle {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.88rem;
          font-weight: 300;
          line-height: 1.8;
          color: #555555;
          margin: 0 0 2.25rem;
          letter-spacing: 0.02em;
        }

        /* Pill button */
        .wwd-hero__pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          text-decoration: none;
          color: #0a0a0a;
          border: 1.5px solid rgba(0, 0, 0, 0.25);
          border-radius: 100px;
          padding: 0.6rem 1.25rem;
          align-self: flex-start;
          transition: all 0.2s;
        }
        .wwd-hero__pill:hover {
          background: #0038A8;
          border-color: #0038A8;
          color: #ffffff;
        }
        .wwd-hero__pill-arrow {
          font-size: 0.95rem;
        }

        /* ── Right column ── */
        .wwd-hero__right {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 2rem 0 2rem 0;
          overflow: hidden;
        }

        /* ═══════════════════════════════════════════════════════════
           TESTIMONIALS
        ═══════════════════════════════════════════════════════════ */
        .wwd-testimonials {
          padding: 5rem 2rem 6rem;
          background: #ffffff;
          border-top: 1px solid rgba(0, 56, 168, 0.1);
        }
        .wwd-testimonials__header {
          text-align: center;
          margin-bottom: 3.5rem;
        }
        .wwd-testimonials__eyebrow {
          display: block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #0038A8;
          margin-bottom: 0.75rem;
        }
        .wwd-testimonials__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          margin: 0;
          line-height: 1.1;
        }

        /* ═══════════════════════════════════════════════════════════
           TABLET — 900px
        ═══════════════════════════════════════════════════════════ */
        @media (max-width: 900px) {
          .wwd-hero {
            grid-template-columns: 1fr;
            min-height: unset;
          }
          .wwd-hero__left {
            position: static;
            height: auto;
            padding: 2.5rem 1.5rem 1.5rem;
            border-right: none;
            border-bottom: 1px solid rgba(0, 56, 168, 0.12);
          }
          .wwd-hero__right {
            padding: 0;
          }
        }

        /* ═══════════════════════════════════════════════════════════
           MOBILE — 580px
        ═══════════════════════════════════════════════════════════ */
        @media (max-width: 580px) {
          .wwd-topbar {
            padding: 1rem 1.25rem;
          }
          .wwd-hero__left {
            padding: 2rem 1.25rem 1.25rem;
          }
          .wwd-testimonials {
            padding: 3.5rem 1.25rem 4rem;
          }
        }
      `}</style>
    </>
  );
}
