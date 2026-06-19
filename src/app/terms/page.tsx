import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | a-tom. Content",
};

export default function TermsPage() {
  return (
    <section className="section-pad border-b border-border pt-32">
      <div className="mx-auto max-w-3xl">
        <p className="text-[11px] font-normal uppercase tracking-widest text-muted">
          Legal
        </p>
        <h1 className="display-md mt-3">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-sm text-muted">Last updated: May 2026</p>

        <div className="mt-12 space-y-10 text-base leading-8 text-muted">
          <div>
            <h2 className="heading-card mb-3">1. Services</h2>
            <p>
              a-tom. Content (&quot;we&quot;, &quot;us&quot;) provides video production,
              content strategy, and distribution services as agreed in individual
              project proposals or retainer agreements. The scope, deliverables, and
              timeline for each project are confirmed in writing before work begins.
            </p>
          </div>

          <div>
            <h2 className="heading-card mb-3">2. Payment Terms</h2>
            <p>
              Unless otherwise stated in a project agreement, payment is structured
              as 50% upfront before production begins and 50% upon delivery of final
              files. For monthly retainers, invoices are issued at the start of each
              month. Payments are due within 7 business days of invoice date.
            </p>
          </div>

          <div>
            <h2 className="heading-card mb-3">3. Intellectual Property</h2>
            <p>
              Upon receipt of full payment, all final deliverables produced for a
              client become the property of the client. a-tom. Content retains the
              right to use completed work in our portfolio and promotional materials
              unless explicitly agreed otherwise in writing.
            </p>
          </div>

          <div>
            <h2 className="heading-card mb-3">4. Revisions</h2>
            <p>
              Each project includes a defined number of revision rounds as specified
              in the project proposal. Additional revisions beyond the agreed number
              are billed at our standard hourly rate. Revisions must be requested
              within 14 days of delivery.
            </p>
          </div>

          <div>
            <h2 className="heading-card mb-3">5. Cancellation</h2>
            <p>
              If a client cancels a project after work has commenced, the upfront
              deposit is non-refundable. If a-tom. Content cancels a project, any
              upfront payments will be refunded in full. Either party may terminate a
              retainer agreement with 30 days&apos; written notice.
            </p>
          </div>

          <div>
            <h2 className="heading-card mb-3">6. Confidentiality</h2>
            <p>
              Both parties agree to keep confidential any proprietary business
              information shared during the course of the engagement. This
              obligation survives the termination of any project or agreement.
            </p>
          </div>

          <div>
            <h2 className="heading-card mb-3">7. Limitation of Liability</h2>
            <p>
              a-tom. Content&apos;s liability in connection with any project shall not
              exceed the total fees paid by the client for that project. We are not
              liable for any indirect, incidental, or consequential damages arising
              from the use of our services.
            </p>
          </div>

          <div>
            <h2 className="heading-card mb-3">8. Governing Law</h2>
            <p>
              These terms are governed by the laws of India. Any disputes shall be
              subject to the exclusive jurisdiction of courts in Mumbai, Maharashtra.
            </p>
          </div>

          <div>
            <h2 className="heading-card mb-3">9. Contact</h2>
            <p>
              Questions about these terms? Email us at{" "}
              <a
                href="mailto:hello@atomcontent.in"
                className="text-fg underline underline-offset-4"
              >
                hello@atomcontent.in
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
