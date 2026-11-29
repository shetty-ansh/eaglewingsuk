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
  title: "Israel for Young Adults | Eagle\u2019s Wings Ministries UK",
  description:
    "A Holy Land pilgrimage for young adults aged 18\u201335 — immersive, affordable, and shaped to anchor the next generation in the unchanging story of Jesus.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT — replace with spreadsheet fetch later
// ─────────────────────────────────────────────────────────────────────────────

const HERO = {
  eyebrow: "For Young Adults \u00b7 Ages 18\u201335",
  title: "Encounter",
  titleAccent: "The Real",
  subtitle:
    "A generation is searching for something that holds. Israel is not just history — it is the ground of an unbroken claim: that Jesus of Nazareth rose from the dead, and that changes everything. Come and see for yourself.",
};

const HIGHLIGHTS = [
  {
    id: "01",
    icon: "\u2693",
    title: "The Empty Tomb",
    desc: "Stand in the place of the resurrection. Not an idea — a site. The stone was rolled away here.",
  },
  {
    id: "02",
    icon: "\u{1F30A}",
    title: "Galilee & the Sea",
    desc: "Worship on the water. Walk the hillside of the Beatitudes. The Sermon on the Mount is not an abstract ethic — it was preached on grass.",
  },
  {
    id: "03",
    icon: "\u{1F334}",
    title: "Gethsemane",
    desc: "Among two-thousand-year-old olive trees, process your own wrestlings in the garden where He prayed His.",
  },
  {
    id: "04",
    icon: "\ud83c\udfbc",
    title: "Worship & Community",
    desc: "Evening worship, shared meals, and conversations that go deep — built into every leg of the journey.",
  },
  {
    id: "05",
    icon: "\u{1F4D6}",
    title: "Scripture Come Alive",
    desc: "Every site unlocks a passage you thought you knew. Guides who live the land open the Word in situ.",
  },
  {
    id: "06",
    icon: "\u2764\ufe0f",
    title: "Safe & Well-Supported",
    desc: "Eagle\u2019s Wings leaders accompany every trip. You are known, cared for, and not just a seat on a coach.",
  },
];

const PHOTOS = [
  {
    id: "p1",
    src: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=900&h=700&fit=crop&crop=center",
    alt: "The Jordan River at the baptism site",
  },
  {
    id: "p2",
    src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=900&h=700&fit=crop&crop=center",
    alt: "Golden hour over the Sea of Galilee",
  },
  {
    id: "p3",
    src: "https://images.unsplash.com/photo-1562408590-e32931084e23?w=900&h=700&fit=crop&crop=center",
    alt: "Jerusalem walls at dusk",
  },
];

const TESTIMONIES: Testimonial[] = [
  {
    name: "Ellie R., 24",
    title: "University Student, Sheffield",
    description:
      "I went as a doubter. Not aggressively — just quietly uncertain. Standing at the tomb on Easter morning in Jerusalem, the doubt didn\u2019t get answered by an argument. It got answered by a place. By a fact.",
    imageUrl:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&h=600&fit=crop&crop=face",
  },
  {
    name: "Marcus T., 27",
    title: "Young Professional, London",
    description:
      "The Beatitudes hillside is where I finally understood that Jesus was not giving us morality — He was describing the life of the Kingdom. I read it every week now. It\u2019s a different text.",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&crop=face",
  },
  {
    name: "Naomi K., 22",
    title: "Youth Worker, Birmingham",
    description:
      "I made the best friends of my life on this trip. We went as strangers and came home as a family. I didn\u2019t expect that to be part of encountering Jesus — but it was completely part of it.",
    imageUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=600&fit=crop&crop=face",
  },
];

// ─────────────────────────────────────────────────────────────────────────────

export default function YoungAdultsPage() {
  return (
    <>
      <main className="ya-page">

        {/* ── Topbar ───────────────────────────────────────────── */}
        <div className="ya-topbar">
          <Link href="/visit-israel" className="ya-topbar__back">
            <span aria-hidden="true">&larr;</span> Visit Israel
          </Link>
          <span className="ya-topbar__breadcrumb">Young Adults</span>
        </div>

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="ya-hero">
          <div className="ya-hero__img-panel">
            <Image
              src={PHOTOS[0].src}
              alt={PHOTOS[0].alt}
              fill
              className="ya-hero__img"
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
            />
            <div className="ya-hero__img-overlay" aria-hidden="true" />
          </div>
          <div className="ya-hero__inner">
            <span className="ya-hero__eyebrow">{HERO.eyebrow}</span>
            <h1 className="ya-hero__title">
              {HERO.title}
              <br />
              <span className="ya-hero__title-em">{HERO.titleAccent}</span>
            </h1>
            <p className="ya-hero__subtitle">{HERO.subtitle}</p>
            <a href="#enquire" className="ya-hero__btn">
              Register interest &darr;
            </a>
          </div>
        </section>

        {/* ── Highlights grid ──────────────────────────────────── */}
        <section className="ya-highlights">
          <div className="ya-highlights__header">
            <span className="ya-highlights__eyebrow">What you&apos;ll experience</span>
            <h2 className="ya-highlights__title">More than sightseeing</h2>
          </div>
          <div className="ya-highlights__grid">
            {HIGHLIGHTS.map((h) => (
              <div key={h.id} className="ya-highlight">
                <span className="ya-highlight__icon" aria-hidden="true">{h.icon}</span>
                <span className="ya-highlight__num">{h.id}</span>
                <h3 className="ya-highlight__title">{h.title}</h3>
                <p className="ya-highlight__desc">{h.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Photography strip ────────────────────────────────── */}
        <div className="ya-photo-strip">
          {PHOTOS.map((p) => (
            <div key={p.id} className="ya-photo-strip__cell">
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="ya-photo-strip__img"
                sizes="(max-width: 580px) 100vw, 33vw"
              />
            </div>
          ))}
        </div>

        {/* ── Testimonies ──────────────────────────────────────── */}
        <section className="ya-testimonies">
          <div className="ya-testimonies__header">
            <span className="ya-testimonies__eyebrow">From those who went</span>
            <h2 className="ya-testimonies__title">
              Young adults who <span className="ya-testimonies__title-em">found Him</span>
            </h2>
          </div>
          <TestimonialCarousel testimonials={TESTIMONIES} />
        </section>

        {/* ── Practical band ───────────────────────────────────── */}
        <div className="ya-practical">
          <div className="ya-practical__inner">
            <div className="ya-practical__col">
              <span className="ya-practical__label">When</span>
              <p className="ya-practical__value">Annual trip — dates shared upon enquiry</p>
            </div>
            <div className="ya-practical__divider" aria-hidden="true" />
            <div className="ya-practical__col">
              <span className="ya-practical__label">Group size</span>
              <p className="ya-practical__value">Small groups (max 20) for a personal experience</p>
            </div>
            <div className="ya-practical__divider" aria-hidden="true" />
            <div className="ya-practical__col">
              <span className="ya-practical__label">Cost</span>
              <p className="ya-practical__value">Full details on enquiry. Bursary places available</p>
            </div>
            <div className="ya-practical__divider" aria-hidden="true" />
            <div className="ya-practical__col">
              <span className="ya-practical__label">Duration</span>
              <p className="ya-practical__value">8 days including flights &amp; full board</p>
            </div>
          </div>
        </div>

        {/* ── Enquiry form ─────────────────────────────────────── */}
        <section className="ya-enquiry" id="enquire">
          <div className="ya-enquiry__inner">
            <div className="ya-enquiry__header">
              <span className="ya-enquiry__eyebrow">Young Adults Pilgrimage</span>
              <h2 className="ya-enquiry__title">
                I want to <span className="ya-enquiry__title-em">go</span>
              </h2>
              <p className="ya-enquiry__subtitle">
                Fill in this short form and we&apos;ll send you full trip information within two working
                days. No commitment required — just the first step.
              </p>
            </div>
            <VisitIsraelForm audience="young-adults" />
          </div>
        </section>

      </main>

      <Footer />

      <style>{`
        .ya-page {
          background: #ffffff;
          min-height: 100vh;
          padding-top: 72px;
        }

        /* ── Topbar ── */
        .ya-topbar {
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
        .ya-topbar__back {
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
        .ya-topbar__back:hover { color: #0038A8; }
        .ya-topbar__breadcrumb {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 400;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #bbbbbb;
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
          margin-bottom: 1.25rem;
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

        /* ── Highlights grid ── */
        .ya-highlights {
          padding: 5rem 2rem;
          border-top: 1px solid rgba(0,56,168,0.1);
        }
        .ya-highlights__header { margin-bottom: 3rem; }
        .ya-highlights__eyebrow {
          display: block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #0038A8;
          margin-bottom: 0.6rem;
        }
        .ya-highlights__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.6rem, 3vw, 2.5rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          margin: 0;
        }
        .ya-highlights__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid rgba(0,56,168,0.15);
          border-left: 1px solid rgba(0,56,168,0.15);
          max-width: 1280px;
        }
        .ya-highlight {
          border-right: 1px solid rgba(0,56,168,0.15);
          border-bottom: 1px solid rgba(0,56,168,0.15);
          padding: 2.5rem 2rem;
        }
        .ya-highlight__icon {
          display: block;
          font-size: 1.5rem;
          margin-bottom: 0.75rem;
        }
        .ya-highlight__num {
          font-family: var(--font-primary), serif;
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: #0038A8;
          display: block;
          margin-bottom: 0.5rem;
        }
        .ya-highlight__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(0.9rem, 1.3vw, 1.1rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          margin: 0 0 0.9rem;
        }
        .ya-highlight__desc {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.84rem;
          font-weight: 300;
          line-height: 1.8;
          color: #555555;
          margin: 0;
        }

        /* ── Photo strip ── */
        .ya-photo-strip {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid rgba(0,56,168,0.1);
          border-left: 1px solid rgba(0,56,168,0.1);
        }
        .ya-photo-strip__cell {
          position: relative;
          aspect-ratio: 3 / 2;
          overflow: hidden;
          border-right: 1px solid rgba(0,56,168,0.1);
          border-bottom: 1px solid rgba(0,56,168,0.1);
          background: #e8ecf5;
        }
        .ya-photo-strip__img {
          object-fit: cover;
          object-position: center;
          transition: transform 0.6s ease;
        }
        .ya-photo-strip__cell:hover .ya-photo-strip__img { transform: scale(1.04); }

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

        /* ── Enquiry ── */
        .ya-enquiry {
          background: #fafbfd;
          border-top: 1px solid rgba(0,56,168,0.12);
          padding: 5rem 2rem 6rem;
        }
        .ya-enquiry__inner { max-width: 760px; margin: 0 auto; }
        .ya-enquiry__header { margin-bottom: 3rem; }
        .ya-enquiry__eyebrow {
          display: block;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #0038A8;
          margin-bottom: 0.75rem;
        }
        .ya-enquiry__title {
          font-family: var(--font-primary), serif;
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0a0a0a;
          margin: 0 0 1rem;
          line-height: 1.1;
        }
        .ya-enquiry__title-em { color: #0038A8; }
        .ya-enquiry__subtitle {
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.9rem;
          font-weight: 300;
          line-height: 1.8;
          color: #666666;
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
        @media (max-width: 900px) {
          .ya-hero { grid-template-columns: 1fr; min-height: unset; }
          .ya-hero__img-panel { height: 55vw; min-height: 300px; border-right: none; border-bottom: 1px solid rgba(0,56,168,0.12); }
          .ya-hero__inner { padding: 3rem 1.5rem 2.5rem; }
          .ya-highlights__grid { grid-template-columns: repeat(2, 1fr); }
          .ya-photo-strip { grid-template-columns: 1fr 1fr; }
          .ya-practical__inner { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 580px) {
          .ya-topbar { padding: 1rem 1.25rem; }
          .ya-hero__inner { padding: 2.5rem 1.25rem 2rem; }
          .ya-highlights { padding: 3rem 1.25rem; }
          .ya-highlights__grid { grid-template-columns: 1fr; }
          .ya-photo-strip { grid-template-columns: 1fr; }
          .ya-photo-strip__cell { aspect-ratio: 4/3; }
          .ya-testimonies { padding: 3rem 1.25rem; }
          .ya-practical { padding: 2.5rem 1.25rem; }
          .ya-practical__inner { grid-template-columns: 1fr; gap: 1.5rem; }
          .ya-enquiry { padding: 3rem 1.25rem 4rem; }
        }
      `}</style>
    </>
  );
}
