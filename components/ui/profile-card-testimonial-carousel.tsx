"use client";

import { useState } from "react";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

// ─────────────────────────────────────────────────────────────────────────────
// DATA — supplied strictly from the Google Sheet
// ─────────────────────────────────────────────────────────────────────────────
export interface Testimonial {
  name: string;
  title: string;
  description: string;
  imageUrl: string;
}

// ─────────────────────────────────────────────────────────────────────────────

const SWIPE_OFFSET_THRESHOLD = 50;
const SWIPE_VELOCITY_THRESHOLD = 300;

export interface TestimonialCarouselProps {
  className?: string;
  testimonials?: Testimonial[];
}

export function TestimonialCarousel({
  className,
  testimonials = [],
}: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (testimonials.length === 0) return null;

  const items = testimonials;
  const safeIndex = currentIndex % items.length;

  const handleNext = () =>
    setCurrentIndex((i) => (i + 1) % items.length);
  const handlePrevious = () =>
    setCurrentIndex((i) => (i - 1 + items.length) % items.length);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (items.length <= 1) return;
    if (
      info.offset.x < -SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x < -SWIPE_VELOCITY_THRESHOLD
    ) {
      handleNext();
    } else if (
      info.offset.x > SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x > SWIPE_VELOCITY_THRESHOLD
    ) {
      handlePrevious();
    }
  };

  const t = items[safeIndex];

  return (
    <div className={cn("w-full max-w-5xl mx-auto px-4", className)}>

      {/* ── Desktop layout (swipe / drag enabled) ──────────────────── */}
      <motion.div
        className="hidden md:flex relative items-center cursor-grab active:cursor-grabbing select-none touch-pan-y"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        onDragEnd={handleDragEnd}
      >

        {/* Photo */}
        <div className="relative w-[420px] h-[420px] rounded-none overflow-hidden bg-[#e8ecf5] flex-shrink-0 border border-[rgba(0,56,168,0.15)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.imageUrl}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              {t.imageUrl && (
                <img
                  src={t.imageUrl}
                  alt={t.name}
                  className="w-full h-full object-cover pointer-events-none"
                  draggable={false}
                  referrerPolicy="no-referrer"
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Card — overlaps photo on the right */}
        <div className="bg-white border border-[rgba(0,56,168,0.14)] shadow-[0_8px_40px_-12px_rgba(0,56,168,0.18)] p-8 ml-[-64px] z-10 max-w-xl flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
            >
              {/* Quote mark */}
              <span
                className="block text-[4rem] leading-none text-[#0038A8] font-serif mb-2 select-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <p className="text-[0.97rem] leading-[1.9] text-[#333333] mb-7 font-[family-name:var(--font-manrope)] font-light">
                {t.description}
              </p>

              <div className="border-t border-[rgba(0,56,168,0.12)] pt-5">
                <h3 className="text-[1rem] font-[900] tracking-[0.08em] uppercase text-[#0a0a0a] font-[family-name:var(--font-primary)] mb-1">
                  {t.name}
                </h3>
                <p className="text-[0.78rem] font-medium text-[#666666] font-[family-name:var(--font-manrope)] tracking-[0.04em]">
                  {t.title}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ── Mobile layout (swipe / drag enabled) ───────────────────── */}
      <motion.div
        className="md:hidden max-w-sm mx-auto text-center cursor-grab active:cursor-grabbing select-none touch-pan-y"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
      >

        {/* Photo */}
        <div className="relative w-full aspect-square bg-[#e8ecf5] overflow-hidden mb-6 border border-[rgba(0,56,168,0.15)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.imageUrl}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              {t.imageUrl && (
                <img
                  src={t.imageUrl}
                  alt={t.name}
                  className="w-full h-full object-cover pointer-events-none"
                  draggable={false}
                  referrerPolicy="no-referrer"
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Content */}
        <div className="bg-white border border-[rgba(0,56,168,0.12)] p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
            >
              <span className="block text-[3rem] leading-none text-[#0038A8] font-serif mb-1 select-none" aria-hidden="true">
                &ldquo;
              </span>

              <p className="text-[0.88rem] leading-[1.85] text-[#444444] mb-5 font-[family-name:var(--font-manrope)] font-light">
                {t.description}
              </p>

              <div className="border-t border-[rgba(0,56,168,0.12)] pt-4">
                <h3 className="text-[0.9rem] font-[900] tracking-[0.08em] uppercase text-[#0a0a0a] font-[family-name:var(--font-primary)] mb-1">
                  {t.name}
                </h3>
                <p className="text-[0.75rem] text-[#666666] font-[family-name:var(--font-manrope)]">
                  {t.title}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ── Navigation ─────────────────────────────────────────────── */}
      {items.length > 1 && (
        <div className="flex justify-center items-center gap-6 mt-8">

          <button
            onClick={handlePrevious}
            aria-label="Previous testimonial"
            className="w-11 h-11 border border-[rgba(0,56,168,0.25)] bg-white flex items-center justify-center hover:bg-[#0038A8] hover:border-[#0038A8] transition-all group cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 text-[#0038A8] group-hover:text-white transition-colors" />
          </button>

          <div className="flex gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={cn(
                  "transition-all duration-300 cursor-pointer",
                  i === safeIndex
                    ? "w-8 h-2.5 bg-[#0038A8]"
                    : "w-2.5 h-2.5 bg-[rgba(0,56,168,0.25)] hover:bg-[rgba(0,56,168,0.5)]"
                )}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-11 h-11 border border-[rgba(0,56,168,0.25)] bg-white flex items-center justify-center hover:bg-[#0038A8] hover:border-[#0038A8] transition-all group cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 text-[#0038A8] group-hover:text-white transition-colors" />
          </button>

        </div>
      )}
    </div>
  );
}
