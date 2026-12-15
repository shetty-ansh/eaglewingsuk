import ScrollGallery from "@/components/ScrollGallery";
import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import { loadSheetKeyValues, normaliseImageUrl, withDefaults } from "@/lib/sheets";
import {
  TestimonialCarousel,
  type Testimonial,
} from "@/components/ui/profile-card-testimonial-carousel";

export const metadata: Metadata = {
  title: "Israel for Young Adults | Eagle\u2019s Wings UK",
  description:
    "A Holy Land pilgrimage for young adults — immersive, affordable, and shaped to anchor the next generation in the unchanging story of Jesus.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT — loaded from "visit_israel_young_adults" tab of the Google Sheet
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULTS = {
  hero_eyebrow: "For Young Adults",
  recruiting_status: "false",
  hero_title: "Encounter",
  hero_title_accent: "The Real",
  hero_subtitle: "Applications for the upcoming Young Adults trip are closed.",
  hero_cta: "Hear about future trips",
  enquiry_url: "/?trip=Young+Adults+Future+Trips#reach-out",
  hero_note: "Joining this list registers interest in future trips only \u2014 it is not an application.",
  hero_events_cta: "See upcoming events",
  hero_image: "/images/young-men-worship-masada-web.jpg",
  hero_image_alt: "Young men lift their hands in worship on the heights of Masada",
  itinerary_eyebrow: "Sample itinerary",
  itinerary_title: "Eight days in the Land",
  itinerary1_day: "Day 1\u20132",
  itinerary1_place: "Jerusalem",
  itinerary1_desc: "Arrive, rest, and walk the Old City walls at dusk.",
  itinerary2_day: "Day 3\u20134",
  itinerary2_place: "The Mount of Olives & Gethsemane",
  itinerary2_desc: "Unhurried prayer in the garden, worship, and space to encounter Jesus.",
  itinerary3_day: "Day 5",
  itinerary3_place: "The Empty Tomb & Via Dolorosa",
  itinerary3_desc: "Walk the route of the cross together and stand at the place of the resurrection.",
  itinerary4_day: "Day 6\u20137",
  itinerary4_place: "Galilee",
  itinerary4_desc: "The Sermon on the Mount hillside, Capernaum, and worship on the Sea.",
  itinerary5_day: "Day 8",
  itinerary5_place: "The Jordan River",
  itinerary5_desc: "Renewal, baptism, and shared meals before heading home.",
  gallery1_image: "/images/jordan-baptism-joy-web.jpg",
  gallery1_alt: "A young woman lifts her hands in joy after her baptism in the Jordan River",
  gallery2_image: "/images/jerusalem-night-flag-web.jpg",
  gallery2_alt: "Young adults celebrate together at a night gathering in Jerusalem",
  gallery3_image: "/images/visit-youth4-web.jpg",
  gallery3_alt: "Two men embrace in the Jordan River after their baptism",
  gallery4_image: "/images/visit-youth-1-web.jpg",
  gallery4_alt: "A young traveller in an Eagle's Wings shirt, eyes closed in prayer",
  gallery5_image: "/images/visit-israel1-web.jpg",
  gallery5_alt: "Young pilgrims gathered together inside an ancient stone tomb",
  gallery6_image: "/images/visit-youth2-web.jpg",
  gallery6_alt: "A speaker addresses young travellers in a Jerusalem room",
  includes_eyebrow: "What's included",
  includes_1: "Return flights from UK",
  includes_2: "Full board accommodation",
  includes_3: "Expert local guide (Christian)",
  includes_4: "All entrance fees and transport",
  includes_5: "Daily devotional guide",
  includes_6: "Pre-trip preparation pack",
  includes_7: "Post-trip integration call with Mike",
  includes_note:
    "Exact dates, group sizes, and pricing are shared upon enquiry. Bursary places are available for young adults in financial hardship.",
  testimonies_eyebrow: "From those who went",
  testimonies_title: "Young adults who",
  testimonies_title_accent: "found Him",
  practical_when_label: "When",
  practical_when_value: "Annual trip — dates shared upon enquiry",
  practical_group_label: "Group size",
  practical_group_value: "Small groups (max 20) for a personal experience",
  practical_cost_label: "Cost",
  practical_cost_value: "Full details on enquiry. Bursary places available",
  practical_duration_label: "Duration",
  practical_duration_value: "8 days including flights & full board",
};

type Content = typeof DEFAULTS;

// ─────────────────────────────────────────────────────────────────────────────

export default async function YoungAdultsPage() {
  const sheet = await loadSheetKeyValues("visit_israel_young_adults");
  const c = withDefaults(DEFAULTS, sheet);
  const rawStatus = Object.prototype.hasOwnProperty.call(sheet, "recruiting_status")
    ? sheet.recruiting_status.trim().toLowerCase()
    : c.recruiting_status.trim().toLowerCase();
  const showStatus = rawStatus === "true" || rawStatus === "false";
  const isRecruiting = rawStatus === "true";

  const itinerary = [1, 2, 3, 4, 5].map((n) => ({
    id: `0${n}`,
    day: c[`itinerary${n}_day` as keyof Content],
    place: c[`itinerary${n}_place` as keyof Content],
    desc: c[`itinerary${n}_desc` as keyof Content],
  }));

  const gallery = [1, 2, 3, 4, 5, 6].map((n) => ({
    src: normaliseImageUrl(c[`gallery${n}_image` as keyof Content]),
    alt: c[`gallery${n}_alt` as keyof Content],
  }));

  const includes = [1, 2, 3, 4, 5, 6, 7].map((n) => c[`includes_${n}` as keyof Content]);

  const testimonyNums = Array.from(
    new Set(
      Object.keys(sheet)
        .map((k) => k.match(/^testimony(\d+)_name$/)?.[1])
        .filter((n): n is string => Boolean(n)),
    ),
  ).sort((a, b) => Number(a) - Number(b));

  const testimonies: Testimonial[] = testimonyNums
    .map((n) => ({
      name: (sheet[`testimony${n}_name`] ?? "").trim(),
      title: (sheet[`testimony${n}_title`] ?? "").trim(),
      description: (sheet[`testimony${n}_text`] ?? "").trim(),
      imageUrl: sheet[`testimony${n}_image`] ? normaliseImageUrl(sheet[`testimony${n}_image`]) : "",
    }))
    .filter((t) => t.name && t.description);

  return (
    <>
      <main className="ya-page">

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="ya-hero">
          <div className="ya-hero__img-panel">
            <Image
              src={normaliseImageUrl(c.hero_image)}
              alt={c.hero_image_alt}
              fill
              className="ya-hero__img"
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
            />
            <div className="ya-hero__img-overlay" aria-hidden="true" />
          </div>
          <div className="ya-hero__inner">
            <span className="ya-hero__eyebrow">{c.hero_eyebrow}</span>
            {showStatus && (
              <div className={`ya-status ${isRecruiting ? "" : "ya-status--closed"}`}>
                <span className="ya-status__dot" aria-hidden="true" />
                <span>{isRecruiting ? "Recruiting Now" : "Recruitment Closed"}</span>
              </div>
            )}
            <h1 className="ya-hero__title">
              {c.hero_title}
              <br />
              <span className="ya-hero__title-em">{c.hero_title_accent}</span>
            </h1>
            <p className="ya-hero__subtitle">{c.hero_subtitle}</p>
            {/^https?:\/\//i.test(c.enquiry_url.trim()) ? (
              <a
                href={c.enquiry_url.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="ya-hero__btn"
              >
                {c.hero_cta} &rarr;
              </a>
            ) : (
              <Link href={c.enquiry_url.trim() || "/#reach-out"} className="ya-hero__btn">
                {c.hero_cta} &rarr;
              </Link>
            )}
            {!isRecruiting && c.hero_note && (
              <p className="ya-hero__note">{c.hero_note}</p>
            )}
            <Link href="/events" className="ya-hero__events">
              {c.hero_events_cta} &rarr;
            </Link>
          </div>
        </section>

        {/* ── Itinerary ────────────────────────────────────────── */}
        <section className="ya-itinerary">
          <div className="ya-itinerary__header">
            <span className="ya-itinerary__eyebrow">{c.itinerary_eyebrow}</span>
            <h2 className="ya-itinerary__title">{c.itinerary_title}</h2>
          </div>
          <div className="ya-itinerary__grid">
            {itinerary.map((item) => (
              <div key={item.id} className="ya-itinerary__item">
                <span className="ya-itinerary__num">{item.id}</span>
                <span className="ya-itinerary__day">{item.day}</span>
                <h3 className="ya-itinerary__place">{item.place}</h3>
                <p className="ya-itinerary__desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Image gallery ────────────────────────────────── */}
        <div className="ya-gallery-wrap">
          <ScrollGallery items={gallery} />
        </div>

        {/* ── Includes ─────────────────────────────────────────── */}
        <div className="ya-includes">
          <div className="ya-includes__inner">
            <span className="ya-includes__eyebrow">{c.includes_eyebrow}</span>
            <ul className="ya-includes__list">
              {includes.map((item) => (
                <li key={item} className="ya-includes__item">
                  <span className="ya-includes__check" aria-hidden="true">—</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="ya-includes__note">{c.includes_note}</p>
          </div>
        </div>

        {/* ── Testimonies ──────────────────────────────────────── */}
        {testimonies.length > 0 && (
          <section className="ya-testimonies">
            <div className="ya-testimonies__header">
              <span className="ya-testimonies__eyebrow">{c.testimonies_eyebrow}</span>
              <h2 className="ya-testimonies__title">
                {c.testimonies_title}{" "}
                <span className="ya-testimonies__title-em">{c.testimonies_title_accent}</span>
              </h2>
            </div>
            <TestimonialCarousel testimonials={testimonies} />
          </section>
        )}

        {/* ── Practical band ───────────────────────────────────── */}
        <div className="ya-practical">
          <div className="ya-practical__inner">
            <div className="ya-practical__col">
              <span className="ya-practical__label">{c.practical_when_label}</span>
              <p className="ya-practical__value">{c.practical_when_value}</p>
            </div>
            <div className="ya-practical__divider" aria-hidden="true" />
            <div className="ya-practical__col">
              <span className="ya-practical__label">{c.practical_group_label}</span>
              <p className="ya-practical__value">{c.practical_group_value}</p>
            </div>
            <div className="ya-practical__divider" aria-hidden="true" />
            <div className="ya-practical__col">
              <span className="ya-practical__label">{c.practical_cost_label}</span>
              <p className="ya-practical__value">{c.practical_cost_value}</p>
            </div>
            <div className="ya-practical__divider" aria-hidden="true" />
            <div className="ya-practical__col">
              <span className="ya-practical__label">{c.practical_duration_label}</span>
              <p className="ya-practical__value">{c.practical_duration_value}</p>
            </div>
          </div>
        </div>

      </main>

      <Footer />

      <style>{`
        .ya-page {
          background: #ffffff;
          min-height: 100vh;
          padding-top: 72px;
        }

        /* ── Hero — image left, text right ── */
        .ya-hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 85vh;
          border-bottom: 1px solid rgba(0,56,168,0.12);
          overflow: hidden;
        }
        .ya-hero__img-panel {
          position: relative;
          overflow: hidden;
          border-right: 1px solid rgba(0,56,168,0.12);
        }
        .ya-hero__img {
          object-fit: cover;
          object-position: center;
          transition: transform 0.8s ease;
        }
        .ya-hero__img-panel:hover .ya-hero__img { transform: scale(1.03); }
        .ya-hero__img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to left, rgba(255,255,255,0.08) 0%, transparent 40%);
          pointer-events: none;
        }
        .ya-hero__inner {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 4rem 2rem 4rem 3rem;
        }
        .ya-hero__eyebrow {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #0038A8;
          display: block;
          margin-bottom: 1rem;
        }
        .ya-status {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          align-self: flex-start;
          padding: 0.38rem 0.85rem;
          margin-bottom: 1.25rem;
          border-radius: 9999px;
          border: 1px solid rgba(22, 163, 74, 0.3);
          background: rgba(22, 163, 74, 0.08);
          color: #15803d;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }
        .ya-status__dot {
          width: 7px;
          height: 7px;
          border-radius: 9999px;
          background: #16a34a;
          flex-shrink: 0;
        }
        .ya-status--closed {
          border-color: rgba(220, 38, 38, 0.3);
          background: rgba(220, 38, 38, 0.08);
          color: #b91c1c;
        }
        .ya-status--closed .ya-status__dot {
          background: #dc2626;
        }
        .ya-hero__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(3rem, 5.5vw, 5rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          line-height: 1.0;
          margin: 0 0 1.75rem;
        }
        .ya-hero__title-em { color: #0038A8; }
        .ya-hero__subtitle {
          font-family: var(--font-manrope), sans-serif;
          font-size: clamp(0.88rem, 1.2vw, 1rem);
          font-weight: 300;
          line-height: 1.9;
          color: #555555;
          margin: 0 0 2.5rem;
          max-width: 460px;
        }
        .ya-hero__btn {
          display: inline-block;
          align-self: flex-start;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          color: #ffffff;
          background: #0038A8;
          border: 1.5px solid #0038A8;
          border-radius: 2px;
          padding: 0.85rem 2rem;
          transition: background 0.2s;
        }
        .ya-hero__btn:hover { background: #002870; border-color: #002870; }
        .ya-hero__note {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.82rem;
          font-weight: 400;
          line-height: 1.5;
          color: #666666;
          margin: 0.75rem 0 0;
          max-width: 420px;
        }

        /* ── Itinerary ── */
        .ya-itinerary {
          padding: 4.5rem 2rem 2rem;
          border-top: 1px solid rgba(0,56,168,0.1);
          max-width: 1280px;
          margin: 0 auto;
        }
        .ya-itinerary__header { margin-bottom: 3rem; }
        .ya-itinerary__eyebrow {
          display: block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #0038A8;
          margin-bottom: 0.6rem;
        }
        .ya-itinerary__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.6rem, 3vw, 2.5rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          margin: 0;
        }
        .ya-itinerary__grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          border-top: 1px solid rgba(0,56,168,0.15);
          border-left: 1px solid rgba(0,56,168,0.15);
        }
        .ya-itinerary__item {
          border-right: 1px solid rgba(0,56,168,0.15);
          border-bottom: 1px solid rgba(0,56,168,0.15);
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
        }
        .ya-itinerary__num {
          font-family: var(--font-primary), serif;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: #0038A8;
          display: block;
          margin-bottom: 0.4rem;
        }
        .ya-itinerary__day {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #999999;
          display: block;
          margin-bottom: 0.9rem;
        }
        .ya-itinerary__place {
          font-family: var(--font-primary), serif;
          font-size: clamp(0.88rem, 1.2vw, 1.05rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          margin: 0 0 0.9rem;
          line-height: 1.3;
        }
        .ya-itinerary__desc {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.82rem;
          font-weight: 300;
          line-height: 1.8;
          color: #555555;
          margin: 0;
        }

        /* ── Photo strip ── */

        /* ── Gallery wrapper ── */
        .ya-gallery-wrap {
          padding-bottom: 2rem;
        }

        /* ── Includes (blue band) ── */
        .ya-includes {
          background: #0038A8;
          padding: 4rem 2rem;
          border-top: 1px solid rgba(0,56,168,0.3);
        }
        .ya-includes__inner {
          max-width: 760px;
          margin: 0 auto;
        }
        .ya-includes__eyebrow {
          display: block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.6);
          margin-bottom: 2rem;
        }
        .ya-includes__list {
          list-style: none;
          padding: 0;
          margin: 0 0 2rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem 2rem;
        }
        .ya-includes__item {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.88rem;
          font-weight: 300;
          line-height: 1.6;
          color: rgba(255,255,255,0.88);
          display: flex;
          align-items: baseline;
          gap: 0.75rem;
        }
        .ya-includes__check {
          color: rgba(255,255,255,0.4);
          font-weight: 700;
          flex-shrink: 0;
        }
        .ya-includes__note {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.78rem;
          font-weight: 300;
          line-height: 1.8;
          color: rgba(255,255,255,0.55);
          border-top: 1px solid rgba(255,255,255,0.15);
          padding-top: 1.5rem;
          margin: 0;
        }

        /* ── Testimonies ── */
        .ya-testimonies {
          padding: 5rem 2rem;
          border-top: 1px solid rgba(0,56,168,0.1);
        }
        .ya-testimonies__header {
          text-align: center;
          margin-bottom: 3rem;
        }
        .ya-testimonies__eyebrow {
          display: block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #0038A8;
          margin-bottom: 0.75rem;
        }
        .ya-testimonies__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.6rem, 3vw, 2.6rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          margin: 0;
        }
        .ya-testimonies__title-em { color: #0038A8; }

        /* ── Practical band ── */
        .ya-practical {
          background: #0038A8;
          padding: 3.5rem 2rem;
          border-top: 1px solid rgba(0,56,168,0.3);
        }
        .ya-practical__inner {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr;
          gap: 1.5rem;
          align-items: center;
        }
        .ya-practical__divider {
          width: 1px;
          background: rgba(255,255,255,0.2);
          align-self: stretch;
        }
        .ya-practical__label {
          display: block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          margin-bottom: 0.4rem;
        }
        .ya-practical__value {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.88rem;
          font-weight: 300;
          line-height: 1.6;
          color: rgba(255,255,255,0.9);
          margin: 0;
        }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .ya-practical__inner {
            grid-template-columns: 1fr 1fr;
            grid-auto-rows: auto;
          }
          .ya-practical__divider { display: none; }
        }
        @media (max-width: 1024px) {
          .ya-itinerary__grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 900px) {
          .ya-hero { grid-template-columns: 1fr; min-height: unset; }
          .ya-hero__img-panel { height: 55vw; min-height: 300px; border-right: none; border-bottom: 1px solid rgba(0,56,168,0.12); }
          .ya-hero__inner { padding: 3rem 1.5rem 2.5rem; }
          .ya-itinerary__grid { grid-template-columns: repeat(2, 1fr); }
          .ya-includes__list { grid-template-columns: 1fr; }
          .ya-practical__inner { grid-template-columns: 1fr 1fr; }
        }
        /* ── Scrollable gallery ─ */
        @media (max-width: 580px) {
          .ya-hero__inner { padding: 2.5rem 1.25rem 2rem; }
          .ya-itinerary { padding: 2.75rem 1.25rem 1.5rem; }
          .ya-itinerary__grid { grid-template-columns: 1fr; }
          .ya-gallery-wrap { padding-bottom: 1.5rem; }
          .ya-includes { padding: 3rem 1.25rem; }
          .ya-testimonies { padding: 3rem 1.25rem; }
          .ya-practical { padding: 2.5rem 1.25rem; }
          .ya-practical__inner { grid-template-columns: 1fr; gap: 1.5rem; }
        }
        .ya-hero__events {
          display: block;
          width: fit-content;
          margin-top: 1.1rem;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          text-decoration: none;
          color: #0038A8;
          border-bottom: 1.5px solid rgba(0, 56, 168, 0.35);
          padding-bottom: 2px;
          transition: border-color 0.2s;
        }
        .ya-hero__events:hover { border-color: #0038A8; }
      `}</style>
    </>
  );
}
