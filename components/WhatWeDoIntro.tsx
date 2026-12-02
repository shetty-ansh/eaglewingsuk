import Link from "next/link";
import WhatWeDoCards, { type ServiceCard } from "@/components/WhatWeDoCards";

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

export interface WhatWeDoIntroProps {
  header?: typeof PAGE_HEADER;
  cards?: ServiceCard[];
  /** Pill button under the description, e.g. "About Us" on the What We Do page */
  ctaHref?: string;
  ctaLabel?: string;
}

// Title, description, and horizontally scrollable service cards.
// Used on the What We Do page and as a preview on the homepage.
export default function WhatWeDoIntro({
  header = PAGE_HEADER,
  cards = CARDS,
  ctaHref = "/about",
  ctaLabel = "About Us",
}: WhatWeDoIntroProps) {
  return (
    <section className="wwd-hero">

          {/* Left column */}
          <div className="wwd-hero__left">
            <span className="wwd-hero__eyebrow">{header.eyebrow}</span>

            <h1 className="wwd-hero__title">
              {header.title}
              <span className="wwd-hero__arrow" aria-hidden="true"> ↓</span>
            </h1>

            <p className="wwd-hero__subtitle">{header.subtitle}</p>

            <Link href={ctaHref} className="wwd-hero__pill">
              {ctaLabel}
              <span className="wwd-hero__pill-arrow" aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* Right column — horizontally scrollable cards */}
          <div className="wwd-hero__right">
            <WhatWeDoCards cards={cards} />
          </div>

      <style>{wwdHeroStyles}</style>
    </section>
  );
}

// Styles are the same as the What We Do page hero; the page no longer needs them.
const wwdHeroStyles = `
        /* ═══════════════════════════════════════════════════════════
           HERO SPLIT LAYOUT
           Desktop: left sidebar + right scroll rail
           Mobile: stacked
        ═══════════════════════════════════════════════════════════ */
        .wwd-hero {
          display: grid;
          grid-template-columns: 320px 1fr;
          background: #ffffff;
          color: #0a0a0a;
          border-bottom: 1px solid rgba(0, 56, 168, 0.12);
        }

        /* ── Left column ── */
        .wwd-hero__left {
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          padding: 2.5rem 2rem 3rem;
          border-right: 1px solid rgba(0, 56, 168, 0.12);
          position: sticky;
          top: 72px;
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
          justify-content: flex-start;
          padding: 2.5rem 0 3rem;
          overflow: hidden;
        }


        /* Mobile — hero collapses to one column */
        @media (max-width: 900px) {
          .wwd-hero { grid-template-columns: 1fr; min-height: unset; }
          .wwd-hero__left {
            position: static;
            height: auto;
            padding: 2.5rem 1.5rem 1.5rem;
            border-right: none;
            border-bottom: 1px solid rgba(0, 56, 168, 0.12);
          }
          .wwd-hero__right { padding: 0; }
        }
        @media (max-width: 580px) {
          .wwd-hero__left { padding: 2rem 1.25rem 1.25rem; }
        }
`;
