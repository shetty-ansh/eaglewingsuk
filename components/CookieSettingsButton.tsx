"use client";

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("ewuk-open-cookie-settings"))}
      className="footer__meta-link bg-transparent border-0 p-0 cursor-pointer"
    >
      Cookie settings
    </button>
  );
}
