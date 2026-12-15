import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import ScrollGallery from "@/components/ScrollGallery";
import { loadSheetKeyValues, normaliseImageUrl, withDefaults } from "@/lib/sheets";
import {
  TestimonialCarousel,
  type Testimonial,
} from "@/components/ui/profile-card-testimonial-carousel";

export const metadata: Metadata = {
  title: "Israel for Church Leaders | Eagle\u2019s Wings UK",
  description:
    "A curated Holy Land pilgrimage for pastors and elders — itineraries shaped around leadership renewal, prophetic sites, and unhurried time in the Word.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT — loaded from "visit_israel_church_leaders" tab of the Google Sheet
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULTS = {
  hero_eyebrow: "Pilgrimage for Pastors & Elders",
  recruiting_status: "true",
  hero_title: "Lead From",
  hero_title_accent: "The Source",
  hero_subtitle:
    "A journey for pastors, elders and church leaders who want to explore the land of the Bible and consider bringing a group from their church.",
  hero_cta: "Enquire about the Church Leaders trip",
  enquiry_url: "/?trip=Church+Leaders#reach-out",
  hero_events_cta: "See upcoming events",
  hero_image: "/images/visit-israel3-web.jpg",
  hero_image_alt: "Leaders lay hands on a man and pray over him in the Jordan River",
  itinerary_eyebrow: "Sample itinerary",
  itinerary_title: "Eight days in the Land",
  itinerary1_day: "Day 1\u20132",
  itinerary1_place: "Jerusalem",
  itinerary1_desc: "Arrive, rest, and walk the Old City walls at dusk.",
  itinerary2_day: "Day 3\u20134",
  itinerary2_place: "The Mount of Olives & Gethsemane",
  itinerary2_desc: "Unhurried prayer in the garden, with a reflection on servant leadership.",
  itinerary3_day: "Day 5",
  itinerary3_place: "The Via Dolorosa",
  itinerary3_desc: "Walk the route of the cross together, then worship.",
  itinerary4_day: "Day 6\u20137",
  itinerary4_place: "Galilee",
  itinerary4_desc: "The Sermon on the Mount hillside, Capernaum, and a crossing of the Sea.",
  itinerary5_day: "Day 8",
  itinerary5_place: "The Jordan River",
  itinerary5_desc: "Renewal and recommissioning prayers at the baptism site.",
  gallery1_image: "/images/visit-leaders2-web.jpg",
  gallery1_alt: "Three men rejoice in the Jordan River after their baptism",
  gallery2_image: "/images/masada-teaching-web.jpg",
  gallery2_alt: "A guide teaches a group of church members among the ancient stone walls of Masada",
  gallery3_image: "/images/ordination-communion-web.jpg",
  gallery3_alt: "A bishop serves communion to kneeling ministers at a consecration and ordination service",
  gallery4_image: "/images/singing-to-crowd-web.jpg",
  gallery4_alt: "Worship leader singing to a gathered crowd of leaders in Jerusalem",
  gallery5_image: "/images/visit-leaders-web.jpg",
  gallery5_alt: "Pastors and leaders praying at the Western Wall in Jerusalem",
  gallery6_image: "/images/soup-kitchen-gathering-web.jpg",
  gallery6_alt: "Church leaders share a meal and stories at a community kitchen in Israel",
  gallery7_image: "/images/israel2-web.jpg",
  gallery7_alt: "The Church of All Nations in the Garden of Gethsemane",
  includes_eyebrow: "What's included",
  includes_1: "Return flights from UK",
  includes_2: "Full board accommodation",
  includes_3: "Expert local guide (Christian)",
  includes_4: "All entrance fees and transport",
  includes_5: "Daily devotional guide",
  includes_6: "Pre-trip preparation pack",
  includes_7: "Post-trip integration call with Mike",
  includes_note:
    "Exact dates, group sizes, and pricing are shared upon enquiry. Bursary places are available for leaders in financial hardship.",
  testimonies_eyebrow: "From those who went",
  testimonies_title: "Pastors who returned",
  testimonies_title_accent: "changed",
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

export default async function ChurchLeadersPage() {
  const sheet = await loadSheetKeyValues("visit_israel_church_leaders");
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

  const gallery = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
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
      <main className="cl-page">

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="cl-hero">
          <div className="cl-hero__inner">
            <span className="cl-hero__eyebrow">{c.hero_eyebrow}</span>
            {showStatus && (
              <div className={`cl-status ${isRecruiting ? "" : "cl-status--closed"}`}>
                <span className="cl-status__dot" aria-hidden="true" />
                <span>{isRecruiting ? "Recruiting Now" : "Recruitment Closed"}</span>
              </div>
            )}
            <h1 className="cl-hero__title">
              {c.hero_title}
              <br />
              <span className="cl-hero__title-em">{c.hero_title_accent}</span>
            </h1>
            <p className="cl-hero__subtitle">{c.hero_subtitle}</p>
            {/^https?:\/\//i.test(c.enquiry_url.trim()) ? (
              <a
                href={c.enquiry_url.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="cl-hero__btn"
              >
                {c.hero_cta} &rarr;
              </a>
            ) : (
              <Link href={c.enquiry_url.trim() || "/#reach-out"} className="cl-hero__btn">
                {c.hero_cta} &rarr;
              </Link>
            )}
            <Link href="/events" className="cl-hero__events">
              {c.hero_events_cta} &rarr;
            </Link>
          </div>
          <div className="cl-hero__photo-stack">
            <div className="cl-hero__photo cl-hero__photo--1">
              <Image
                src={normaliseImageUrl(c.hero_image)}
                alt={c.hero_image_alt}
                fill
                className="cl-hero__photo-img"
                sizes="(max-width: 900px) 100vw, 40vw"
                priority
              />
            </div>
          </div>
        </section>

        {/* ── Itinerary ────────────────────────────────────────── */}
        <section className="cl-itinerary">
          <div className="cl-itinerary__header">
            <span className="cl-itinerary__eyebrow">{c.itinerary_eyebrow}</span>
            <h2 className="cl-itinerary__title">{c.itinerary_title}</h2>
          </div>
          <div className="cl-itinerary__grid">
            {itinerary.map((item) => (
              <div key={item.id} className="cl-itinerary__item">
                <span className="cl-itinerary__num">{item.id}</span>
                <span className="cl-itinerary__day">{item.day}</span>
                <h3 className="cl-itinerary__place">{item.place}</h3>
                <p className="cl-itinerary__desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Image gallery ────────────────────────────────────── */}
        <div className="cl-gallery-wrap">
          <ScrollGallery items={gallery} />
        </div>

        {/* ── Includes ─────────────────────────────────────────── */}
        <div className="cl-includes">
          <div className="cl-includes__inner">
            <span className="cl-includes__eyebrow">{c.includes_eyebrow}</span>
            <ul className="cl-includes__list">
              {includes.map((item) => (
                <li key={item} className="cl-includes__item">
                  <span className="cl-includes__check" aria-hidden="true">—</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="cl-includes__note">{c.includes_note}</p>
          </div>
        </div>

        {/* ── Testimonies ──────────────────────────────────────── */}
        {testimonies.length > 0 && (
          <section className="cl-testimonies">
            <div className="cl-testimonies__header">
              <span className="cl-testimonies__eyebrow">{c.testimonies_eyebrow}</span>
              <h2 className="cl-testimonies__title">
                {c.testimonies_title}{" "}
                <span className="cl-testimonies__title-em">{c.testimonies_title_accent}</span>
              </h2>
            </div>
            <TestimonialCarousel testimonials={testimonies} />
          </section>
        )}

        {/* ── Practical band ───────────────────────────────────── */}
        <div className="cl-practical">
          <div className="cl-practical__inner">
            <div className="cl-practical__col">
              <span className="cl-practical__label">{c.practical_when_label}</span>
              <p className="cl-practical__value">{c.practical_when_value}</p>
            </div>
            <div className="cl-practical__divider" aria-hidden="true" />
            <div className="cl-practical__col">
              <span className="cl-practical__label">{c.practical_group_label}</span>
              <p className="cl-practical__value">{c.practical_group_value}</p>
            </div>
            <div className="cl-practical__divider" aria-hidden="true" />
            <div className="cl-practical__col">
              <span className="cl-practical__label">{c.practical_cost_label}</span>
              <p className="cl-practical__value">{c.practical_cost_value}</p>
            </div>
            <div className="cl-practical__divider" aria-hidden="true" />
            <div className="cl-practical__col">
              <span className="cl-practical__label">{c.practical_duration_label}</span>
              <p className="cl-practical__value">{c.practical_duration_value}</p>
            </div>
          </div>
        </div>

      </main>

      <Footer />

      <style>{`
        .cl-page {
          background: #ffffff;
          min-height: 100vh;
          padding-top: 72px;
        }

        /* ── Hero ── */
        .cl-hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 85vh;
          border-bottom: 1px solid rgba(0,56,168,0.12);
          overflow: hidden;
        }
        .cl-hero__inner {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 4rem 3rem 4rem 2rem;
        }
        .cl-hero__eyebrow {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #0038A8;
          display: block;
          margin-bottom: 1rem;
        }
        .cl-status {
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
        .cl-status__dot {
          width: 7px;
          height: 7px;
          border-radius: 9999px;
          background: #16a34a;
          flex-shrink: 0;
        }
        .cl-status--closed {
          border-color: rgba(220, 38, 38, 0.3);
          background: rgba(220, 38, 38, 0.08);
          color: #b91c1c;
        }
        .cl-status--closed .cl-status__dot {
          background: #dc2626;
        }
        .cl-hero__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(3rem, 5.5vw, 5rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          line-height: 1.0;
          margin: 0 0 1.75rem;
        }
        .cl-hero__title-em { color: #0038A8; }
        .cl-hero__subtitle {
          font-family: var(--font-manrope), sans-serif;
          font-size: clamp(0.88rem, 1.2vw, 1rem);
          font-weight: 300;
          line-height: 1.9;
          color: #555555;
          margin: 0 0 2.5rem;
          max-width: 460px;
        }
        .cl-hero__btn {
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
        .cl-hero__btn:hover { background: #002870; border-color: #002870; }

        /* Photo stack */
        .cl-hero__photo-stack {
          position: relative;
          overflow: hidden;
          border-left: 1px solid rgba(0,56,168,0.12);
        }
        .cl-hero__photo {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        .cl-hero__photo--1 { z-index: 1; }
        .cl-hero__photo--2 { display: none; }
        .cl-hero__photo--3 { display: none; }
        .cl-hero__photo-img {
          object-fit: cover;
          object-position: center;
          transition: transform 0.8s ease;
        }
        .cl-hero__photo-stack:hover .cl-hero__photo-img {
          transform: scale(1.03);
        }

        /* ── Itinerary ── */
        .cl-itinerary {
          padding: 4.5rem 2rem 2rem;
          border-top: 1px solid rgba(0,56,168,0.1);
          max-width: 1280px;
          margin: 0 auto;
        }
        .cl-itinerary__header {
          margin-bottom: 3rem;
        }
        .cl-itinerary__eyebrow {
          display: block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #0038A8;
          margin-bottom: 0.6rem;
        }
        .cl-itinerary__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.6rem, 3vw, 2.5rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          margin: 0;
        }
        .cl-itinerary__grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          border-top: 1px solid rgba(0,56,168,0.15);
          border-left: 1px solid rgba(0,56,168,0.15);
        }
        .cl-itinerary__item {
          border-right: 1px solid rgba(0,56,168,0.15);
          border-bottom: 1px solid rgba(0,56,168,0.15);
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
        }
        .cl-itinerary__num {
          font-family: var(--font-primary), serif;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: #0038A8;
          display: block;
          margin-bottom: 0.4rem;
        }
        .cl-itinerary__day {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #999999;
          display: block;
          margin-bottom: 0.9rem;
        }
        .cl-itinerary__place {
          font-family: var(--font-primary), serif;
          font-size: clamp(0.88rem, 1.2vw, 1.05rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          margin: 0 0 0.9rem;
          line-height: 1.3;
        }
        .cl-itinerary__desc {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.82rem;
          font-weight: 300;
          line-height: 1.8;
          color: #555555;
          margin: 0;
        }

        /* ── Gallery wrapper ── */
        .cl-gallery-wrap {
          padding-bottom: 2rem;
        }

        /* ── Includes (blue band) ── */
        .cl-includes {
          background: #0038A8;
          padding: 4rem 2rem;
          border-top: 1px solid rgba(0,56,168,0.3);
        }
        .cl-includes__inner {
          max-width: 760px;
          margin: 0 auto;
        }
        .cl-includes__eyebrow {
          display: block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.6);
          margin-bottom: 2rem;
        }
        .cl-includes__list {
          list-style: none;
          padding: 0;
          margin: 0 0 2rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem 2rem;
        }
        .cl-includes__item {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.88rem;
          font-weight: 300;
          line-height: 1.6;
          color: rgba(255,255,255,0.88);
          display: flex;
          align-items: baseline;
          gap: 0.75rem;
        }
        .cl-includes__check {
          color: rgba(255,255,255,0.4);
          font-weight: 700;
          flex-shrink: 0;
        }
        .cl-includes__note {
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
        .cl-testimonies {
          padding: 5rem 2rem;
          border-top: 1px solid rgba(0,56,168,0.1);
        }
        .cl-testimonies__header {
          text-align: center;
          margin-bottom: 3rem;
        }
        .cl-testimonies__eyebrow {
          display: block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #0038A8;
          margin-bottom: 0.75rem;
        }
        .cl-testimonies__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.6rem, 3vw, 2.6rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          margin: 0;
        }
        .cl-testimonies__title-em { color: #0038A8; }

        /* ── Practical band ── */
        .cl-practical {
          background: #0038A8;
          padding: 3.5rem 2rem;
          border-top: 1px solid rgba(0,56,168,0.3);
        }
        .cl-practical__inner {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr;
          gap: 1.5rem;
          align-items: center;
        }
        .cl-practical__divider {
          width: 1px;
          background: rgba(255,255,255,0.2);
          align-self: stretch;
        }
        .cl-practical__label {
          display: block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          margin-bottom: 0.4rem;
        }
        .cl-practical__value {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.88rem;
          font-weight: 300;
          line-height: 1.6;
          color: rgba(255,255,255,0.9);
          margin: 0;
        }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .cl-practical__inner {
            grid-template-columns: 1fr 1fr;
            grid-auto-rows: auto;
          }
          .cl-practical__divider { display: none; }
        }
        @media (max-width: 1024px) {
          .cl-itinerary__grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 900px) {
          .cl-hero { grid-template-columns: 1fr; min-height: unset; }
          .cl-hero__photo-stack { height: 55vw; min-height: 300px; border-left: none; border-top: 1px solid rgba(0,56,168,0.12); }
          .cl-hero__inner { padding: 3rem 1.5rem 2.5rem; }
          .cl-hero__photo--1 { position: relative; height: 100%; }
          .cl-itinerary__grid { grid-template-columns: repeat(2, 1fr); }
          .cl-includes__list { grid-template-columns: 1fr; }
        }
        @media (max-width: 580px) {
          .cl-hero__inner { padding: 2.5rem 1.25rem 2rem; }
          .cl-itinerary { padding: 2.75rem 1.25rem 1.5rem; }
          .cl-itinerary__grid { grid-template-columns: 1fr; }
          .cl-gallery-wrap { padding-bottom: 1.5rem; }
          .cl-includes { padding: 3rem 1.25rem; }
          .cl-testimonies { padding: 3rem 1.25rem; }
          .cl-practical { padding: 2.5rem 1.25rem; }
          .cl-practical__inner { grid-template-columns: 1fr; gap: 1.5rem; }
        }
        .cl-hero__events {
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
        .cl-hero__events:hover { border-color: #0038A8; }
      `}</style>
    </>
  );
}
