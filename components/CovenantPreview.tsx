import Link from "next/link";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cp-display",
  display: "swap",
});

export default function CovenantPreview() {
  return (
    <section
      className={`cp ${playfair.variable}`}
      aria-labelledby="cp-title"
    >
      <div className="cp__inner">
        <div className="cp__media">
          <img
            src="/images/israel3-web.jpg"
            alt="Olive terraces and the old city wall beneath Jerusalem"
            className="cp__img"
            loading="lazy"
          />
        </div>

        <div className="cp__body">
          <p className="cp__kicker">Covenant · Reflection</p>
          <h2 id="cp-title" className="cp__title">
            The God Who <mark className="cp__mark">Keeps His Word</mark>
          </h2>
          <p className="cp__byline">
            By Mike Omoniyi, Director, Eagles&apos; Wings UK
          </p>
          <p className="cp__teaser">
            What does it mean to trust a God who keeps His promises? Read Mike
            Omoniyi&rsquo;s reflection on covenant, Scripture and the land.
          </p>
          <Link href="/covenant" className="cp__cta">
            Read the article <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>

      <style>{`
        .cp {
          background: #faf8f3;
          color: #14120f;
          padding: 4.5rem 2rem;
          border-top: 1px solid rgba(20, 18, 15, 0.08);
        }
        .cp__inner {
          max-width: 1120px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          align-items: center;
          gap: 3rem;
        }
        .cp__media {
          overflow: hidden;
          border-radius: 8px;
          aspect-ratio: 4 / 3;
          background: #e8e2d5;
        }
        .cp__img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .cp__body {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .cp__kicker {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: #0038A8;
          margin: 0 0 0.75rem;
        }
        .cp__title {
          font-family: var(--font-cp-display), Georgia, serif;
          font-size: clamp(1.85rem, 3.2vw, 2.75rem);
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.01em;
          color: #14120f;
          margin: 0 0 0.65rem;
        }
        .cp__mark {
          color: inherit;
          background: linear-gradient(transparent 58%, rgba(233, 196, 106, 0.6) 58%);
          padding: 0 0.12em;
          -webkit-box-decoration-break: clone;
          box-decoration-break: clone;
        }
        .cp__byline {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          color: #6b5845;
          margin: 0 0 1.15rem;
        }
        .cp__teaser {
          font-family: var(--font-manrope), sans-serif;
          font-size: clamp(0.95rem, 1.2vw, 1.05rem);
          font-weight: 400;
          line-height: 1.75;
          color: #3d372e;
          max-width: 52ch;
          margin: 0 0 1.75rem;
        }
        .cp__cta {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          text-decoration: none;
          color: #ffffff;
          background: #0038A8;
          border: 1.5px solid #0038A8;
          border-radius: 2px;
          padding: 0.8rem 1.65rem;
          transition: background 0.25s, color 0.25s;
        }
        .cp__cta:hover {
          background: transparent;
          color: #0038A8;
        }

        @media (max-width: 820px) {
          .cp {
            padding: 3.5rem 1.25rem;
          }
          .cp__inner {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }
        }
      `}</style>
    </section>
  );
}
