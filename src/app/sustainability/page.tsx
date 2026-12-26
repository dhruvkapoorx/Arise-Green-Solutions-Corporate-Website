import type { Metadata } from "next";
import { CheckCircle2, Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CircularLoopGraphic } from "@/components/CircularLoopGraphic";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Sustainability & Environmental Stewardship",
  description:
    "How Arise Green Solutions advances responsible e-waste management, reuse-first refurbishment and circular resource recovery without fabricated claims.",
};

const PILLARS = [
  {
    number: "01",
    title: "Responsible E-Waste Management",
    desc: "Providing corporations, startups and commercial markets with an accountable pathway away from informal dumping or unmanaged storage.",
  },
  {
    number: "02",
    title: "Reduction of Improper Disposal",
    desc: "Directing mixed electronics through structured collection, inspection and authorised downstream handling for non-recyclable residues.",
  },
  {
    number: "03",
    title: "Recovery of Valuable Raw Materials",
    desc: "Isolating copper, brass, aluminium, iron, steel and circuit board fractions so finite materials remain productive within industry.",
  },
  {
    number: "04",
    title: "Electronics Reuse & Refurbishment",
    desc: "Evaluating working and repairable IT assets before dismantling to extend useful product life and lower demand for virgin manufacturing.",
  },
  {
    number: "05",
    title: "Resource Conservation",
    desc: "Every segregated stream returned to secondary manufacturing supports smarter material utilisation over linear take-make-dispose models.",
  },
  {
    number: "06",
    title: "Circular Economy Partnerships",
    desc: "Working long-term with procurement and sustainability leaders to build predictable, recurring material recovery loops.",
  },
];

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        index="06"
        eyebrow="Sustainability & Circular Impact"
        title="Grounded circularity. Verified reporting when measured."
        description="We believe credible environmental leadership starts with honest operations — prioritising reuse, material recovery and responsible residue management without inflated claims."
        theme="dark"
        image="/images/stage-06-circular.jpg"
        imageAlt="Recovered copper and aluminium transitioning into modern electronics"
        ctaLabel="Partner With Us"
        ctaHref="/partnerships"
      />

      <section className="py-20 lg:py-28 bg-forest text-ivory border-b border-ivory/10 editorial-grid-bg">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <CircularLoopGraphic activeStageIndex={5} />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-copper">
              Our Circular Hierarchy
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium leading-[1.1]">
              Extend life first. Recover materials second. Dispose responsibly last.
            </h2>
            <p className="text-[15.5px] leading-relaxed text-ivory/80">
              Every consignment entering Arise Green Solutions follows a clear
              environmental hierarchy so the highest possible share of utility
              and raw material value is preserved.
            </p>
            <div className="divide-y divide-ivory/14 border-t border-b border-ivory/14">
              {[
                "Priority 1 — Direct reuse & electronics refurbishment",
                "Priority 2 — Component harvesting & clean material segregation",
                "Priority 3 — Non-ferrous & ferrous metal recovery",
                "Priority 4 — Responsible handling of residues via authorised channels",
              ].map((step) => (
                <div key={step} className="py-4 flex items-center gap-3 text-sm text-ivory/85">
                  <CheckCircle2 className="w-4 h-4 text-copper shrink-0" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-ivory border-b border-charcoal/12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-charcoal/14">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="p-7 border-r border-b border-charcoal/14 bg-ivory-pure space-y-3"
              >
                <span className="font-mono text-xs text-emerald">{pillar.number}</span>
                <h3 className="font-display text-xl font-medium text-charcoal">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-3 p-5 bg-ivory-dim/80 border border-charcoal/12 text-xs leading-relaxed text-charcoal/85">
            <Info className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
            <p>
              <strong>Transparency Statement:</strong> Arise Green Solutions does
              not publish estimated or unverified carbon-saving figures, recycling
              tonnages or environmental certificates. Verified quantitative impact
              reporting will be added once validated operational records are available.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
