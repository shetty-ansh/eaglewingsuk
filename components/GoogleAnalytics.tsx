"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";

const STORAGE_KEY = "ewuk_cookie_consent";

type ConsentState = "loading" | "unset" | "accepted" | "declined";

export default function GoogleAnalytics({ gaId }: { gaId?: string }) {
  const [consent, setConsent] = useState<ConsentState>("loading");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "accepted" || saved === "declined") {
      setConsent(saved);
    } else {
      setConsent("unset");
    }

    const openSettings = () => setConsent("unset");
    window.addEventListener("ewuk-open-cookie-settings", openSettings);
    return () => window.removeEventListener("ewuk-open-cookie-settings", openSettings);
  }, []);

  if (!gaId) return null;

  const choose = (value: "accepted" | "declined") => {
    window.localStorage.setItem(STORAGE_KEY, value);
    setConsent(value);
  };

  const isGtm = gaId.toUpperCase().startsWith("GTM-");
  const scriptSrc = isGtm
    ? `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gaId)}`
    : `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;

  return (
    <>
      {consent === "accepted" && (
        <>
          <Script src={scriptSrc} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {isGtm
              ? `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `
              : `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      )}

      {consent === "unset" && (
        <aside
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 sm:max-w-md z-[120] rounded-lg border border-black/15 bg-white/95 backdrop-blur-md p-4 shadow-xl text-[#0a0a0a]"
          role="dialog"
          aria-label="Cookie consent"
        >
          <p className="text-xs leading-relaxed text-[#3a3a3a] m-0">
            We use a few cookies to keep this site working. With your permission, we would also like to use cookies to see how the site is used and to play our films. You can change your mind at any time.{" "}
            <Link href="/privacy" className="underline text-[#0038A8] font-medium">
              Privacy Policy
            </Link>
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="px-3.5 py-1.5 rounded text-[11px] font-bold uppercase tracking-[0.12em] bg-[#0038A8] text-white hover:bg-[#002870] transition-colors cursor-pointer"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => choose("declined")}
              className="px-3.5 py-1.5 rounded text-[11px] font-bold uppercase tracking-[0.12em] border border-black/20 text-[#333333] hover:bg-black/5 transition-colors cursor-pointer"
            >
              Decline
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
