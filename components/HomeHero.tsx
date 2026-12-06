"use client";

import { useEffect, useRef } from "react";
import About from "@/components/About";

// Homepage hero: painting, holy-light scroll effect, and the About panel that fades in.
// Moved out of app/page.tsx so the homepage itself can load sheet content on the server.

const MOBILE_SRC = "/images/hero-2-mobile.png";
const DESKTOP_SRC = "/images/hero-2-desktop.png";
const ACCENT = "#f7f1e6";

// ── Timing & Focus Controls (0.0 = top of hero, 1.0 = scroll complete) ───
// Adjust these values to control when the About section appears:
const ABOUT_FADE_START = 0.68; // Scroll point where About starts fading in
const ABOUT_FADE_END = 0.94;   // Scroll point where About reaches full opacity

const ORBS = [
  { x: 50, size: 90, travel: 95, grow: 1.6, blur: 8, alpha: 0.45, float: 8 },
  { x: 64, size: 120, travel: 85, grow: 1.9, blur: 12, alpha: 0.35, float: 9 },
  { x: 80, size: 280, travel: 50, grow: 2.8, blur: 32, alpha: 0.30, float: 16 },
  { x: 88, size: 70, travel: 105, grow: 1.5, blur: 6, alpha: 0.50, float: 7 },
  { x: 94, size: 110, travel: 90, grow: 1.8, blur: 10, alpha: 0.38, float: 10 },
];

export default function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const raw = scrollable > 0 ? -rect.top / scrollable : 0;
      const p = Math.min(1, Math.max(0, raw));

      // Cheap CSS write — no React re-render on every scroll frame
      section.style.setProperty("--p", p.toFixed(4));

      // As soon as the light starts engulfing (any scroll > 0.02), instantly drop text shadow
      section.classList.toggle("hero--engulfing", p > 0.02);
      // As soon as the light starts engulfing (any scroll > 0.015), text disappears completely
      section.classList.toggle("hero--engulfing", p > 0.015);

      // Enable pointer events on About once it reaches view
      section.classList.toggle("hero--about-on", p >= ABOUT_FADE_END * 0.95);

      // Notify Navbar to update color only when About comes into focus
      window.dispatchEvent(
        new CustomEvent("about-in-view", { detail: { inView: p >= ABOUT_FADE_START } })
      );
    };

    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };

    update();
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
      className="hero"
      style={{ ["--p" as string]: 0 }}
    >
      <div className="hero__stage">

        {/* ── Painting ─────────────────────────────────── */}
        <picture>
          <source media="(min-width: 768px)" srcSet={DESKTOP_SRC} />
          <img
            className="hero__image"
            src={MOBILE_SRC}
            alt="Jesus standing among listeners on a hillside above a lake, arms open"
            fetchPriority="high"
            decoding="async"
          />
        </picture>

        {/* ── Soft ambient glow at the light source ────── */}
        <div className="hero__ambient" aria-hidden="true" />

        {/* ── Conical spotlight — soft outer halo ──────── */}
        <div className="hero__cone-halo" aria-hidden="true" />

        {/* ── Conical spotlight — main beam ────────────── */}
        <div className="hero__cone" aria-hidden="true" />

        {/* ── Bokeh orbs ───────────────────────────────── */}
        <div className="hero__bokeh" aria-hidden="true">
          {ORBS.map((o, i) => (
            <span
              key={i}
              className="hero__orb"
              style={{
                left: `${o.x}%`,
                width: o.size,
                height: o.size,
                ["--travel" as string]: o.travel,
                ["--grow" as string]: o.grow,
                ["--alpha" as string]: o.alpha,
                ["--blur" as string]: `${o.blur}px`,
                ["--float" as string]: `${o.float}s`,
                ["--delay" as string]: `${-i * 1.3}s`,
              }}
            >
              <i />
            </span>
          ))}
        </div>

        {/* ── Parchment fill — covers everything at p=1 ── */}
        <div className="hero__fill" aria-hidden="true" />

        {/* ── About section component (fades in as light completes) ── */}
        <About />

        {/* ── Tagline — fades out as scroll begins ──────── */}
        <div className="hero__tagline" aria-label="Tagline">
          <p className="hero__tagline-l1">
            <span className="hidden md:inline">Encounter the God of the Bible.</span>
            <span className="inline md:hidden">God of the Bible</span>
          </p>
          <p className="hero__tagline-l2">
            <span className="hidden md:inline">Meet the people of the land.</span>
            <span className="inline md:hidden">People of the land</span>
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

        /* ── Painting ──────────────────────────────────────────────── */
        .hero__image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transform: scale(calc(1 + var(--p) * 0.1));
          transform-origin: center center;
          filter: brightness(calc(1 + var(--p) * 0.22)) saturate(calc(1 - var(--p) * 0.3));
          will-change: filter, transform;
        }

        /* ── Ambient glow ──────────────────────────────────────────── */
        .hero__ambient {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse 64% 44% at 100% -4%,
            rgba(255, 252, 230, 0.95) 0%,
            transparent 100%
          );
          mix-blend-mode: screen;
          pointer-events: none;
        }

        /* ── Conical spotlight ─────────────────────────────────────── */
        /* No clip-path. Shape + soft edges come entirely from the     */
        /* radial-gradient ellipse. Rx grows with --p.                 */

        .hero__cone-halo {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse calc(30% + var(--p) * 130%) 155% at 100% -5%,
            rgba(255, 252, 215, 0.88)  0%,
            rgba(251, 231, 166, 0.48) 32%,
            rgba(247, 241, 230, 0.24) 62%,
            transparent 84%
          );
          mix-blend-mode: screen;
          filter: blur(28px);
          opacity: calc(0.7 + var(--p) * 0.3);
          will-change: opacity;
        }

        .hero__cone {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse calc(20% + var(--p) * 125%) 145% at 100% -5%,
            rgba(255, 255, 255, 1)     0%,
            rgba(255, 252, 230, 0.88) 16%,
            rgba(252, 237, 180, 0.62) 38%,
            rgba(248, 230, 158, 0.30) 58%,
            transparent 78%
          );
          mix-blend-mode: screen;
          filter: blur(10px);
          opacity: calc(0.78 + var(--p) * 0.22);
          will-change: opacity;
        }

        /* ── Bokeh ─────────────────────────────────────────────────── */
        .hero__bokeh {
          position: absolute;
          inset: 0;
          pointer-events: none;
          mix-blend-mode: screen;
          opacity: clamp(0, calc(0.32 + var(--p) * 1.5), 0.95);
        }
        .hero__orb {
          position: absolute;
          top: 0;
          margin-top: calc(var(--travel) * -0.5vh);
          transform:
            translateY(calc(var(--p) * var(--travel) * 1vh))
            scale(calc(0.6 + var(--p) * var(--grow)));
          will-change: transform;
        }
        .hero__orb i {
          display: block;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(255,248,220,calc(var(--alpha) + 0.1)) 0%,
            rgba(251,231,166,var(--alpha)) 45%,
            rgba(243,207,114,calc(var(--alpha) * 0.35)) 70%,
            transparent 100%
          );
          filter: blur(var(--blur));
          animation: hero-float var(--float) ease-in-out var(--delay) infinite alternate;
        }
        @keyframes hero-float {
          from { transform: translate3d(-14px, -10px, 0); }
          to   { transform: translate3d( 14px,  12px, 0); }
        }

        /* ── Parchment fill ────────────────────────────────────────── */
        .hero__fill {
          position: absolute;
          inset: 0;
          background: var(--accent);
          opacity: clamp(0, calc((var(--p) - 0.60) * 2.5), 1);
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
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 0 1.5rem;
          padding-bottom: 22vh;
          opacity: 1;
          transform: translateY(0);
          will-change: opacity, transform;
          transition: opacity 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                      transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          animation: tagline-in 1.1s cubic-bezier(.22,.61,.36,1) both;
          will-change: opacity, transform, visibility;
          transition: opacity 0.25s ease-out,
                      visibility 0.25s ease-out,
                      transform 0.25s ease-out;
          animation: tagline-in 1.1s cubic-bezier(.22,.61,.36,1);
        }
        @keyframes tagline-in {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero__tagline-l1 {
          font-family: var(--font-primary), 'Trajan Pro', 'Times New Roman', serif;
          font-size: clamp(1.35rem, 3.4vw, 2.95rem);
          font-weight: 900;
          line-height: 1.2;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          white-space: nowrap;
          color: rgba(255, 255, 255, 0.96);
          text-shadow:
            0 2px 24px rgba(60, 35, 5, 0.55),
            0 0  60px rgba(243, 207, 114, 0.25);
          margin: 0 0 0.45em;
        }
        .hero__tagline-l2 {
          font-family: var(--font-manrope), sans-serif;
          font-size: clamp(1rem, 2.4vw, 1.5rem);
          font-weight: 500;
          line-height: 1.6;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.9);
          text-shadow:
            0 2px 20px rgba(45, 25, 5, 0.65),
            0 0 36px rgba(243, 207, 114, 0.25);
          margin: 0;
        }

        /* When light starts engulfing: instantly drop shadows and fade text out */
        /* When light comes in: text and shadows disappear completely */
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
          .hero__orb i  { animation: none; }
          .hero__tagline { animation: none; }
          .hero__image { transform: none; }
        }
        @media (max-width: 767px) {
          .hero__orb { scale: 0.7; }
          .hero__tagline-l1 {
            font-size: clamp(1.5rem, 6.5vw, 2.3rem);
          }
        }
      `}</style>
    </section>
  );
}
