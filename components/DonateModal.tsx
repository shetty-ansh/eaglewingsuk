"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

export default function DonateModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("open-donate-modal", handleOpen);
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("open-donate-modal", handleOpen);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Donate"
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
      className={[
        "fixed inset-0 z-[200] flex items-center justify-center p-4 transition-opacity duration-200",
        "bg-black/55 backdrop-blur-sm",
        open
          ? "opacity-100 pointer-events-auto visible"
          : "opacity-0 pointer-events-none invisible",
      ].join(" ")}
    >
      <div className="relative w-full max-w-[440px] max-h-[90vh] overflow-y-auto bg-white rounded-md shadow-2xl p-4 sm:p-6">
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close donation form"
          className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full text-black/60 hover:text-black hover:bg-black/5 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Mounted on initial load (hidden via visibility/opacity, not display:none) so Fundraise Up initializes cleanly */}
        <div className="pt-4 flex justify-center">
          <a href="#XAZXFYJD" />
        </div>
      </div>
    </div>
  );
}
