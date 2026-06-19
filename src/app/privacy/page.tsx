import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | a-tom. Content",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section-pad border-b border-border pt-32">
      <div className="mx-auto max-w-3xl">
        <p className="text-[11px] font-normal uppercase tracking-widest text-muted">
          Legal
        </p>
        <h1 className="display-md mt-3">Privacy Policy</h1>
        <p className="mt-2 text-sm text-muted">Last updated: May 2026</p>

        <div className="mt-12 space-y-10 text-base leading-8 text-muted">
          <div>
            <h2 className="heading-card mb-3">1. Information We Collect</h2>
            <p>
              When you contact us through our website, we collect information you
              provide including your name, email address, phone number, and any
              details you share about your project. We also collect standard web
              analytics data (page views, browser type, referring URLs) through
              privacy-respecting analytics tools.
            </p>
          </div>

          <div>
            <h2 className="heading-card mb-3">2. How We Use Your Information</h2>
            <p>
              We use the information you provide solely to respond to your enquiry,
              deliver agreed services, and send you relevant updates about a-tom.
              Content (which you can opt out of at any time). We do not sell, rent,
              or share your personal data with third parties for marketing purposes.
            </p>
          </div>

          <div>
            <h2 className="heading-card mb-3">3. Data Storage & Security</h2>
            <p>
              Your data is stored securely on servers located in India. We implement
              industry-standard security measures including encrypted transmission
              (HTTPS) and access controls. We retain contact and project data for up
              to 3 years after the end of a client relationship.
            </p>
          </div>

          <div>
            <h2 className="heading-card mb-3">4. Cookies</h2>
            <p>
              Our website uses only functional cookies required for the site to
              operate correctly. We do not use advertising or tracking cookies. You
              can disable cookies in your browser settings, though some site
              functionality may be affected.
            </p>
          </div>

          <div>
            <h2 className="heading-card mb-3">5. Your Rights</h2>
            <p>
              You have the right to access, correct, or delete any personal
              information we hold about you. To make a request, email us at{" "}
              <a
                href="mailto:hello@atomcontent.in"
                className="text-fg underline underline-offset-4"
              >
                hello@atomcontent.in
              </a>
              . We will respond within 30 days.
            </p>
          </div>

          <div>
            <h2 className="heading-card mb-3">6. Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites (LinkedIn,
              Instagram, YouTube). We are not responsible for the privacy practices
              of those sites and encourage you to review their policies separately.
            </p>
          </div>

          <div>
            <h2 className="heading-card mb-3">7. Contact</h2>
            <p>
              For any privacy-related questions, contact us at{" "}
              <a
                href="mailto:hello@atomcontent.in"
                className="text-fg underline underline-offset-4"
              >
                hello@atomcontent.in
              </a>{" "}
              or call{" "}
              <a href="tel:+919121601070" className="text-fg underline underline-offset-4">
                +91 91216 01070
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
