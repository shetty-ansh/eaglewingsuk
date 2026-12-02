import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import VisitIsraelForm from "@/components/VisitIsraelForm";
import {
  TestimonialCarousel,
  type Testimonial,
} from "@/components/ui/profile-card-testimonial-carousel";

export const metadata: Metadata = {
  title: "Israel for Church Leaders | Eagle\u2019s Wings Ministries UK",
  description:
    "A curated Holy Land pilgrimage for pastors and elders — itineraries shaped around leadership renewal, prophetic sites, and unhurried time in the Word.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT — replace with spreadsheet fetch later
// ─────────────────────────────────────────────────────────────────────────────

const HERO = {
  eyebrow: "Pilgrimage for Pastors & Elders",
  title: "Lead From",
  titleAccent: "The Source",
  subtitle:
    "Return to the ground where the Story began, and lead from its roots.",
};

const ITINERARY = [
  {
    id: "01",
    day: "Day 1\u20132",
    place: "Jerusalem",
    desc: "Arrive, rest, and walk the Old City walls at dusk.",
  },
  {
    id: "02",
    day: "Day 3\u20134",
    place: "The Mount of Olives & Gethsemane",
    desc: "Unhurried prayer in the garden, with a reflection on servant leadership.",
  },
  {
    id: "03",
    day: "Day 5",
    place: "The Via Dolorosa",
    desc: "Walk the route of the cross together, then worship.",
  },
  {
    id: "04",
    day: "Day 6\u20137",
    place: "Galilee",
    desc: "The Sermon on the Mount hillside, Capernaum, and a crossing of the Sea.",
  },
  {
    id: "05",
    day: "Day 8",
    place: "The Jordan River",
    desc: "Renewal and recommissioning prayers at the baptism site.",
  },
];

const PHOTOS = [
  {
    id: "p1",
    src: "/images/visit-leaders2-web.jpg",
    alt: "Three men rejoice in the Jordan River after their baptism",
  },
  {
    id: "p2",
    src: "/images/visit-leaders-web.jpg",
    alt: "Pastors and leaders praying at the Western Wall in Jerusalem",
  },
  {
    id: "p3",
    src: "/images/our-story-web.jpg",
    alt: "A teacher speaks to the group on the Mount of Olives overlooking Jerusalem",
  },
];

const TESTIMONIES: Testimonial[] = [
  {
    name: "Rev. Andrew M.",
    title: "Senior Pastor, Edinburgh",
    description:
      "I had been in ministry for eighteen years. I was competent, faithful — and quietly hollow. The week in Israel filled something that no conference ever had. I returned to my church not with new ideas but with new fire.",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&crop=face",
  },
  {
    name: "Elder Team, Cornerstone Church",
    title: "Bristol",
    description:
      "Our elders\u2019 team went fractured and came back unified. What God did on that trip in five days — the conversations, the repentance, the laughter — took years off the relational deficit we\u2019d accumulated.",
    imageUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=600&fit=crop&crop=face",
  },
  {
    name: "Dr. Patricia W.",
    title: "Theologian & Church Leader, Cardiff",
    description:
      "Standing in the synagogue at Capernaum, knowing Jesus taught in that very place — my ecclesiology became embodied. The Church is not an idea. It was born in stone and flesh.",
    imageUrl:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&h=600&fit=crop&crop=face",
  },
];

const INCLUDES = [
  "Return flights from UK",
  "Full board accommodation",
  "Expert local guide (Christian)",
  "All entrance fees and transport",
  "Daily devotional guide",
  "Pre-trip preparation pack",
  "Post-trip integration call with Mike",
];

// ─────────────────────────────────────────────────────────────────────────────

export default function ChurchLeadersPage() {
  return (
    <>
      <main className="cl-page">

        {/* ── Topbar ───────────────────────────────────────────── */}
        <div className="cl-topbar">
          <Link href="/visit-israel" className="cl-topbar__back">
            <span aria-hidden="true">&larr;</span> Visit Israel
          </Link>
          <span className="cl-topbar__breadcrumb">Church Leaders</span>
        </div>

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="cl-hero">
          <div className="cl-hero__inner">
            <span className="cl-hero__eyebrow">{HERO.eyebrow}</span>
            <h1 className="cl-hero__title">
              {HERO.title}
              <br />
              <span className="cl-hero__title-em">{HERO.titleAccent}</span>
            </h1>
            <p className="cl-hero__subtitle">{HERO.subtitle}</p>
            <a href="#enquire" className="cl-hero__btn">
              Register interest &darr;
            </a>
            <Link href="/events" className="cl-hero__events">
              See upcoming events &rarr;
            </Link>
          </div>
          <div className="cl-hero__photo-stack">
            {PHOTOS.map((p, i) => (
              <div key={p.id} className={`cl-hero__photo cl-hero__photo--${i + 1}`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  className="cl-hero__photo-img"
                  sizes="(max-width: 900px) 100vw, 40vw"
                  priority={i === 0}
                />
              </div>
            ))}
          </div>
        </section>

        {/* ── Itinerary ────────────────────────────────────────── */}
        <section className="cl-itinerary">
          <div className="cl-itinerary__header">
            <span className="cl-itinerary__eyebrow">Sample itinerary</span>
            <h2 className="cl-itinerary__title">Eight days in the Land</h2>
          </div>
          <div className="cl-itinerary__grid">
            {ITINERARY.map((item) => (
              <div key={item.id} className="cl-itinerary__item">
                <span className="cl-itinerary__num">{item.id}</span>
                <span className="cl-itinerary__day">{item.day}</span>
                <h3 className="cl-itinerary__place">{item.place}</h3>
                <p className="cl-itinerary__desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Includes ─────────────────────────────────────────── */}
        <div className="cl-includes">
          <div className="cl-includes__inner">
            <span className="cl-includes__eyebrow">What&apos;s included</span>
            <ul className="cl-includes__list">
              {INCLUDES.map((item) => (
                <li key={item} className="cl-includes__item">
                  <span className="cl-includes__check" aria-hidden="true">—</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="cl-includes__note">
              Exact dates, group sizes, and pricing are shared upon enquiry.
              Bursary places are available for leaders in financial hardship.
            </p>
          </div>
        </div>

        {/* ── Testimonies ──────────────────────────────────────── */}
        <section className="cl-testimonies">
          <div className="cl-testimonies__header">
            <span className="cl-testimonies__eyebrow">From those who went</span>
            <h2 className="cl-testimonies__title">
              Pastors who returned <span className="cl-testimonies__title-em">changed</span>
            </h2>
          </div>
          <TestimonialCarousel testimonials={TESTIMONIES} />
        </section>

        {/* ── Enquiry form ─────────────────────────────────────── */}
        <section className="cl-enquiry" id="enquire">
          <div className="cl-enquiry__inner">
            <div className="cl-enquiry__header">
              <span className="cl-enquiry__eyebrow">Church Leaders Pilgrimage</span>
              <h2 className="cl-enquiry__title">
                Register your <span className="cl-enquiry__title-em">interest</span>
              </h2>
              <p className="cl-enquiry__subtitle">
                Send us your details and we&apos;ll follow up within two working days with dates,
                costs, and next steps. No commitment is required at this stage.
              </p>
            </div>
            <VisitIsraelForm audience="church-leaders" />
          </div>
        </section>

      </main>

      <Footer />

      <style>{`
        .cl-page {
          background: #ffffff;
          min-height: 100vh;
          padding-top: 72px;
        }

        /* ── Topbar ── */
        .cl-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
          max-width: 1400px;
          margin: 0 auto;
          padding: 1.25rem 2rem;
          border-bottom: 1px solid rgba(0, 56, 168, 0.12);
        }
        .cl-topbar__back {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #888888;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          transition: color 0.2s;
        }
        .cl-topbar__back:hover { color: #0038A8; }
        .cl-topbar__breadcrumb {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 400;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #bbbbbb;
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
          margin-bottom: 1.25rem;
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
          padding: 5rem 2rem;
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

        /* ── Enquiry ── */
        .cl-enquiry {
          background: #fafbfd;
          border-top: 1px solid rgba(0,56,168,0.12);
          padding: 5rem 2rem 6rem;
        }
        .cl-enquiry__inner { max-width: 760px; margin: 0 auto; }
        .cl-enquiry__header { margin-bottom: 3rem; }
        .cl-enquiry__eyebrow {
          display: block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #0038A8;
          margin-bottom: 0.75rem;
        }
        .cl-enquiry__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          margin: 0 0 1rem;
          line-height: 1.1;
        }
        .cl-enquiry__title-em { color: #0038A8; }
        .cl-enquiry__subtitle {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.9rem;
          font-weight: 300;
          line-height: 1.8;
          color: #666666;
          margin: 0;
        }

        /* ── Responsive ── */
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
          .cl-topbar { padding: 1rem 1.25rem; }
          .cl-hero__inner { padding: 2.5rem 1.25rem 2rem; }
          .cl-itinerary { padding: 3rem 1.25rem; }
          .cl-itinerary__grid { grid-template-columns: 1fr; }
          .cl-includes { padding: 3rem 1.25rem; }
          .cl-testimonies { padding: 3rem 1.25rem; }
          .cl-enquiry { padding: 3rem 1.25rem 4rem; }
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
