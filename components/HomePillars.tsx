import Link from "next/link";

// ─────────────────────────────────────────────────────────────────────────────
// Homepage "What We Do" section: three things the organisation does, each with a
// large photo and one line. Content comes from the "home" tab of the Google Sheet.
// ─────────────────────────────────────────────────────────────────────────────

export const PILLAR_DEFAULTS = {
  section_eyebrow: "What We Do",
  section_title: "Three things we give ourselves to",
  pillar1_title: "Educate",
  pillar1_text: "Grounding leaders in Scripture, on the land where it was written.",
  pillar1_image: "/images/our-story-web.jpg",
  pillar2_title: "Mobilize",
  pillar2_text: "Taking church leaders and young adults to walk the land of the Bible.",
  pillar2_image: "/images/visit-israel2-web.jpg",
  // Third pillar not yet confirmed by the client; edit in the sheet
  pillar3_title: "Encourage",
  pillar3_text: "Walking alongside church leaders in every season, in prayer and in person.",
  pillar3_image: "/images/visit-youth4-web.jpg",
  cta_label: "See what we do",
};

type PillarContent = typeof PILLAR_DEFAULTS;

export default function HomePillars({ content }: { content: PillarContent }) {
  const pillars = [1, 2, 3].map((n) => ({
    title: content[`pillar${n}_title` as keyof PillarContent],
    text: content[`pillar${n}_text` as keyof PillarContent],
    image: content[`pillar${n}_image` as keyof PillarContent],
  }));

  return (
    <section className="hp" aria-labelledby="hp-title">
      <div className="hp__header">
        <p className="hp__eyebrow">{content.section_eyebrow}</p>
        <h2 id="hp-title" className="hp__title">{content.section_title}</h2>
      </div>

      <div className="hp__grid">
        {pillars.map((p) => (
          <Link key={p.title} href="/what-we-do" className="hp__card">
            <img src={p.image} alt="" className="hp__img" loading="lazy" />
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
          padding: 6rem 2rem 5rem;
          font-family: var(--font-manrope), sans-serif;
        }
        .hp__header {
          max-width: 1280px;
          margin: 0 auto 2.5rem;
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
          font-size: clamp(1.8rem, 3.8vw, 3rem);
          font-weight: 900;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          line-height: 1.1;
          margin: 0;
        }
        .hp__grid {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }
        .hp__card {
          position: relative;
          display: block;
          aspect-ratio: 3 / 4;
          max-height: 600px;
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
          background: linear-gradient(to top, rgba(8, 14, 30, 0.82) 0%, rgba(8, 14, 30, 0.25) 45%, rgba(8, 14, 30, 0) 70%);
        }
        .hp__text {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 1.75rem 1.6rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .hp__name {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(1.6rem, 2.6vw, 2.3rem);
          font-weight: 900;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #ffffff;
          line-height: 1;
        }
        .hp__line {
          font-size: 0.92rem;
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

        @media (max-width: 860px) {
          .hp { padding: 4rem 1.25rem 3.5rem; }
          .hp__grid { grid-template-columns: 1fr; gap: 8px; }
          .hp__card { aspect-ratio: 4 / 3; }
        }
      `}</style>
    </section>
  );
}
