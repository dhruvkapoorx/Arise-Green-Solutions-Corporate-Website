import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { COMPANY } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Arise Green Solutions — our mission, vision, material recovery discipline and commitment to responsible circular economy partnerships.",
};

const PILLARS = [
  {
    number: "01",
    title: "Procurement & Collection",
    desc: "Structured intake from local electronic markets, MNCs, startups, IT companies, corporate offices, manufacturers and institutions.",
  },
  {
    number: "02",
    title: "Inspection & Segregation",
    desc: "Careful batch weighing, categorisation and condition triage separating reusable hardware from metallic and residual streams.",
  },
  {
    number: "03",
    title: "Reuse & Refurbishment First",
    desc: "Extending the active lifespan of viable electronics through diagnostics, testing and refurbishment prior to dismantling.",
  },
  {
    number: "04",
    title: "Responsible Metal & Resource Recovery",
    desc: "Recovering copper, brass, aluminium, iron, steel and PCB fractions through structured channels while avoiding informal dumping.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="01"
        eyebrow="About Arise Green Solutions"
        title="Transforming electronic waste into structured industrial value."
        description={COMPANY.positioning}
        ctaLabel="Partner With Us"
        ctaHref="/partnerships"
        secondaryLabel="Our Process"
        secondaryHref="/process"
      />

      {/* Editorial Story */}
      <section className="py-20 lg:py-28 bg-ivory border-b border-charcoal/12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-emerald">
                Who We Are & What We Do
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium leading-[1.1] text-charcoal">
                Positioned as a circular economy enterprise — not an informal scrap yard.
              </h2>
              <p className="text-[15.5px] leading-relaxed text-muted">
                Arise Green Solutions is a sustainability-driven enterprise
                committed to transforming electronic waste and discarded
                materials into valuable resources. We specialise in the
                procurement, collection, segregation, processing, recycling and
                refurbishment of electronic waste and recyclable metals.
              </p>
              <p className="text-[15.5px] leading-relaxed text-muted">
                We work towards building a responsible and efficient resource
                recovery ecosystem by collaborating with multinational
                corporations, startups, IT companies, manufacturers, commercial
                establishments, electronic markets and institutional partners.
              </p>
              <p className="text-[15.5px] leading-relaxed text-muted">
                Why does this matter? Rapid hardware refresh cycles generate
                complex streams of mixed plastics, circuit boards and high-value
                metals. Informal disposal wastes finite resources and introduces
                environmental harm. Structured collection, reuse evaluation and
                controlled recovery keep value moving safely back into industry.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
              <div className="relative aspect-[16/10] border border-charcoal/14 overflow-hidden">
                <Image
                  src="/images/about-editorial.jpg"
                  alt="Modern sustainability headquarters atrium"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 border border-charcoal/14 divide-y sm:divide-y-0 sm:divide-x divide-charcoal/14 bg-ivory-pure">
                <div className="p-6 space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald">
                    Our Mission
                  </p>
                  <p className="text-sm leading-relaxed text-charcoal/85">
                    {COMPANY.mission}
                  </p>
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald">
                    Our Vision
                  </p>
                  <p className="text-sm leading-relaxed text-charcoal/85">
                    {COMPANY.vision}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Operating Pillars */}
      <section className="py-20 lg:py-28 bg-ivory-dim/60 border-b border-charcoal/12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-4">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-emerald">
              Our Approach
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08]">
              How we convert mixed waste into accountable recovery.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-charcoal/14">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="p-7 bg-ivory-pure border-r border-b border-charcoal/14 space-y-4"
              >
                <span className="font-mono text-xs text-emerald">{pillar.number}</span>
                <h3 className="font-display text-xl font-medium leading-snug text-charcoal">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Business Objectives */}
      <section className="py-20 lg:py-24 bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-emerald">
              Core Business Objectives
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium leading-[1.1]">
              Operational clarity from intake to long-term partnership.
            </h2>
            <Link
              href="/certifications"
              className="inline-flex items-center gap-2 pt-3 text-xs font-semibold uppercase tracking-[0.08em] text-forest border-b border-forest pb-1 hover:text-emerald"
            >
              View Compliance & Verification Register
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="lg:col-span-7 divide-y divide-charcoal/12 border-t border-b border-charcoal/12">
            {[
              "Collect electronic waste from local electronic markets, MNCs, startups, IT companies, corporate offices and manufacturers.",
              "Procure different categories of electronic waste and recyclable industrial materials responsibly.",
              "Inspect, categorise and segregate collected materials accurately by type and condition.",
              "Identify electronics suitable for reuse, testing and refurbishment.",
              "Recover valuable metals and other recyclable industrial resources.",
              "Ensure responsible processing and recycling through appropriate authorised channels.",
              "Develop long-term corporate partnerships for sustainable material management.",
            ].map((obj) => (
              <div key={obj} className="py-4 flex items-start gap-3 text-[15px] text-charcoal/85">
                <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-1" />
                <span>{obj}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
