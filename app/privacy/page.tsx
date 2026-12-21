import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Eagles' Wings UK",
  description:
    "How Eagles' Wings UK collects, uses, shares, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <>
      <main className="legal-page">
        <header className="legal-header">
          <p className="legal-header__eyebrow">Last updated: December 2026</p>
          <h1 className="legal-header__title">
            Privacy <span className="legal-header__accent">Policy</span>
          </h1>
        </header>

        <article className="legal-body">
          <section className="legal-section">
            <p className="legal-para">
              This policy explains what personal information we collect through this website, why we collect it and what we do with it. We have tried to keep it short and plain.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Who we are</h2>
            <p className="legal-para">
              Eagles&apos; Wings UK is the British expression of Eagles&apos; Wings, a Christian ministry based in the United States. Until a separate UK organisation is registered, the website is operated by Eagles&apos; Wings (Eagles Wings International Inc., a registered 501(c)(3) non-profit, EIN 16-1462696), P.O. Box 450, Clarence, NY 14031, USA. Eagles&apos; Wings is the controller of the personal information described here. You can contact us about anything in this policy at{" "}
              <a href="mailto:momoniyi@eagleswings.org" className="legal-link">
                momoniyi@eagleswings.org
              </a>
              .
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">What we collect and why</h2>
            <p className="legal-para">
              <strong>Mailing list.</strong> If you sign up for updates we keep your name and email address so that we can send you news, events and stories. We do this with your consent, and every email includes a link to unsubscribe.
            </p>
            <p className="legal-para">
              <strong>Enquiries.</strong> If you fill in a form on this site we collect your name, your email address and whatever else you choose to tell us, which may include the church you attend. We use this only to reply to you and to arrange whatever you have asked about. Because the name of your church can indicate your religious beliefs, we treat it with particular care and use it only with your explicit consent, which you give by sending the form.
            </p>
            <p className="legal-para">
              <strong>Events.</strong> If you book a place at an event we collect the details needed to manage your booking. Bookings may be handled by a third-party ticketing service with its own privacy policy.
            </p>
            <p className="legal-para">
              <strong>Donations.</strong> When online giving is available, payments will be handled by a secure payment provider. We receive your name, contact details and the amount given, but we never see or store your card details.
            </p>
            <p className="legal-para">
              <strong>Website use.</strong> With your permission we use cookies to understand how the site is used and to play embedded films. See the cookie section below.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Who we share it with</h2>
            <p className="legal-para">
              We never sell personal information. We share it only with trusted service providers who help us run the website and our work, such as our email, website hosting, analytics, ticketing and payment services, and only so far as they need it to do that job.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Where your information is kept</h2>
            <p className="legal-para">
              Eagles&apos; Wings is based in the United States, and some of our service providers are too, so your information will be stored and used outside the UK. Where that happens we rely on the safeguards UK data protection law requires.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">How long we keep it</h2>
            <p className="legal-para">
              We keep mailing list details until you unsubscribe, enquiry details for up to two years after our last contact with you, and donation records for as long as the law requires.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Your rights</h2>
            <p className="legal-para">
              You can ask us for a copy of the information we hold about you, ask us to correct or delete it, object to how we use it, or withdraw your consent at any time. Write to{" "}
              <a href="mailto:momoniyi@eagleswings.org" className="legal-link">
                momoniyi@eagleswings.org
              </a>{" "}
              and we will respond within one month.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Complaints</h2>
            <p className="legal-para">
              If you are unhappy with how we have handled your information, please tell us first at the address above. We will acknowledge your complaint within 30 days and reply as soon as we can. You also have the right to complain to the Information Commissioner&apos;s Office at{" "}
              <a
                href="https://ico.org.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="legal-link"
              >
                ico.org.uk
              </a>
              .
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Cookies</h2>
            <p className="legal-para">
              Some cookies are essential for the site to work and are always on. Others are optional: analytics cookies, which show us which pages people visit, and media cookies, which are set by the video service when you play a film. Optional cookies are used only if you accept them, and you can change your choice at any time through the &ldquo;Cookie settings&rdquo; link at the foot of every page.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Changes</h2>
            <p className="legal-para">
              We will update this page if what we do changes, and the date at the top will show when.
            </p>
          </section>
        </article>
      </main>
      <Footer />

      <style>{`
        .legal-page {
          background: #ffffff;
          color: #0a0a0a;
          padding-top: 72px;
          min-height: 100vh;
          font-family: var(--font-manrope), sans-serif;
        }
        .legal-header {
          max-width: 820px;
          margin: 0 auto;
          padding: 3.5rem 2rem 2rem;
          border-bottom: 1px solid rgba(0, 56, 168, 0.12);
        }
        .legal-header__eyebrow {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: #0038A8;
          margin: 0 0 0.75rem;
        }
        .legal-header__title {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(2.2rem, 5vw, 3.6rem);
          font-weight: 900;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          line-height: 1.08;
          margin: 0;
        }
        .legal-header__accent {
          color: #0038A8;
        }
        .legal-body {
          max-width: 820px;
          margin: 0 auto;
          padding: 2.5rem 2rem 5rem;
        }
        .legal-section {
          margin-bottom: 2.25rem;
        }
        .legal-heading {
          font-family: var(--font-primary), sans-serif;
          font-size: clamp(1.15rem, 2vw, 1.45rem);
          font-weight: 800;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #0a0a0a;
          margin: 0 0 0.9rem;
        }
        .legal-para {
          font-size: 0.96rem;
          line-height: 1.8;
          color: #333333;
          margin: 0 0 1rem;
        }
        .legal-link {
          color: #0038A8;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        @media (max-width: 640px) {
          .legal-header { padding: 2.5rem 1.25rem 1.5rem; }
          .legal-body { padding: 2rem 1.25rem 3.5rem; }
        }
      `}</style>
    </>
  );
}
