import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions | Eagle's Wings Ministries UK",
  description:
    "Terms and conditions for donations and use of the Eagle's Wings Ministries UK website and services.",
};

export default function TermsPage() {
  return (
    <>
      <main className="legal-page">
        <header className="legal-header">
          <p className="legal-header__eyebrow">Eagle&apos;s Wings Ministries UK</p>
          <h1 className="legal-header__title">
            Terms &amp; <span className="legal-header__accent">Conditions</span>
          </h1>
        </header>

        <article className="legal-body">
          <section className="legal-section">
            <h2 className="legal-heading">Terms and Conditions of Donations</h2>
            <p className="legal-para">
              All contributions to Eagle&apos;s Wings Ministries UK are applied toward our charitable and ministry purposes, in accordance with applicable law.
            </p>
            <p className="legal-para">
              The Board of Directors of Eagle&apos;s Wings reserves the right to distribute funds as needed to further our charitable objectives.
            </p>
            <p className="legal-para">
              If you have any questions about a donation, please email{" "}
              <a href="mailto:contact@eagleswingsministries.org.uk" className="legal-link">
                contact@eagleswingsministries.org.uk
              </a>
              . Thank you for your generosity.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Use of Website &amp; Services</h2>
            <p className="legal-para">
              By accessing or using this website and any related resources, events, or communications provided by Eagle&apos;s Wings Ministries UK (&ldquo;Services&rdquo;), you agree to use them lawfully and respectfully, and not to disrupt, misuse, or attempt unauthorised access to our systems.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Intellectual Property</h2>
            <p className="legal-para">
              Unless otherwise stated, all written content, photography, videos, and materials published on this site belong to Eagle&apos;s Wings Ministries UK or its licensors. You may view and share links for personal, non-commercial, or ministry-encouragement purposes, provided proper attribution is given.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Third-Party Links</h2>
            <p className="legal-para">
              Our Services may contain links to third-party websites (such as donation processors, event registration pages, or newsletter forms). We are not responsible for the content or practices of external sites.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Privacy</h2>
            <p className="legal-para">
              Your use of our website and Services is also governed by our{" "}
              <Link href="/privacy" className="legal-link">
                Privacy Policy
              </Link>
              , which explains how we collect, use, and safeguard your personal information.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Limitation of Liability</h2>
            <p className="legal-para">
              Our website and materials are provided on an &ldquo;as is&rdquo; basis for general information and ministry engagement. To the fullest extent permitted by law, Eagle&apos;s Wings Ministries UK is not liable for any indirect or consequential loss arising from use of this website.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Changes to These Terms</h2>
            <p className="legal-para">
              We may update these terms and conditions from time to time. Continued use of the website following any changes constitutes acceptance of the updated terms. For any enquiries, contact{" "}
              <a href="mailto:contact@eagleswingsministries.org.uk" className="legal-link">
                contact@eagleswingsministries.org.uk
              </a>
              .
            </p>
          </section>
        </article>
      </main>

      <Footer />

      <style>{`
        .legal-page {
          background: #ffffff;
          color: #0a0a0a;
          min-height: 100vh;
          padding-top: 72px;
          font-family: var(--font-manrope), sans-serif;
        }
        .legal-header {
          max-width: 820px;
          margin: 0 auto;
          padding: 3.5rem 2rem 2rem;
          border-bottom: 1px solid rgba(0, 56, 168, 0.14);
        }
        .legal-header__eyebrow {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.26em;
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
          margin-bottom: 2.5rem;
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
