"use client";

import { useEffect, useState } from "react";
import type { MediaItem } from "@/lib/media";

interface MediaGalleryProps {
  videos: MediaItem[];
  images: MediaItem[];
  videosHeading?: string;
  videosEmpty?: string;
  photosHeading?: string;
  photosEmpty?: string;
}

// Videos first, then photos. Each tile shows its name in a translucent bar on
// hover/focus (always faintly visible on touch screens). Clicking opens a viewer.
export default function MediaGallery({
  videos,
  images,
  videosHeading = "Videos",
  videosEmpty = "",
  photosHeading = "Photos",
  photosEmpty = "",
}: MediaGalleryProps) {
  const [open, setOpen] = useState<MediaItem | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const handleClick = (item: MediaItem) => {
    // A video we can't embed just opens its own page
    if (item.kind === "video" && !item.embed) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }
    setOpen(item);
  };

  const tile = (item: MediaItem, i: number) => (
    <button
      key={`${item.href}-${i}`}
      type="button"
      className={`mg__tile mg__tile--${item.kind}`}
      onClick={() => handleClick(item)}
      aria-label={item.kind === "video" ? `Play video: ${item.title}` : `View photo: ${item.title}`}
    >
      {item.thumb ? (
        <img src={item.thumb} alt={item.title} loading="lazy" referrerPolicy="no-referrer" className="mg__img" />
      ) : (
        <span className="mg__placeholder" aria-hidden="true" />
      )}
      {item.kind === "video" && (
        <span className="mg__play" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
        </span>
      )}
      {item.title && <span className="mg__label">{item.title}</span>}
    </button>
  );

  return (
    <div className="mg">
      {(videos.length > 0 || videosEmpty) && (
        <section className="mg__section" aria-label={videosHeading}>
          <h2 className="mg__heading">{videosHeading}</h2>
          {videos.length > 0 ? (
            <div className="mg__grid mg__grid--video">{videos.map(tile)}</div>
          ) : (
            <p className="mg__empty">{videosEmpty}</p>
          )}
        </section>
      )}

      {(images.length > 0 || photosEmpty) && (
        <section className="mg__section" aria-label={photosHeading}>
          <h2 className="mg__heading">{photosHeading}</h2>
          {images.length > 0 ? (
            <div className="mg__grid mg__grid--image">{images.map(tile)}</div>
          ) : (
            <p className="mg__empty">{photosEmpty}</p>
          )}
        </section>
      )}

      {open && (
        <div
          className="mg__modal"
          role="dialog"
          aria-modal="true"
          aria-label={open.title || "Media viewer"}
          onClick={() => setOpen(null)}
        >
          <button type="button" className="mg__close" aria-label="Close" onClick={() => setOpen(null)}>
            &times;
          </button>
          <div className="mg__stage" onClick={(e) => e.stopPropagation()}>
            {open.kind === "video" && open.embed ? (
              <iframe
                src={open.embed}
                title={open.title || "Video"}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="mg__frame"
              />
            ) : (
              <img src={open.full || open.thumb} alt={open.title} className="mg__full" />
            )}
            {open.title && <p className="mg__caption">{open.title}</p>}
          </div>
        </div>
      )}

      <style>{`
        .mg__section { max-width: 1280px; margin: 0 auto; padding: 0 2rem 4rem; }
        .mg__heading {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(1.3rem, 2.4vw, 1.8rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          margin: 0 0 1.5rem;
        }
        .mg__grid { display: grid; gap: 6px; }
        .mg__empty {
          margin: 0;
          padding: 1.5rem 0;
          color: #666666;
          font-size: 0.95rem;
        }
        .mg__grid--video { grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); }
        /* Photos keep their own aspect ratio: masonry columns, no cropping */
        .mg__grid--image { display: block; column-width: 260px; column-gap: 6px; }

        .mg__tile {
          position: relative;
          display: block;
          width: 100%;
          padding: 0;
          border: none;
          cursor: pointer;
          overflow: hidden;
          border-radius: 8px;
          background: #0b1424;
          transition: transform 0.3s cubic-bezier(0.22, 0.61, 0.36, 1), box-shadow 0.3s ease;
        }
        /* Pops forward as if lifting out of the screen */
        .mg__tile:hover,
        .mg__tile:active,
        .mg__tile:focus-visible {
          transform: scale(1.1);
          z-index: 5;
          box-shadow: 0 4px 10px rgba(10, 14, 28, 0.12), 0 16px 36px rgba(10, 14, 28, 0.18);
        }
        .mg__tile--video { aspect-ratio: 16 / 9; }
        .mg__tile--image { margin-bottom: 6px; break-inside: avoid; min-height: 120px; }
        .mg__img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }
        .mg__tile--image .mg__img { height: auto; }
        .mg__placeholder { position: absolute; inset: 0; background: #1b2740; }

        .mg__play {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 56px;
          height: 56px;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.85);
          color: #0038A8;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.25);
          transition: transform 0.25s ease, background 0.2s ease;
        }
        .mg__play svg { width: 24px; height: 24px; fill: currentColor; margin-left: 3px; }
        .mg__tile:hover .mg__play { transform: translate(-50%, -50%) scale(1.08); background: #ffffff; }

        /* Translucent name label: shows on hover or keyboard focus */
        .mg__label {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          isolation: isolate;
          padding: 1.9rem 0.9rem 0.65rem;
          text-align: left;
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.03em;
          color: #ffffff;
          opacity: 0;
          transform: translateY(4px);
          transition: opacity 0.25s ease, transform 0.25s ease;
        }
        /* Haze behind the text: dark and blurred at the bottom, blending out to nothing at the top */
        .mg__label::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(to top, rgba(10, 14, 28, 0.62) 0%, rgba(10, 14, 28, 0.3) 55%, rgba(10, 14, 28, 0) 100%);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          -webkit-mask-image: linear-gradient(to top, #000 35%, transparent 100%);
          mask-image: linear-gradient(to top, #000 35%, transparent 100%);
        }
        .mg__tile:hover .mg__label,
        .mg__tile:focus-visible .mg__label { opacity: 1; transform: translateY(0); }
        .mg__tile:focus-visible { outline: 2px solid #0038A8; outline-offset: 2px; }
        /* No hover on touch screens, so keep the name faintly visible */
        @media (hover: none) { .mg__label { opacity: 0.85; transform: none; } }

        /* Viewer */
        .mg__modal {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: rgba(6, 10, 22, 0.88);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 3rem 1.5rem;
        }
        .mg__close {
          position: absolute;
          top: 0.9rem;
          right: 1.4rem;
          background: none;
          border: none;
          color: #ffffff;
          font-size: 2.4rem;
          line-height: 1;
          cursor: pointer;
          opacity: 0.8;
        }
        .mg__close:hover { opacity: 1; }
        .mg__stage {
          position: relative;
          width: min(1100px, 100%);
          max-height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .mg__frame { width: 100%; aspect-ratio: 16 / 9; border: none; border-radius: 8px; background: #000; }
        .mg__full { max-width: 100%; max-height: 80vh; object-fit: contain; display: block; border-radius: 8px; }
        .mg__caption {
          margin: 0.9rem 0 0;
          padding: 0.45rem 0.9rem;
          font-size: 0.85rem;
          color: #ffffff;
          background: rgba(255, 255, 255, 0.14);
          border-radius: 2px;
        }

        @media (max-width: 760px) {
          .mg__section { padding: 0 1.25rem 3rem; }
          .mg__grid--video { grid-template-columns: 1fr; }
          .mg__grid--image { column-count: 2; column-width: auto; }
        }
      `}</style>
    </div>
  );
}
