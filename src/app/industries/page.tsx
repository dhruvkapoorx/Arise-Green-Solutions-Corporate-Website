import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "E-waste management, ITAD and metal recovery partnerships tailored for MNCs, IT companies, startups, manufacturers, telecoms and institutions.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        index="04"
        eyebrow="Industries We Serve"
        title="Partnering across every sector generating electronic and metallic streams."
        description="From fast-scaling startups to multi-site multinational corporations and industrial manufacturing units, we tailor pickup cadence and segregation workflows to each sector."
        ctaLabel="Start a Partnership"
        ctaHref="/partnerships"
      />

      <section className="py-20 bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="divide-y divide-charcoal/14 border-t border-b border-charcoal/14">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.number}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center hover:bg-ivory-pure/70 transition-colors px-2 sm:px-4"
              >
                <span className="lg:col-span-1 font-mono text-xs text-emerald">
                  {industry.number}
                </span>
                <h2 className="lg:col-span-3 font-display text-2xl font-medium text-charcoal">
                  {industry.title}
                </h2>
                <p className="lg:col-span-4 text-[14.5px] leading-relaxed text-muted">
                  {industry.desc}
                </p>
                <p className="lg:col-span-3 text-sm font-medium text-forest">
                  {industry.partnership}
                </p>
                <div className="lg:col-span-1 flex lg:justify-end">
                  <Link
                    href="/contact#enquiry-form"
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.06em] text-forest hover:text-emerald"
                  >
                    Connect
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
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
