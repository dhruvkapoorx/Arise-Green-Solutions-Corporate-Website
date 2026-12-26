import type { Metadata } from "next";
import { FileCheck2, ShieldAlert } from "lucide-react";
import { COMPLIANCE_PLACEHOLDERS } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Certifications & Compliance",
  description:
    "Editable compliance and credentials register for Arise Green Solutions covering IEC, LMPC, EPR and CPCB CTE/CTO authorisations pending verification.",
};

export default function CertificationsPage() {
  return (
    <>
      <PageHero
        index="07"
        eyebrow="Certifications & Compliance"
        title="Transparent credentials register."
        description="Structured placeholders to publish verified registrations, environmental permissions, issuing authorities, validity dates and downloadable certificates once confirmed."
        ctaLabel="Request Documentation"
        ctaHref="/contact#enquiry-form"
      />

      <section className="py-20 bg-ivory border-b border-charcoal/12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="flex items-start gap-3 p-5 bg-copper/15 border border-copper/50 text-sm text-charcoal leading-relaxed">
            <ShieldAlert className="w-5 h-5 text-forest shrink-0 mt-0.5" />
            <div>
              <strong>Pre-Publication Verification Required:</strong> The company
              has previously referenced IEC, LMPC, EPR and CPCB-related
              permissions (including CTE, CTO and authorisation). No certificate
              numbers, official seals or compliance claims are fabricated on this
              page. Confirm exact current validity, issuing authority, applicable
              entity name and material scope before publishing live documents.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMPLIANCE_PLACEHOLDERS.map((item) => (
              <div
                key={item.title}
                className="border border-charcoal/16 bg-ivory-pure p-8 space-y-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <FileCheck2 className="w-5 h-5 text-emerald" />
                    <h2 className="font-display text-2xl font-medium text-charcoal">
                      {item.title}
                    </h2>
                  </div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] px-2.5 py-1 border border-charcoal/20 text-muted shrink-0">
                    Placeholder
                  </span>
                </div>

                <dl className="divide-y divide-charcoal/10 border-t border-b border-charcoal/10 text-sm">
                  <div className="py-3 grid grid-cols-3 gap-3">
                    <dt className="text-muted">Issuing Authority</dt>
                    <dd className="col-span-2 text-charcoal font-medium">{item.authority}</dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-3">
                    <dt className="text-muted">Reference No.</dt>
                    <dd className="col-span-2 font-mono text-xs text-forest">{item.reference}</dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-3">
                    <dt className="text-muted">Issue Date</dt>
                    <dd className="col-span-2 font-mono text-xs text-charcoal/75">{item.issueDate}</dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-3">
                    <dt className="text-muted">Validity</dt>
                    <dd className="col-span-2 font-mono text-xs text-charcoal/75">{item.validity}</dd>
                  </div>
                </dl>

                <p className="text-xs leading-relaxed text-muted">{item.scope}</p>

                <div className="pt-1">
                  <span className="inline-flex items-center text-xs font-mono text-muted border border-dashed border-charcoal/25 px-4 py-2">
                    [ATTACH VERIFIED PDF DOCUMENT BEFORE LAUNCH]
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
