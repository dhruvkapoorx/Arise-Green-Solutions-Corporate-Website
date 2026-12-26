import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Electronics Refurbishment",
  description:
    "Technical diagnostics, appropriate data sanitisation workflows, repair and lifecycle extension for reusable enterprise electronics.",
};

export default function ElectronicsRefurbishmentPage() {
  return (
    <>
      <PageHero
        index="S-06"
        eyebrow="Core Service · Reuse First"
        title="Electronics Testing & Refurbishment"
        description="Extending product lifecycles before dismantling — turning retired corporate IT assets into reliable, tested equipment ready for productive reuse."
        ctaLabel="Enquire About Refurbishment"
        ctaHref="/contact?requirement=Refurbishment#enquiry-form"
        secondaryLabel="Explore Lifecycle"
        secondaryHref="/process"
      />

      <section className="py-20 bg-ivory border-b border-charcoal/12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 relative aspect-[16/10] border border-charcoal/14 overflow-hidden">
            <Image
              src="/images/stage-03-refurbishment.jpg"
              alt="Clean ESD-safe electronics refurbishment workstation"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl font-medium">
              Refurbish what can serve again. Recover what cannot.
            </h2>
            <p className="text-[15.5px] leading-relaxed text-muted">
              True circular economy stewardship puts reuse ahead of recycling.
              Every viable laptop, desktop, server or peripheral collected is
              inspected and technically evaluated before entering dismantling.
            </p>
            <ul className="space-y-3 border-t border-b border-charcoal/12 py-6">
              {[
                "Structured screening to isolate reusable enterprise hardware",
                "Data sanitisation workflows applied where required",
                "Technical diagnostics, repair and functional quality testing",
                "Unrepairable equipment routed seamlessly to material recovery",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-charcoal/85">
                  <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact?requirement=Refurbishment#enquiry-form"
              className="inline-flex items-center gap-2 bg-forest text-ivory px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.07em] hover:bg-emerald transition-colors"
            >
              Discuss IT Asset Evaluation
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
