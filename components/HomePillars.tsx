import Link from "next/link";
import { normaliseImageUrl } from "@/lib/sheets";

// ─────────────────────────────────────────────────────────────────────────────
// Homepage "What Unites Us" section: four pillars, each with a full-bleed photo
// and one crisp line. Content comes from the "home" tab of the Google Sheet.
// ─────────────────────────────────────────────────────────────────────────────

export const PILLAR_DEFAULTS = {
  section_eyebrow: "Building Together",
  section_title: "Faith that connects. Prayer that unites.",
  section_subtitle:
    "Putting faith and prayer into action through biblical teaching, bridge-building, and standing against antisemitism and persecution.",
  pillar1_title: "Learning",
  pillar1_text:
    "Grounding Christians in the biblical roots of our faith and the story of the Holy Land.",
  pillar1_image: "/images/because-he-lives-tile-web.jpg",
  pillar2_title: "Building Bridges",
  pillar2_text:
    "Cultivating real friendship across cultures and communities through dialogue, travel, and shared tables.",
  pillar2_image: "/images/soup-kitchen-serving-web.jpg",
  pillar3_title: "Standing Together",
  pillar3_text:
    "Equipping believers to confront antisemitism and persecution with truth, courage, and compassion.",
  pillar3_image: "/images/jerusalem-night-worship-web.jpg",
  pillar4_title: "Prayer",
  pillar4_text:
    "Mobilizing the Church to pray for the peace of Jerusalem, all her inhabitants, and God's purposes.",
  pillar4_image: "/images/young-woman-praying-web.jpg",
  cta_label: "See what we do",
};

type PillarContent = typeof PILLAR_DEFAULTS;

export default function HomePillars({ content }: { content: PillarContent }) {
  const pillars = [1, 2, 3, 4].map((n) => ({
    title: content[`pillar${n}_title` as keyof PillarContent],
    text: content[`pillar${n}_text` as keyof PillarContent],
    image: normaliseImageUrl(content[`pillar${n}_image` as keyof PillarContent]),
  }));

  return (
    <section className="hp" aria-labelledby="hp-title">
      <div className="hp__header">
        <p className="hp__eyebrow">{content.section_eyebrow}</p>
        <h2 id="hp-title" className="hp__title">{content.section_title}</h2>
        {content.section_subtitle && (
          <p className="hp__subtitle">{content.section_subtitle}</p>
        )}
      </div>

      <div className="hp__grid">
        {pillars.map((p) => (
          <Link key={p.title} href="/what-we-do" className="hp__card">
            <img
              src={p.image}
              alt=""
              className="hp__img"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <span className="hp__shade" aria-hidden="true" />
            <span className="hp__text">
              <span className="hp__name">{p.title}</span>
              <span className="hp__line">{p.text}</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="hp__cta-wrap">
        <Link href="/what-we-do" className="hp__cta">
          {content.cta_label} <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>

      <style>{`
        .hp {
          background: #ffffff;
          color: #0a0a0a;
          padding: 1.5rem 2rem 5rem;
          font-family: var(--font-manrope), sans-serif;
        }
        .hp__header {
          max-width: 820px;
          margin: 0 auto 2.75rem;
          text-align: center;
        }
        .hp__eyebrow {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: #0038A8;
          margin: 0 0 0.8rem;
        }
        .hp__title {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(1.8rem, 3.6vw, 2.85rem);
          font-weight: 900;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          line-height: 1.12;
          margin: 0;
        }
        .hp__subtitle {
          font-size: clamp(0.95rem, 1.3vw, 1.05rem);
          font-weight: 400;
          line-height: 1.7;
          color: #555555;
          max-width: 58ch;
          margin: 1rem auto 0;
        }
        .hp__grid {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
        }
        .hp__card {
          position: relative;
          display: block;
          aspect-ratio: 3 / 4;
          max-height: 540px;
          width: 100%;
          overflow: hidden;
          border-radius: 8px;
          background: #0b1424;
          text-decoration: none;
        }
        .hp__img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s ease;
        }
        .hp__card:hover .hp__img { transform: scale(1.05); }
        .hp__shade {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(8, 14, 30, 0.86) 0%, rgba(8, 14, 30, 0.28) 48%, rgba(8, 14, 30, 0) 75%);
        }
        .hp__text {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 1.5rem 1.35rem;
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }
        .hp__name {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(1.25rem, 1.8vw, 1.65rem);
          font-weight: 900;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #ffffff;
          line-height: 1.05;
        }
        .hp__line {
          font-size: 0.86rem;
          font-weight: 400;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.88);
          max-width: 30ch;
        }
        .hp__cta-wrap { text-align: center; margin-top: 2.5rem; }
        .hp__cta {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          color: #0038A8;
          border: 1.5px solid #0038A8;
          border-radius: 2px;
          padding: 0.9rem 2.2rem;
          transition: background 0.25s, color 0.25s;
        }
        .hp__cta:hover { background: #0038A8; color: #ffffff; }

        @media (max-width: 1080px) {
          .hp__grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .hp { padding: 1rem 1.25rem 3.5rem; }
          .hp__grid { grid-template-columns: 1fr; gap: 8px; }
          .hp__card { aspect-ratio: 4 / 3; }
        }
      `}</style>
    </section>
  );
}
