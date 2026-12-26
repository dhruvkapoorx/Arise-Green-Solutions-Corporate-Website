import type { Metadata } from "next";
import { COMPANY } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Website usage terms and service scope notices for Arise Green Solutions.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        index="L-02"
        eyebrow="Legal Documentation"
        title="Terms & Conditions"
        description="Draft template — confirm entity jurisdiction, registered address and counsel approval before live commercial publication."
      />
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-10 text-[15px] leading-relaxed text-charcoal/85">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-medium text-charcoal">
              1. Informational Purpose
            </h2>
            <p>
              Content on this website provides general information regarding{" "}
              {COMPANY.legalName}&apos;s e-waste management, metal recovery,
              resource recovery and electronics refurbishment services.
              Submitting an enquiry does not constitute a binding commercial
              contract or confirmed collection booking.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-medium text-charcoal">
              2. Operational Permissions & Material Acceptance
            </h2>
            <p>
              Acceptance, pickup, refurbishment or processing of any electronic
              waste or metallic category listed on this website remains subject
              to inspection, verified material condition, applicable regulatory
              permissions and written commercial agreement.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-medium text-charcoal">
              3. Intellectual Property
            </h2>
            <p>
              All original design elements, copy, visual compositions and code
              published on this website belong to {COMPANY.legalName} unless
              otherwise attributed and may not be reproduced without written
              permission.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-medium text-charcoal">
              4. Governing Details Placeholder
            </h2>
            <p>
              Registered Address: {COMPANY.addressPlaceholder}. Insert
              applicable governing law, jurisdiction and dispute resolution
              clauses prior to live commercial launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
