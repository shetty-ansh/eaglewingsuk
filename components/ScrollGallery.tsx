"use client";

import { useRef } from "react";

export interface GalleryItem {
  src: string;
  alt: string;
}

// Horizontally scrollable photo strip with subtle arrows that appear on hover.
export default function ScrollGallery({ items }: { items: GalleryItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="sg">
      <div className="sg__track" ref={trackRef}>
        {items.map((item) => (
          <div key={item.src} className="sg__item">
            <img src={item.src} alt={item.alt} loading="lazy" referrerPolicy="no-referrer" />
          </div>
        ))}
      </div>

      <button
        type="button"
        className="sg__arrow sg__arrow--prev"
        onClick={() => scrollByPage(-1)}
        aria-label="Previous photos"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
      </button>
      <button
        type="button"
        className="sg__arrow sg__arrow--next"
        onClick={() => scrollByPage(1)}
        aria-label="Next photos"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
      </button>

      <style>{`
        .sg {
          position: relative;
        }
        .sg__track {
          display: flex;
          gap: 4px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }
        .sg__track::-webkit-scrollbar { display: none; }
        .sg__item {
          flex: 0 0 min(44vw, 520px);
          height: 42vh;
          min-height: 280px;
          max-height: 440px;
          scroll-snap-align: start;
          overflow: hidden;
          background: #0b1424;
        }
        .sg__item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }
        .sg__item:hover img { transform: scale(1.03); }

        .sg__arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: none;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.82);
          color: #0038A8;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.18);
          cursor: pointer;
          opacity: 0;
          transition: opacity 0.3s ease, background 0.2s ease;
        }
        .sg:hover .sg__arrow,
        .sg:focus-within .sg__arrow { opacity: 0.9; }
        .sg__arrow:hover { background: #ffffff; opacity: 1; }
        .sg__arrow svg {
          width: 20px;
          height: 20px;
          fill: none;
          stroke: currentColor;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .sg__arrow--prev { left: 14px; }
        .sg__arrow--next { right: 14px; }

        /* Touch screens have no hover, so keep the arrows faintly visible */
        @media (hover: none) {
          .sg__arrow { opacity: 0.6; }
        }
        @media (max-width: 580px) {
          .sg__item {
            flex-basis: 78vw;
            height: 34vh;
            min-height: 220px;
          }
          .sg__arrow { width: 36px; height: 36px; }
        }
      `}</style>
    </div>
  );
}
