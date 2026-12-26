import type { Metadata } from "next";
import { COMPANY } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Arise Green Solutions collects, uses and protects business enquiry information submitted through this website.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        index="L-01"
        eyebrow="Legal Documentation"
        title="Privacy Policy"
        description="Draft template — review with qualified legal counsel and insert verified company entity details prior to live publication."
      />
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-10 text-[15px] leading-relaxed text-charcoal/85">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-medium text-charcoal">
              1. Information We Collect
            </h2>
            <p>
              When you submit a business enquiry through {COMPANY.legalName}, we
              collect the contact details, organisation name, material
              descriptions, estimated quantities, optional file attachments and
              preferred communication method you provide voluntarily.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-medium text-charcoal">
              2. How We Use Information
            </h2>
            <p>
              Submitted information is used solely to review your collection,
              procurement, recycling, refurbishment or partnership enquiry,
              coordinate quotations, and communicate through your chosen contact
              channel.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-medium text-charcoal">
              3. Storage & Security
            </h2>
            <p>
              Enquiry submissions are processed server-side with validation,
              spam screening and formula-injection sanitisation before being
              recorded in our internal lead register (such as Google Sheets)
              managed exclusively by authorised personnel. We do not sell
              personal or corporate enquiry data to third parties.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-medium text-charcoal">
              4. Contact for Data Requests
            </h2>
            <p>
              To request correction or removal of submitted enquiry records,
              contact {COMPANY.legalName} at{" "}
              <a
                href={`mailto:${COMPANY.provisionalPrimaryEmail}`}
                className="text-emerald font-medium underline underline-offset-2"
              >
                {COMPANY.provisionalPrimaryEmail}
              </a>{" "}
              (provisional contact — confirm verified email before publishing).
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
