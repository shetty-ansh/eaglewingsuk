"use client";

import { Suspense, lazy, useEffect, useState, type FormEvent } from "react";

const Dithering = lazy(() =>
  import("@paper-design/shaders-react").then((mod) => ({
    default: mod.Dithering,
  })),
);

export default function ReachOut() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [query, setQuery] = useState("");
  const [tripLabel, setTripLabel] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const trip = (params.get("trip") ?? "").trim();
    if (trip) setTripLabel(trip);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !query.trim()) return;

    setStatus("sending");
    setErrorMsg("");

    const labelledQuery = tripLabel ? `[${tripLabel}] ${query.trim()}` : query.trim();

    try {
      const res = await fetch("/api/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, query: labelledQuery }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("sent");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  return (
    <section id="reach-out" className="join-section">
      <div className="join-section__glow" aria-hidden="true" />
      <Suspense fallback={null}>
        <div
          className="absolute inset-0 z-0 pointer-events-none opacity-[0.18]"
          aria-hidden="true"
        >
          <Dithering
            colorBack="#00000000"
            colorFront="#6b93d6"
            shape="warp"
            type="4x4"
            speed={0.15}
            className="size-full"
            minPixelRatio={1}
          />
        </div>
      </Suspense>

      <div className="join-section__container">
        {/* Left: Bold Headline */}
        <div className="join-section__left">
          <h2 className="join-section__title">
            Have a question?
            <br />
            Reach out
          </h2>
          <p className="join-section__sub">with Eagles’ Wings</p>
        </div>

        {/* Right: Subtext + Query Form */}
        <div className="join-section__right">
          <p className="join-section__lead">
            Send us your query, prayer request, or trip enquiry and our team will be in touch.
          </p>
          {tripLabel && (
            <p className="join-section__trip-tag">
              Enquiry topic: <strong>{tripLabel}</strong>
            </p>
          )}

          {status === "sent" ? (
            <div className="join-section__success">
              <p className="join-section__success-text">
                Thank you, {name}. Your query has been received and our team will reply soon.
              </p>
              <button
                type="button"
                className="join-section__btn"
                onClick={() => {
                  setStatus("idle");
                  setName("");
                  setEmail("");
                  setQuery("");
                }}
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="join-section__form">
              <input
                type="text"
                name="name"
                required
                placeholder="Name"
                aria-label="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="join-section__input"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Email"
                aria-label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="join-section__input"
              />
              <textarea
                name="query"
                required
                rows={3}
                placeholder="Query"
                aria-label="Query"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="join-section__input join-section__textarea"
              />
              {status === "error" && (
                <p className="join-section__error" role="alert">
                  {errorMsg}
                </p>
              )}
              <div className="join-section__actions">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="join-section__btn"
                >
                  {status === "sending" ? "Sending…" : "Send Query"}
                </button>
                <a
                  href="https://eagleswings.info/f/eagles-wings-newsletter-eagleswings-org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="join-section__newsletter-btn"
                >
                  Subscribe to Newsletter <span aria-hidden="true">↗</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>

      <style>{`
        .join-section {
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #10203d 0%, #193058 48%, #0f1d38 100%);
          color: #ffffff;
          padding: 6.5rem 2rem;
        }

        .join-section__glow {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(ellipse 55% 70% at 38% 15%, rgba(74, 114, 184, 0.28) 0%, transparent 70%),
            radial-gradient(ellipse 45% 55% at 75% 95%, rgba(200, 151, 58, 0.14) 0%, transparent 70%);
        }

        .join-section__container {
          position: relative;
          z-index: 1;
          max-width: 1180px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          align-items: center;
          gap: 3.5rem 5rem;
        }

        .join-section__title {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(2.4rem, 4.4vw, 3.8rem);
          font-weight: 900;
          line-height: 0.98;
          letter-spacing: -0.01em;
          text-transform: uppercase;
          color: #ffffff;
          margin: 0;
        }

        .join-section__sub {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.7);
          margin: 0.9rem 0 0;
        }

        .join-section__lead {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(1rem, 1.45vw, 1.25rem);
          font-weight: 800;
          line-height: 1.28;
          letter-spacing: 0.01em;
          text-transform: uppercase;
          color: #ffffff;
          margin: 0 0 1.5rem;
          max-width: 38ch;
        }

        .join-section__trip-tag {
          display: inline-block;
          margin: -0.75rem 0 1.1rem;
          padding: 0.35rem 0.75rem;
          border-radius: 9999px;
          background: rgba(233, 196, 106, 0.16);
          border: 1px solid rgba(233, 196, 106, 0.45);
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.78rem;
          color: #fde68a;
        }

        .join-section__form {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          max-width: 480px;
        }

        .join-section__input {
          width: 100%;
          box-sizing: border-box;
          background: #ffffff;
          color: #0a0a0a;
          border: none;
          border-radius: 2px;
          padding: 0.9rem 1rem;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.9rem;
          font-weight: 400;
          outline: none;
          transition: box-shadow 0.2s ease;
        }
        .join-section__input::placeholder {
          color: #6b7280;
        }
        .join-section__input:focus {
          box-shadow: 0 0 0 2px rgba(233, 196, 106, 0.75);
        }
        .join-section__textarea {
          resize: vertical;
          min-height: 96px;
          line-height: 1.5;
        }

        .join-section__error {
          margin: 0;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.85rem;
          color: #fde68a;
        }

        .join-section__actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.75rem;
          margin-top: 0.25rem;
        }

        .join-section__btn {
          align-self: flex-start;
          background: #ffffff;
          color: #132544;
          border: none;
          border-radius: 9999px;
          padding: 0.85rem 2.2rem;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.02em;
          cursor: pointer;
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .join-section__btn:hover:not(:disabled) {
          background: #f3f6fc;
          transform: translateY(-1px);
        }
        .join-section__btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .join-section__newsletter-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: transparent;
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.45);
          border-radius: 9999px;
          padding: 0.82rem 1.75rem;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          text-decoration: none;
          transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }
        .join-section__newsletter-btn:hover {
          border-color: #e9c46a;
          background: rgba(233, 196, 106, 0.12);
          transform: translateY(-1px);
        }

        .join-section__success {
          max-width: 480px;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .join-section__success-text {
          margin: 0;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.95rem;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.9);
        }

        @media (max-width: 860px) {
          .join-section {
            padding: 4.5rem 1.25rem;
          }
          .join-section__container {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .join-section__trip-tag {
          display: inline-block;
          margin: -0.75rem 0 1.1rem;
          padding: 0.35rem 0.75rem;
          border-radius: 9999px;
          background: rgba(233, 196, 106, 0.16);
          border: 1px solid rgba(233, 196, 106, 0.45);
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.78rem;
          color: #fde68a;
        }

        .join-section__form {
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
