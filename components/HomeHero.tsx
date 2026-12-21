"use client";

import { useEffect, useRef } from "react";
import { Playfair_Display } from "next/font/google";
import About from "@/components/About";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-hero-display",
  display: "swap",
});

// Homepage hero: photography, scroll fade into the About panel.
// Moved out of app/page.tsx so the homepage itself can load sheet content on the server.

const MOBILE_SRC = "/images/new-landing-mobile.webp";
const DESKTOP_SRC = "/images/new-landing-desktop.webp";
const ACCENT = "#ffffff";

// ── Timing & Focus Controls (0.0 = top of hero, 1.0 = scroll complete) ───
// Adjust these values to control when the About section appears:
const ABOUT_FADE_START = 0.68; // Scroll point where About starts fading in
const ABOUT_FADE_END = 0.94;   // Scroll point where About reaches full opacity

export default function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;
    let currentP = 0;
    let targetP = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const readTarget = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const raw = scrollable > 0 ? -rect.top / scrollable : 0;
      targetP = Math.min(1, Math.max(0, raw));
    };

    const applyP = (p: number) => {
      section.style.setProperty("--p", p.toFixed(4));
      section.classList.toggle("hero--engulfing", p > 0.015);
      section.classList.toggle("hero--about-on", p >= ABOUT_FADE_END * 0.95);
      window.dispatchEvent(
        new CustomEvent("about-in-view", { detail: { inView: p >= ABOUT_FADE_START } })
      );
    };

    const tick = () => {
      frame = 0;
      if (reducedMotion) {
        currentP = targetP;
        applyP(currentP);
        return;
      }
      const diff = targetP - currentP;
      if (Math.abs(diff) < 0.0005) {
        currentP = targetP;
        applyP(currentP);
        return;
      }
      currentP += diff * 0.14;
      applyP(currentP);
      frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      readTarget();
      if (!frame) frame = requestAnimationFrame(tick);
    };

    readTarget();
    currentP = targetP;
    applyP(currentP);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className={`hero ${playfair.variable}`}
      style={{ ["--p" as string]: 0 }}
    >
      <div className="hero__stage">

        {/* ── Hero Photography ─────────────────────────── */}
        <picture>
          <source media="(min-width: 768px)" srcSet={DESKTOP_SRC} />
          <img
            className="hero__image"
            src={MOBILE_SRC}
            alt="Worshippers gathered outdoors in prayer with hands raised"
            fetchPriority="high"
            decoding="async"
          />
        </picture>

        {/* ── Subtle contrast scrim for headline legibility ── */}
        <div className="hero__scrim" aria-hidden="true" />

        {/* ── White fill — covers everything as About fades in ── */}
        <div className="hero__fill" aria-hidden="true" />

        {/* ── About section component ──────────────────── */}
        <About />

        {/* ── Tagline — fades out as scroll begins ──────── */}
        <div className="hero__tagline" aria-label="Tagline">
          <p className="hero__tagline-l1">
            <span className="hidden md:inline">Encounter the God of the Bible</span>
            <span className="inline md:hidden">God of the Bible</span>
          </p>
          <p className="hero__tagline-l2">
            <mark className="hero__mark">
              <span className="hidden md:inline">Meet the people of the land</span>
              <span className="inline md:hidden">People of the land</span>
            </mark>
          </p>
        </div>

      </div>

      <style>{`
        /* ── Section ───────────────────────────────────────────────── */
        .hero {
          --accent: ${ACCENT};
          --about-start: ${ABOUT_FADE_START};
          --about-end: ${ABOUT_FADE_END};
          position: relative;
          height: 175vh;
          background: var(--accent);
        }
        .hero__stage {
          position: sticky;
          top: 0;
          height: 100vh;
          height: 100svh;
          width: 100%;
          overflow: hidden;
          isolation: isolate;
        }

        /* ── Photography ───────────────────────────────────────────── */
        .hero__image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transform: scale3d(calc(1 + var(--p) * 0.08), calc(1 + var(--p) * 0.08), 1);
          transform-origin: center center;
          will-change: transform;
        }

        /* ── Contrast scrim ────────────────────────────────────────── */
        .hero__scrim {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            to bottom,
            rgba(10, 14, 24, 0.34) 0%,
            rgba(10, 14, 24, 0.14) 28%,
            transparent 52%
          );
        }

        /* ── White fill ────────────────────────────────────────────── */
        .hero__fill {
          position: absolute;
          inset: 0;
          background: var(--accent);
          opacity: clamp(0, calc((var(--p) - 0.55) * 2.3), 1);
          will-change: opacity;
        }

        /* ── Tagline ───────────────────────────────────────────────── */
        .hero__tagline {
          position: absolute;
          inset: 0;
          z-index: 30;
          pointer-events: none;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: flex-start;
          text-align: left;
          padding: clamp(7rem, 16vh, 10rem) clamp(1.5rem, 4vw, 4rem) 2rem;
          opacity: 1;
          transform: translateY(0);
          will-change: opacity, transform, visibility;
          transition: opacity 0.25s ease-out,
                      visibility 0.25s ease-out,
                      transform 0.25s ease-out;
          animation: tagline-in 1.1s cubic-bezier(.22,.61,.36,1) both;
        }
        @keyframes tagline-in {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero__tagline-l1 {
          font-family: var(--font-hero-display), Georgia, serif;
          font-size: clamp(2rem, 4.1vw, 3.85rem);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: 0.005em;
          white-space: nowrap;
          color: rgba(255, 255, 255, 0.98);
          text-shadow: 0 2px 24px rgba(10, 14, 24, 0.55);
          margin: 0 0 0.35em;
        }
        .hero__mark {
          color: inherit;
          background: linear-gradient(transparent 58%, rgba(233, 196, 106, 0.7) 58%);
          padding: 0 0.14em;
          -webkit-box-decoration-break: clone;
          box-decoration-break: clone;
        }
        .hero__tagline-l2 {
          font-family: var(--font-manrope), sans-serif;
          font-size: clamp(0.85rem, 1.3vw, 1.12rem);
          font-weight: 600;
          line-height: 1.5;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.94);
          text-shadow: 0 2px 20px rgba(10, 14, 24, 0.6);
          margin: 0;
        }

        .hero--engulfing .hero__tagline {
          opacity: 0 !important;
          visibility: hidden !important;
          transform: translateY(-16px) !important;
          pointer-events: none !important;
        }
        .hero--engulfing .hero__tagline-l1,
        .hero--engulfing .hero__tagline-l2 {
          text-shadow: none !important;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero__tagline { animation: none; }
          .hero__image { transform: none; }
        }
        @media (max-width: 767px) {
          .hero__scrim {
            background: linear-gradient(
              to bottom,
              rgba(10, 14, 24, 0.34) 0%,
              rgba(10, 14, 24, 0.14) 28%,
              transparent 52%
            );
          }
          .hero__tagline {
            align-items: flex-start;
            justify-content: flex-start;
            text-align: left;
            padding: clamp(6.75rem, 15vh, 9rem) 1.25rem 2rem;
          }
          .hero__tagline-l1 {
            font-size: clamp(2.15rem, 9.6vw, 3.2rem);
          }
          .hero__tagline-l2 {
            font-size: clamp(0.78rem, 3.2vw, 0.98rem);
            letter-spacing: 0.2em;
          }
        }
      `}</style>
    </section>
  );
}
