import type { Metadata } from "next";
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMPLIANCE_PLACEHOLDERS.map((item) => (
              <div
                key={item.title}
                className="border border-charcoal/16 bg-ivory-pure p-8 space-y-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <h2 className="font-display text-2xl font-medium text-charcoal">
                      {item.title}
                    </h2>
                  </div>
                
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
                    <dd className="col-span-2 font-mono text-xs text-green-600 ">{item.validity}</dd>
                  </div>
                </dl>

                <p className="text-xs leading-relaxed text-muted">{item.scope}</p>

               <div className="pt-1">
  {item.pdf ? (
    <a
      href={item.pdf}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center text-xs font-mono text-forest underline border border-charcoal/25 px-4 py-2"
    >
      View PDF
    </a>
  ) : (
    <span className="text-xs font-mono text-muted">Document coming soon</span>
  )}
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
