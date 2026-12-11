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

// Homepage hero: painting, holy-light scroll effect, and the About panel that fades in.
// Moved out of app/page.tsx so the homepage itself can load sheet content on the server.

const MOBILE_SRC = "/images/hero-2-mobile.png";
const DESKTOP_SRC = "/images/hero-2-desktop.png";
const ACCENT = "#ffffff";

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

        /* ── Painting ──────────────────────────────────────────────── */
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

        /* ── Ambient glow ──────────────────────────────────────────── */
        .hero__ambient {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse 68% 48% at 100% -4%,
            rgba(255, 255, 255, 1) 0%,
            rgba(255, 255, 255, 0.55) 45%,
            transparent 100%
          );
          mix-blend-mode: screen;
          pointer-events: none;
        }

        /* ── Conical spotlight ─────────────────────────────────────── */
        /* GPU-composited scale3d + opacity from top-right corner.    */

        .hero__cone-halo {
          position: absolute;
          inset: 0;
          transform-origin: 100% 0%;
          transform: scale3d(calc(0.45 + var(--p) * 1.45), calc(0.65 + var(--p) * 0.85), 1);
          background: radial-gradient(
            ellipse 72% 92% at 100% 0%,
            rgba(255, 255, 255, 0.94) 0%,
            rgba(255, 255, 255, 0.58) 36%,
            rgba(255, 255, 255, 0.24) 64%,
            transparent 88%
          );
          mix-blend-mode: screen;
          opacity: calc(0.75 + var(--p) * 0.25);
          pointer-events: none;
          will-change: transform, opacity;
        }

        .hero__cone {
          position: absolute;
          inset: 0;
          transform-origin: 100% 0%;
          transform: scale3d(calc(0.35 + var(--p) * 1.5), calc(0.55 + var(--p) * 0.95), 1);
          background: radial-gradient(
            ellipse 60% 85% at 100% 0%,
            rgba(255, 255, 255, 1)    0%,
            rgba(255, 255, 255, 0.92) 22%,
            rgba(255, 255, 255, 0.55) 48%,
            rgba(255, 255, 255, 0.22) 70%,
            transparent 90%
          );
          mix-blend-mode: screen;
          opacity: calc(0.85 + var(--p) * 0.15);
          pointer-events: none;
          will-change: transform, opacity;
        }

        /* ── Bokeh ─────────────────────────────────────────────────── */
        .hero__bokeh {
          position: absolute;
          inset: 0;
          pointer-events: none;
          mix-blend-mode: screen;
          opacity: clamp(0, calc(0.38 + var(--p) * 1.4), 1);
        }
        .hero__orb {
          position: absolute;
          top: 0;
          margin-top: calc(var(--travel) * -0.5vh);
          transform:
            translate3d(0, calc(var(--p) * var(--travel) * 1vh), 0)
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
            rgba(255,255,255,calc(var(--alpha) + 0.25)) 0%,
            rgba(255,255,255,var(--alpha)) 45%,
            rgba(255,252,240,calc(var(--alpha) * 0.35)) 70%,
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
          align-items: flex-end;
          justify-content: center;
          text-align: right;
          padding: 72px clamp(1rem, 2.2vw, 2.25rem) 14vh;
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
          font-size: clamp(2rem, 4.4vw, 4.1rem);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: 0.005em;
          white-space: nowrap;
          color: rgba(255, 255, 255, 0.98);
          text-shadow:
            0 2px 24px rgba(45, 25, 5, 0.6),
            0 0 60px rgba(243, 207, 114, 0.28);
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
          font-size: clamp(0.85rem, 1.35vw, 1.15rem);
          font-weight: 600;
          line-height: 1.5;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.92);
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
          .hero__tagline {
            align-items: center;
            text-align: center;
            padding: 72px 1rem 16vh;
          }
          .hero__tagline-l1 {
            font-size: clamp(2.35rem, 10.2vw, 3.4rem);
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
