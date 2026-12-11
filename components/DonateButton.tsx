"use client";

import type { ReactNode } from "react";

export default function DonateButton({
  className = "",
  onClick,
  children = "Donate",
}: {
  className?: string;
  onClick?: () => void;
  children?: ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClick?.();
        window.dispatchEvent(new CustomEvent("open-donate-modal"));
      }}
    >
      {children}
    </button>
  );
}
