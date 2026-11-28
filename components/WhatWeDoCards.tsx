"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// TYPES — mirrors the shape you'll receive from your spreadsheet later
// ─────────────────────────────────────────────────────────────────────────────
export interface ServiceCard {
  id: string;        // e.g. "01"
  heading: string;
  body: string;
  imageUrl?: string; // present only on the featured (first) card
  linkHref?: string;
}

interface WhatWeDoCardsProps {
  cards: ServiceCard[];
}

// ─────────────────────────────────────────────────────────────────────────────

export default function WhatWeDoCards({ cards }: WhatWeDoCardsProps) {
  const railRef = useRef<HTMLDivElement>(null);

  const SCROLL_AMOUNT = 380;

  const scroll = (dir: "left" | "right") => {
    railRef.current?.scrollBy({
      left: dir === "right" ? SCROLL_AMOUNT : -SCROLL_AMOUNT,
      behavior: "smooth",
    });
  };

  return (
    <div className="wwd-scroll-root">

      {/* ── Subtle see-through carousel arrows (middle left/right) ── */}
      <button
        onClick={() => scroll("left")}
        aria-label="Scroll left"
        className="wwd-carousel-arrow wwd-carousel-arrow--left"
      >
        <ChevronLeft className="wwd-carousel-arrow__icon" />
      </button>

      <button
        onClick={() => scroll("right")}
        aria-label="Scroll right"
        className="wwd-carousel-arrow wwd-carousel-arrow--right"
      >
        <ChevronRight className="wwd-carousel-arrow__icon" />
      </button>

      {/* ── Scrollable rail ─────────────────────────────────── */}
      <div className="wwd-rail" ref={railRef}>
        {cards.map((card, i) => {
          const isFeatured = i === 0 && Boolean(card.imageUrl);
          return (
            <div
              key={card.id}
              className={`wwd-card${isFeatured ? " wwd-card--featured" : ""}`}
            >
              {/* Featured image block */}
              {isFeatured && card.imageUrl && (
                <div className="wwd-card__img-wrap">
                  <Image
                    src={card.imageUrl}
                    alt={card.heading}
                    fill
                    className="wwd-card__img"
                    sizes="360px"
                    priority
                  />
                  <div className="wwd-card__img-overlay" aria-hidden="true" />
                  <span className="wwd-card__img-label">{card.heading}</span>
                </div>
              )}

              {/* Card body */}
              <div className="wwd-card__body">
                <span className="wwd-card__num">{card.id}</span>

                {!isFeatured && (
                  <h3 className="wwd-card__heading">{card.heading}</h3>
                )}

                <span className="wwd-card__rule" aria-hidden="true" />

                <p className="wwd-card__text">{card.body}</p>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        /* ── Root ───────────────────────────────────────────────── */
        .wwd-scroll-root {
          position: relative;
          width: 100%;
        }

        /* ── Scrollable rail ─────────────────────────────────── */
        .wwd-rail {
          display: flex;
          flex-direction: row;
          gap: 0;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          border-top: 1px solid rgba(0, 56, 168, 0.15);
        }
        .wwd-rail::-webkit-scrollbar { display: none; }

        /* ── Card ────────────────────────────────────────────── */
        .wwd-card {
          flex: 0 0 320px;
          min-width: 320px;
          display: flex;
          flex-direction: column;
          border-right: 1px solid rgba(0, 56, 168, 0.15);
          scroll-snap-align: start;
          background: #ffffff;
          transition: background 0.2s;
        }
        .wwd-card:hover {
          background: #f8f9ff;
        }
        .wwd-card--featured {
          flex: 0 0 360px;
          min-width: 360px;
        }

        /* Featured image */
        .wwd-card__img-wrap {
          position: relative;
          width: 100%;
          height: 220px;
          overflow: hidden;
          flex-shrink: 0;
          background: #e8ecf5;
        }
        .wwd-card__img {
          object-fit: cover;
          object-position: center;
          transition: transform 0.6s ease;
        }
        .wwd-card:hover .wwd-card__img {
          transform: scale(1.04);
        }
        .wwd-card__img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,10,40,0.6) 0%, transparent 55%);
        }
        .wwd-card__img-label {
          position: absolute;
          bottom: 1rem;
          left: 1.25rem;
          right: 1.25rem;
          font-family: var(--font-primary), serif;
          font-size: 1.2rem;
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #ffffff;
          line-height: 1.25;
        }

        /* Card body */
        .wwd-card__body {
          padding: 1.75rem 1.5rem 2rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .wwd-card__num {
          font-family: var(--font-primary), serif;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: #0038A8;
          display: block;
          margin-bottom: 0.6rem;
        }

        .wwd-card__heading {
          font-family: var(--font-primary), serif;
          font-size: clamp(0.95rem, 1.4vw, 1.2rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          line-height: 1.3;
          margin: 0 0 1rem;
        }

        .wwd-card__rule {
          display: block;
          width: 2.5rem;
          height: 1.5px;
          background: #0038A8;
          margin-bottom: 1rem;
          flex-shrink: 0;
        }

        .wwd-card__text {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.84rem;
          font-weight: 300;
          line-height: 1.85;
          letter-spacing: 0.03em;
          color: #444444;
          margin: 0;
          flex: 1;
        }

        /* ── Subtle see-through carousel arrows ──────────────── */
        .wwd-carousel-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          width: 2.75rem;
          height: 2.75rem;
          border-radius: 9999px;
          border: 1px solid rgba(0, 56, 168, 0.16);
          background: rgba(255, 255, 255, 0.55);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: rgba(0, 56, 168, 0.65);
          transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.2s;
        }
        .wwd-carousel-arrow--left {
          left: 0.75rem;
        }
        .wwd-carousel-arrow--right {
          right: 0.75rem;
        }
        .wwd-carousel-arrow:hover {
          background: rgba(255, 255, 255, 0.9);
          border-color: rgba(0, 56, 168, 0.4);
          color: #0038A8;
          transform: translateY(-50%) scale(1.06);
        }
        .wwd-carousel-arrow__icon {
          width: 1.2rem;
          height: 1.2rem;
        }

        /* ── Mobile ─────────────────────────────────────────── */
        @media (max-width: 640px) {
          .wwd-carousel-arrow {
            width: 2.25rem;
            height: 2.25rem;
          }
          .wwd-carousel-arrow--left {
            left: 0.5rem;
          }
          .wwd-carousel-arrow--right {
            right: 0.5rem;
          }
          .wwd-card {
            flex: 0 0 82vw;
            min-width: 82vw;
          }
          .wwd-card--featured {
            flex: 0 0 88vw;
            min-width: 88vw;
          }
          .wwd-card__img-wrap {
            height: 180px;
          }
          .wwd-card__body {
            padding: 1.25rem 1.1rem 1rem;
          }
        }
      `}</style>
    </div>
  );
}
