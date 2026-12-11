import Link from "next/link";
import type { Metadata } from "next";
import { Lora, Playfair_Display } from "next/font/google";
import Footer from "@/components/Footer";

const lora = Lora({ subsets: ["latin"], variable: "--font-cv-body", display: "swap" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cv-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The God Who Keeps His Word | Eagle's Wings Ministries UK",
  description:
    "Why covenant is the thread that holds the Bible together, and what it means for the land and its people. By Mike Omoniyi, Director, Eagles' Wings UK.",
};

// Project photos (web-sized copies in public/images/)
const HERO_IMG = "/images/our-story-web.jpg"; // Jerusalem panorama from the Mount of Olives
const SYNAGOGUE_IMG = "/images/about-hero-web.jpg"; // Hand on the Western Wall stones
const OLIVE_IMG = "/images/israel3-web.jpg"; // Olive terraces below the city wall
const END_IMG = "/images/visit-leaders-web.jpg"; // Praying together at the Western Wall

export default function CovenantPage() {
  return (
    <>
      <main className={`cv-page ${lora.variable} ${playfair.variable}`}>

        {/* ── Hero ───────────────────────────────────────────── */}
        <section className="cv-hero">
          <img
            src={HERO_IMG}
            alt="A group gathered on the Mount of Olives listening to a teacher, with Jerusalem and the golden dome spread out below"
            className="cv-hero__img"
          />
          <div className="cv-hero__shade" aria-hidden="true" />
          <div className="cv-hero__text">
            <span className="cv-hero__kicker">Covenant</span>
            <h1 className="cv-hero__title">
              The God Who <span className="cv-gold-text">Keeps His Word</span>
            </h1>
          </div>
        </section>

        {/* ── Opening ────────────────────────────────────────── */}
        <article className="cv-body">
          <p className="cv-body__para cv-body__para--lead">
            Why covenant is the thread that holds the Bible together, and what it means for{" "}
            <mark className="cv-mark">the land and its people</mark>.
          </p>
          <p className="cv-body__byline">
            By Mike Omoniyi, Director, Eagles&apos; Wings UK
          </p>

          <p className="cv-body__para cv-dropcap">
            I went to Israel in 2024 as something of a <strong>sceptic</strong>. I had planted churches and taught the Bible for years, and if you had asked me, I would have said the Jewish people and the land they came from belonged mostly to the first half of my Bible. They were the backdrop, and the real story started in Matthew.
          </p>
          <p className="cv-body__para">
            Then I found myself out on the Sea of Galilee. I had pictured that water hundreds of times, in sermons I had preached and stories I had known since childhood, and in my mind&apos;s eye it had always been somewhere slightly unreal. Now it was simply there, with wind coming off it and hills around it, entirely indifferent to how I had imagined it. <strong>A place I had treated as scenery turned out to have an address.</strong>
          </p>
          <p className="cv-body__para">
            The apostle Paul writes about a veil that lies over the heart when Scripture is read. I had always taken that as a comment about other people. Out on that water I began to suspect it described me, and the only phrase I have for what followed is that <mark className="cv-mark">the veil was lifted</mark>. Some time later I spent ten weeks walking a group through the whole story of Israel, from Abraham to the present day, largely because I needed to walk through it myself. One word surfaced in every session, and that word was <strong className="cv-gold-text">covenant</strong>.
          </p>

          <h2 className="cv-body__heading">
            <span className="cv-body__num">01</span>
            Abram slept while God signed
          </h2>
          <p className="cv-body__para">
            The story begins in Genesis 12 with a promise to one man. God tells Abram he will give him <strong>a land, a people and a blessing</strong> that will reach every family on earth. Three chapters later the promise is sealed in a ceremony that would have been familiar across the ancient world. Animals were divided, and the two parties to an agreement walked between the pieces together, each accepting the consequences if they broke their word.
          </p>
          <p className="cv-body__para">
            Genesis 15 breaks the custom at the crucial point. Abram falls into a deep sleep, and God passes between the pieces alone. Abram slept while God signed. Whatever else a covenant is, this one rests on the faithfulness of a single party, and Abram is not that party.
          </p>

          <blockquote className="cv-quote">
            <span className="cv-quote__mark" aria-hidden="true">&ldquo;</span>
            Abram slept while God signed.
          </blockquote>

          <p className="cv-body__para">
            Everything afterwards grows from that night. The law at Sinai, the throne promised to David and even the long grief of exile all sit inside a relationship God bound himself to <em>before Israel had done anything to deserve it</em>.
          </p>

          <h2 className="cv-body__heading">
            <span className="cv-body__num">02</span>
            If He could walk away from them
          </h2>
          <p className="cv-body__para">
            For much of its history the Church has taught, sometimes openly and often by assumption, that God eventually tired of Israel and transferred his affections to us. I absorbed a version of that without ever being told it directly. The difficulty is that Scripture will not cooperate. Through Jeremiah, God says Israel will cease to be a nation before him only when the sun, moon and stars stop keeping their order. Paul asks outright whether God has rejected his people and answers, <strong>&ldquo;By no means.&rdquo;</strong> A few paragraphs later he writes that the gifts and the calling of God are irrevocable.
          </p>

          <blockquote className="cv-quote cv-quote--scripture">
            <span className="cv-quote__mark" aria-hidden="true">&ldquo;</span>
            The gifts and the calling of God are irrevocable.
            <cite className="cv-quote__cite">Romans 11:29</cite>
          </blockquote>

          <p className="cv-body__para">
            This matters far beyond the question of Israel. <mark className="cv-mark">If God could walk away from his promises to them, none of us should sleep easily about his promises to us.</mark> The security I have in Christ stands on the same character that has kept faith with the Jewish people through four thousand years of their failure and ours.
          </p>
        </article>

        <figure className="cv-band">
          <img
            src={SYNAGOGUE_IMG}
            alt="A visitor wearing an Eagles' Wings cap rests a hand on the ancient stones of the Western Wall"
            className="cv-band__img"
            style={{ objectPosition: "50% 45%" }}
          />
          <figcaption className="cv-band__caption">
            Stones that have heard four thousand years of prayer &mdash; <em>real places, real people</em>
          </figcaption>
        </figure>

        {/* ── Middle Sections ────────────────────────────────── */}
        <article className="cv-body cv-body--cont">
          <h2 className="cv-body__heading">
            <span className="cv-body__num">03</span>
            The land and the people in it
          </h2>
          <p className="cv-body__para">
            Covenant also explains why a strip of land on the eastern Mediterranean keeps appearing in a book about the salvation of the world. God&apos;s promises were never abstractions. They came with <strong>soil, borders, a city and a family name</strong>, and the land remains a standing reminder that he deals in real places and real people.
          </p>
          <p className="cv-body__para">
            I want to be careful here. Holding to covenant does not hand Christians a political programme, and it settles no argument about any particular government or policy. The same Scriptures that promise the land also command justice, mercy and care for the stranger, and that land is home today to Jews, Arabs, Druze, Christians and many others, every one of them made in God&apos;s image. <mark className="cv-mark">Covenant gives us a reason to love the place and everyone in it, and no excuse to stop thinking.</mark>
          </p>
        </article>

        <figure className="cv-band">
          <img
            src={OLIVE_IMG}
            alt="Olive trees growing on stone terraces beneath the wall of Jerusalem"
            className="cv-band__img"
            style={{ objectPosition: "50% 60%" }}
          />
          <figcaption className="cv-band__caption">
            The olive tree of Romans 11 &mdash; <em>the root that holds us up</em>
          </figcaption>
        </figure>

        <article className="cv-body cv-body--cont">
          <h2 className="cv-body__heading">
            <span className="cv-body__num">04</span>
            What it changed in me
          </h2>
          <p className="cv-body__para">
            Seeing God as covenantal rearranged three relationships. <strong>My relationship with him</strong> became steadier, because I stopped imagining a God who revises his commitments. <strong>My relationship with Scripture</strong> widened, because the Old Testament stopped being a prologue and became the family history I had been grafted into. That is Paul&apos;s own picture in Romans 11, where Gentile believers are wild branches joined to an old olive tree and are warned never to look down on the root that holds them up.
          </p>
          <p className="cv-body__para">
            The third change was in <strong>how I saw Jewish people</strong>. They had been characters in my Bible. They became neighbours, and in a real sense <mark className="cv-mark">elder brothers and sisters</mark> in a story that began long before the Church existed.
          </p>

          <h2 className="cv-body__heading">
            <span className="cv-body__num">05</span>
            A special friendship
          </h2>
          <p className="cv-body__para">
            The name Israel was given to Jacob after a night spent wrestling with God, and it means something close to <strong>&ldquo;one who struggles with God&rdquo;</strong>. I find that deeply encouraging. Covenant is an invitation into close wrestling: with hard texts, with a painful history and with one another. Christians and Jews will not agree on everything, most obviously on who Jesus is, and friendship worth the name does not ask us to pretend otherwise.
          </p>
        </article>

        <figure className="cv-band cv-band--tall">
          <img
            src={END_IMG}
            alt="Christian visitors and a Jewish worshipper praying side by side at the Western Wall"
            className="cv-band__img"
            style={{ objectPosition: "50% 40%" }}
          />
          <figcaption className="cv-band__caption">
            Standing beside them &mdash; <em>friendship worth the name turns up</em>
          </figcaption>
        </figure>

        <article className="cv-body cv-body--cont">
          <p className="cv-body__para">
            It does ask us to turn up. Christian England has a long record of contempt towards Jewish people, from the massacre at York in 1190 to the expulsion of 1290, and that record cannot be answered with polite indifference. What answers it is <strong>philosemitism</strong> in the plainest sense: a settled, practical love for the Jewish people, shown in <mark className="cv-mark">friendship, shared tables, honest conversation and standing beside them when it costs something.</mark>
          </p>
          <p className="cv-body__para">
            That is what Eagles&apos; Wings UK exists to encourage. There is a special relationship between Christians and Jews because the same God made promises that hold us both.
          </p>

          <div className="cv-closing">
            <span className="cv-closing__rule" aria-hidden="true" />
            <p className="cv-closing__text">
              He has kept his word to them.
              <br />
              <span className="cv-gold-text">Our part is to live as though we believe it.</span>
            </p>
            <span className="cv-closing__rule" aria-hidden="true" />
          </div>
        </article>

        <div className="cv-cta">
          <Link href="/#reach-out" className="cv-cta__btn">Reach Out</Link>
          <Link href="/about" className="cv-cta__btn cv-cta__btn--ghost">About Us</Link>
        </div>

      </main>

      <Footer />

      <style>{`
        .cv-page {
          --cv-gold: #B8892B;
          --cv-gold-light: #E9C46A;
          --cv-navy: #0038A8;
          --cv-serif: var(--font-cv-body), Georgia, serif;
          --cv-display: var(--font-cv-display), Georgia, serif;
          background: #fffdf8;
          min-height: 100vh;
          padding-top: 72px;
          font-family: var(--font-manrope), sans-serif;
          color: #0a0a0a;
        }

        /* ── Hero ─ */
        .cv-hero {
          position: relative;
          height: 66vh;
          min-height: 420px;
          max-height: 700px;
          overflow: hidden;
          background: #0b1424;
        }
        .cv-hero__img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 18%;
        }
        .cv-hero__shade {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(to top, rgba(8,14,30,0.88) 0%, rgba(8,14,30,0.35) 45%, rgba(8,14,30,0.1) 100%);
        }
        .cv-hero__text {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          max-width: 860px;
          margin: 0 auto;
          padding: 0 2rem 3rem;
        }
        .cv-hero__kicker {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.32em;
          text-transform: uppercase;
          color: var(--cv-gold-light);
          margin-bottom: 1rem;
          padding-bottom: 0.6rem;
          border-bottom: 2px solid var(--cv-gold-light);
        }
        .cv-hero__title {
          margin: 0;
          font-family: var(--cv-display);
          font-size: clamp(2.3rem, 5.8vw, 4.6rem);
          font-weight: 800;
          line-height: 1.08;
          color: #ffffff;
          text-shadow: 0 2px 24px rgba(0,0,0,0.35);
        }
        .cv-gold-text {
          color: var(--cv-gold);
          font-style: italic;
        }
        .cv-hero__title .cv-gold-text { color: var(--cv-gold-light); }

        /* ── Covenant text ─ */
        .cv-body {
          max-width: 720px;
          margin: 0 auto;
          padding: 4.5rem 2rem 1rem;
        }
        .cv-body--cont { padding-top: 1rem; }
        .cv-body__byline {
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--cv-navy);
          margin: 0 0 2.75rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid rgba(184, 137, 43, 0.4);
        }
        .cv-body__heading {
          font-family: var(--cv-display);
          font-size: clamp(1.7rem, 3.2vw, 2.3rem);
          font-weight: 800;
          color: #0a0a0a;
          line-height: 1.2;
          margin: 4rem 0 1.5rem;
        }
        .cv-body--cont > .cv-body__heading:first-child { margin-top: 0; }
        .cv-body__num {
          display: block;
          font-family: var(--font-primary), sans-serif;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.3em;
          color: var(--cv-gold);
          margin-bottom: 0.7rem;
        }
        .cv-body__num::after {
          content: "";
          display: block;
          width: 44px;
          height: 2px;
          background: var(--cv-gold);
          margin-top: 0.7rem;
        }
        .cv-body__para {
          font-family: var(--cv-serif);
          font-size: clamp(1.05rem, 1.3vw, 1.18rem);
          font-weight: 400;
          line-height: 1.9;
          color: #2b2b2b;
          margin: 0 0 1.7rem;
        }
        .cv-body__para strong { color: #0a0a0a; font-weight: 700; }
        .cv-body__para--lead {
          font-family: var(--cv-display);
          font-size: clamp(1.3rem, 2.1vw, 1.65rem);
          font-style: italic;
          font-weight: 500;
          line-height: 1.55;
          color: #0a0a0a;
          margin-bottom: 1.2rem;
        }
        .cv-gold-text { font-weight: 700; }

        /* golden highlighter */
        .cv-mark {
          color: inherit;
          font-weight: 600;
          background: linear-gradient(transparent 58%, rgba(233, 196, 106, 0.6) 58%);
          padding: 0 0.1em;
          -webkit-box-decoration-break: clone;
          box-decoration-break: clone;
        }

        /* drop cap */
        .cv-dropcap::first-letter {
          font-family: var(--cv-display);
          font-weight: 800;
          font-size: 4.6em;
          line-height: 0.82;
          float: left;
          padding: 0.08em 0.12em 0 0;
          color: var(--cv-gold);
        }

        /* pull quotes */
        .cv-quote {
          position: relative;
          margin: 3rem 0;
          padding: 1.5rem 0 1.5rem 2rem;
          border-left: 3px solid var(--cv-gold);
          font-family: var(--cv-display);
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          font-style: italic;
          font-weight: 600;
          line-height: 1.3;
          color: #0a0a0a;
        }
        .cv-quote__mark {
          position: absolute;
          top: -0.5rem;
          left: 1.4rem;
          font-size: 5rem;
          line-height: 1;
          color: var(--cv-gold-light);
          opacity: 0.55;
          pointer-events: none;
        }
        .cv-quote > :not(.cv-quote__mark) { position: relative; }
        .cv-quote__cite {
          display: block;
          margin-top: 0.9rem;
          font-family: var(--font-manrope), sans-serif;
          font-size: 0.78rem;
          font-style: normal;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--cv-gold);
        }

        /* ── Full-width photo bands ─ */
        .cv-band {
          position: relative;
          margin: 4rem 0;
          height: 52vh;
          min-height: 300px;
          max-height: 560px;
          overflow: hidden;
        }
        .cv-band--tall { max-height: 620px; height: 60vh; }
        .cv-band__img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .cv-band::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(8,14,30,0.7) 0%, rgba(8,14,30,0) 40%);
          pointer-events: none;
        }
        .cv-band__caption {
          position: absolute;
          z-index: 1;
          left: 0;
          right: 0;
          bottom: 0;
          max-width: 860px;
          margin: 0 auto;
          padding: 0 2rem 1.5rem;
          font-family: var(--cv-display);
          font-size: clamp(1rem, 1.6vw, 1.3rem);
          color: #fff;
        }
        .cv-band__caption em { color: var(--cv-gold-light); }

        /* ── Closing ─ */
        .cv-closing {
          text-align: center;
          margin: 3.5rem 0 1rem;
        }
        .cv-closing__rule {
          display: block;
          width: 64px;
          height: 2px;
          background: var(--cv-gold);
          margin: 0 auto;
        }
        .cv-closing__text {
          font-family: var(--cv-display);
          font-size: clamp(1.4rem, 2.6vw, 2rem);
          font-weight: 700;
          line-height: 1.5;
          color: #0a0a0a;
          margin: 1.75rem 0;
        }

        /* ── CTA ─ */
        .cv-cta {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
          padding: 2rem 2rem 6rem;
        }
        .cv-cta__btn {
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          padding: 0.95rem 2.3rem;
          border-radius: 2px;
          background: var(--cv-navy);
          color: #ffffff;
          border: 1.5px solid var(--cv-navy);
          transition: background 0.25s, color 0.25s;
        }
        .cv-cta__btn:hover { background: #002a80; border-color: #002a80; }
        .cv-cta__btn--ghost { background: transparent; color: var(--cv-navy); }
        .cv-cta__btn--ghost:hover { background: rgba(0,56,168,0.08); color: var(--cv-navy); }

        @media (max-width: 760px) {
          .cv-hero { height: 58vh; }
          .cv-hero__text { padding: 0 1.25rem 2rem; }
          .cv-body { padding: 3rem 1.25rem 0.5rem; }
          .cv-body--cont { padding-top: 0.5rem; }
          .cv-band { margin: 2.5rem 0; height: 38vh; }
          .cv-band__caption { padding: 0 1.25rem 1.1rem; }
          .cv-quote { padding-left: 1.25rem; }
          .cv-quote__mark { left: 0.6rem; }
          .cv-cta { padding: 2rem 1.25rem 4.5rem; }
        }
      `}</style>
    </>
  );
}
