"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { SubtleDitherBg } from "@/components/ui/subtle-dither-bg";
import DonateButton from "@/components/DonateButton";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "What We Do", href: "/what-we-do" },
  { label: "Covenant", href: "/covenant" },
  { label: "Visit Israel", href: "/visit-israel" },
  { label: "Events", href: "/events" },
  { label: "Media", href: "/media" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [homeScrolled, setHomeScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // On subpages (like /about), navbar text is always dark/black.
  // On the home page, it changes dynamically when the About section comes into focus.
  const isScrolled = !isHome || homeScrolled;
  const isDarkText = isScrolled || menuOpen;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!isHome) return;
    const handleAboutInView = (e: Event) => {
      const customEvent = e as CustomEvent<{ inView: boolean }>;
      setHomeScrolled(customEvent.detail.inView);
    };
    window.addEventListener("about-in-view", handleAboutInView);
    return () => window.removeEventListener("about-in-view", handleAboutInView);
  }, [isHome]);

  return (
    <>
      {/* ── Header ───────────────────────────────────────────────────── */}
      <header
        role="banner"
        className="fixed inset-x-0 top-0 z-[100] h-[72px] bg-transparent border-b border-transparent"
      >
        <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 min-[901px]:px-8 flex items-center gap-3 min-[901px]:gap-8">

          {/* Logo */}
          <Link
            href="/"
            aria-label="Eagles Wings UK — home"
            className="shrink-0 mr-auto no-underline"
          >
            <span
              className={[
                "font-[family-name:var(--font-primary)] font-[900] tracking-[0.08em] sm:tracking-[0.12em] uppercase leading-none whitespace-nowrap",
                isHome
                  ? "text-[1.08rem] sm:text-[1.35rem] min-[901px]:text-[2.15rem]"
                  : "text-[0.88rem] sm:text-[1.15rem] min-[901px]:text-[1.7rem]",
                "transition-[color,text-shadow] duration-[400ms]",
                isDarkText
                  ? "text-black [text-shadow:none]"
                  : "text-black min-[901px]:text-white [text-shadow:0_1px_10px_rgba(255,255,255,0.65)] min-[901px]:[text-shadow:0_1px_10px_rgba(0,0,0,0.45),0_2px_22px_rgba(0,0,0,0.22)]",
              ].join(" ")}
            >
              Eagles Wings UK
            </span>
          </Link>

          {/* Desktop nav links – hidden below 900 px */}
          <nav
            className={[
              "hidden min-[901px]:flex items-center gap-0.5 transition-all duration-300",
              isScrolled
                ? ""
                : "bg-[radial-gradient(closest-side,rgba(0,0,0,0.16),transparent)]",
            ].join(" ")}
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className={[
                  "relative group no-underline",
                  "font-[family-name:var(--font-manrope)] text-[0.72rem] font-medium tracking-[0.13em] uppercase",
                  "px-3 py-1.5 transition-[color,text-shadow] duration-300",
                  isScrolled
                    ? "text-black hover:text-black/70 [text-shadow:none]"
                    : "text-white/95 hover:text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.5),0_0_18px_rgba(0,0,0,0.25)]",
                ].join(" ")}
              >
                {label}
                {/* Grow-from-centre underline on hover */}
                <span
                  className={[
                    "absolute bottom-[-1px] left-3 right-3 h-px scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center",
                    isScrolled ? "bg-black" : "bg-[#e6b96a]",
                  ].join(" ")}
                />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">

            {/* Donate button */}
            <DonateButton
              className={[
                "cursor-pointer no-underline font-[family-name:var(--font-manrope)] text-[0.65rem] sm:text-[0.72rem] font-semibold tracking-[0.12em] sm:tracking-[0.16em] uppercase",
                "px-3 py-[0.38rem] sm:px-5 sm:py-[0.45rem] rounded-sm border-[1.5px]",
                "transition-[background,border-color,color,box-shadow] duration-300",
                isDarkText
                  ? "text-black border-black bg-transparent hover:bg-black hover:text-white"
                  : [
                    "text-black border-black bg-transparent hover:bg-black hover:text-white",
                    "min-[901px]:text-white min-[901px]:border-white/65 min-[901px]:bg-black/10 min-[901px]:backdrop-blur-[4px]",
                    "min-[901px]:[text-shadow:0_1px_6px_rgba(0,0,0,0.45)]",
                    "min-[901px]:hover:bg-white/[0.22] min-[901px]:hover:border-white/90",
                  ].join(" "),
              ].join(" ")}
            />

            {/* Hamburger – visible below 900 px */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="min-[901px]:hidden shrink-0 flex flex-col justify-center gap-[5px] w-8 h-8 p-1 bg-transparent border-none cursor-pointer drop-shadow-[0_1px_4px_rgba(255,255,255,0.65)]"
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={[
                    "block w-full h-[1.5px] rounded-sm transition-colors duration-300 bg-black",
                  ].join(" ")}
                />
              ))}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile drawer ────────────────────────────────────────────── */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="min-[901px]:hidden fixed inset-0 z-[99] overflow-hidden overscroll-contain flex flex-col px-6 pt-[96px] pb-8 animate-[drawer-in_0.28s_cubic-bezier(.25,.46,.45,.94)_both]"
        >
          {/* Full dither background */}
          <SubtleDitherBg className="absolute inset-0 z-0 pointer-events-none bg-white" />

          {/* Blurred bokeh layer on top of dither */}
          <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden backdrop-blur-[6px]" aria-hidden="true">
            <span className="absolute -top-12 -right-10 w-64 h-64 rounded-full bg-[#d49b27]/25 blur-[56px]" />
            <span className="absolute top-1/3 -left-16 w-72 h-72 rounded-full bg-[#0038A8]/18 blur-[64px]" />
            <span className="absolute bottom-8 right-6 w-56 h-56 rounded-full bg-[#d49b27]/20 blur-[52px]" />
            <span className="absolute bottom-1/4 left-1/3 w-40 h-40 rounded-full bg-[#0038A8]/12 blur-[44px]" />
          </div>

          <nav className="relative z-10 overflow-y-auto">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block no-underline font-[family-name:var(--font-manrope)] text-[0.95rem] font-bold tracking-[0.14em] uppercase text-[#0a0a0a] hover:text-[#0038A8] py-4 border-b border-[rgba(0,56,168,0.14)] transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
            <DonateButton
              onClick={() => setMenuOpen(false)}
              className="cursor-pointer inline-block mt-6 no-underline font-[family-name:var(--font-manrope)] text-[0.78rem] font-bold tracking-[0.16em] uppercase text-black bg-transparent border-[1.5px] border-black px-8 py-[0.65rem] rounded-full text-center transition-[background,color] duration-200 hover:bg-black hover:text-white"
            />
          </nav>
        </div>
      )}

      {/* Keyframe only — cannot be expressed in Tailwind without globals.css */}
      <style>{`
        @keyframes drawer-in {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
