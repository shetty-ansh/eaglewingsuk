import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Eagle's Wings Ministries UK",
  description:
    "How Eagle's Wings Ministries UK collects, uses, shares, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <>
      <main className="legal-page">
        <header className="legal-header">
          <p className="legal-header__eyebrow">Eagle&apos;s Wings Ministries UK</p>
          <h1 className="legal-header__title">
            Privacy <span className="legal-header__accent">Policy</span>
          </h1>
        </header>

        <article className="legal-body">
          <section className="legal-section">
            <h2 className="legal-heading">About Us</h2>
            <p className="legal-para">
              Eagle&apos;s Wings Ministries UK (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;Eagle&apos;s Wings&rdquo;) is focused on (1) Prayer for the Peace of Jerusalem, (2) renewing the importance of spiritual community, and (3) fostering understanding across cultural divides, through social media, mailings, email, conferences, speaking engagements, and related forms of media and presentations.
            </p>
            <p className="legal-para">
              We care about protecting the personal information of our supporters and visitors who use our websites, events, or services (collectively, our &ldquo;Users&rdquo;). This privacy policy explains how your personal information is collected, shared, and used by us. If you have any questions about this privacy policy or our practices, please contact{" "}
              <a href="mailto:contact@eagleswingsministries.org.uk" className="legal-link">
                contact@eagleswingsministries.org.uk
              </a>
              .
            </p>
            <p className="legal-para">
              For the purposes of applicable data protection legislation (including UK GDPR and the EU General Data Protection Regulation 2016/679), Eagle&apos;s Wings Ministries UK is the data controller.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Information Covered by This Privacy Policy</h2>
            <p className="legal-para">
              This privacy policy covers personal information that we collect, use, and share from you across all websites, events, programmes, and services operated by Eagle&apos;s Wings Ministries UK (collectively, the &ldquo;Services&rdquo;). It does not cover how third-party sites or external platforms handle data independently.
            </p>
            <p className="legal-para">
              Where we use trusted third-party data processors (such as email delivery and donation processing providers), they process personal data strictly on our instructions and subject to appropriate data protection safeguards.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Information We Collect From You</h2>
            <h3 className="legal-subheading">Signing Up &amp; Enquiries</h3>
            <ul className="legal-list">
              <li>Contact details you provide before or during registration, newsletter sign-up, or trip/event enquiries (such as your name, church or organisation, email address, phone number, or location).</li>
              <li>Payment details provided when making a donation or registering for an event, processed securely through our payment partners.</li>
            </ul>

            <h3 className="legal-subheading">Website Visits &amp; Communications</h3>
            <ul className="legal-list">
              <li>Technical and usage information such as IP address, browser type and version, approximate location, pages viewed, referral links, and device type.</li>
              <li>Records of your communications with us, including emails, enquiry forms, and event or survey responses.</li>
            </ul>

            <h3 className="legal-subheading">Social Media &amp; Other Sources</h3>
            <ul className="legal-list">
              <li>Information you choose to share when interacting with us on social networking platforms, subject to your privacy settings on those platforms.</li>
              <li>Information you provide to us at events or through partner organisations with your consent.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">How We Use Your Information</h2>
            <p className="legal-para">
              We have a legitimate interest in operating effectively as a ministry and providing you with helpful updates and services. We use the information we collect to:
            </p>
            <ul className="legal-list">
              <li>Provide requested services, event registrations, and trip information.</li>
              <li>Send newsletters, ministry updates, and resources (with your consent where required by law).</li>
              <li>Process donations and maintain accurate financial and supporter records.</li>
              <li>Respond to enquiries, provide support, and administer our websites securely.</li>
              <li>Produce anonymised, aggregated insights to improve our communications and events.</li>
            </ul>
            <p className="legal-para">
              Payment information you provide is used solely to process your donation or registration.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Sharing of Information</h2>
            <p className="legal-para">
              We never sell your personal information. We only share personal information where necessary with:
            </p>
            <ul className="legal-list">
              <li><strong>Within Eagle&apos;s Wings:</strong> relevant team members and ministry affiliates, with your consent where required.</li>
              <li><strong>Trusted service providers:</strong> vendors supporting email communications, event hosting, and secure payment processing under confidentiality obligations.</li>
              <li><strong>Legal obligations:</strong> courts, law enforcement, or regulators when required by applicable law or reasonably necessary to protect rights, safety, or property.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Security</h2>
            <p className="legal-para">
              While no internet transmission is completely guaranteed to be secure, we take appropriate technical and organisational measures to protect your personal information against loss, theft, or unauthorised access, including encrypted transmission (TLS) for financial and form data.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Cookies &amp; Tracking Technologies</h2>
            <p className="legal-para">
              We may use essential cookies and basic analytics technologies to ensure our website functions properly and to understand how visitors use it. You can manage or disable cookies at any time through your browser settings.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Your Choices &amp; Opt-Out</h2>
            <p className="legal-para">
              You may opt out of marketing or newsletter emails at any time using the unsubscribe link in any email footer or by contacting{" "}
              <a href="mailto:contact@eagleswingsministries.org.uk" className="legal-link">
                contact@eagleswingsministries.org.uk
              </a>
              . Essential transactional or event-related messages may still be sent where needed to fulfil a request or registration.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Retention of Personal Information</h2>
            <p className="legal-para">
              We retain personal information only for as long as necessary to provide our services, fulfil the purposes described in this policy, and comply with legal, accounting, or reporting requirements.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Your Rights</h2>
            <p className="legal-para">
              Where applicable data protection law (such as UK GDPR / EU GDPR) applies, you have the right to:
            </p>
            <ul className="legal-list">
              <li><strong>Access:</strong> request a copy of the personal data we hold about you.</li>
              <li><strong>Correction:</strong> request correction of inaccurate or incomplete information.</li>
              <li><strong>Erasure:</strong> request deletion of your personal data where there is no overriding legal reason to retain it.</li>
              <li><strong>Restriction &amp; Objection:</strong> ask us to restrict or stop processing your data, including for direct communications.</li>
              <li><strong>Portability:</strong> request transfer of data you provided in a structured, machine-readable format where technically feasible.</li>
              <li><strong>Withdrawal of Consent:</strong> withdraw consent at any time by emailing{" "}
                <a href="mailto:contact@eagleswingsministries.org.uk" className="legal-link">
                  contact@eagleswingsministries.org.uk
                </a>
                .
              </li>
            </ul>
            <p className="legal-para">
              We may ask you to verify your identity before fulfilling a rights request.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Third-Party Links</h2>
            <p className="legal-para">
              Our website may link to external sites (such as donation processors, newsletter forms, or video platforms). We do not control those third-party sites and encourage you to review their privacy policies.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-heading">Complaints &amp; Changes to This Policy</h2>
            <p className="legal-para">
              If you have a concern or complaint about how we handle your personal information, please contact us at{" "}
              <a href="mailto:contact@eagleswingsministries.org.uk" className="legal-link">
                contact@eagleswingsministries.org.uk
              </a>
              . We may update this privacy policy from time to time; continued use of our Services constitutes acceptance of any updates.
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
        .legal-subheading {
          font-size: 0.92rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0038A8;
          margin: 1.4rem 0 0.6rem;
        }
        .legal-para {
          font-size: 0.96rem;
          line-height: 1.8;
          color: #333333;
          margin: 0 0 1rem;
        }
        .legal-list {
          margin: 0 0 1rem;
          padding-left: 1.25rem;
          color: #333333;
          font-size: 0.95rem;
          line-height: 1.8;
        }
        .legal-list li {
          margin-bottom: 0.45rem;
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
