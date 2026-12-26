import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Metal Recovery & Recycling",
  description:
    "Segregation and recovery of copper, brass, aluminium, iron, steel and metallic streams from dismantled electronics and industrial scrap.",
};

const METAL_STREAMS = [
  { name: "Copper", detail: "Wires, cables, windings, busbars and electrical conductors." },
  { name: "Brass", detail: "Terminals, connectors, fittings and precision machined components." },
  { name: "Aluminium", detail: "Heat sinks, frames, extrusions and equipment housings." },
  { name: "Iron & Steel", detail: "Server racks, heavy enclosures, cabinets and structural scrap." },
  { name: "PCB Metallic Fractions", detail: "Mixed electronic boards routed for specialised recovery channels." },
  { name: "Mixed Industrial Scrap", detail: "Staged sorting to separate ferrous and non-ferrous streams cleanly." },
];

export default function MetalRecoveryPage() {
  return (
    <>
      <PageHero
        index="S-05"
        eyebrow="Core Service · Resource Recovery"
        title="Metal Recovery & Recycling"
        description="Converting dismantled electronics and mixed industrial scrap into clean, segregated metallic feedstock ready for circular manufacturing."
        ctaLabel="Enquire About Metal Recovery"
        ctaHref="/contact?requirement=Metal%20Recovery#enquiry-form"
        secondaryLabel="Browse Materials"
        secondaryHref="/materials"
      />

      <section className="py-20 bg-ivory border-b border-charcoal/12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-3xl sm:text-4xl font-medium">
                Purity through disciplined segregation.
              </h2>
              <p className="text-[15.5px] leading-relaxed text-muted">
                Every discarded electronic assembly holds recoverable industrial
                metals. By separating copper, aluminium, brass, iron, steel and
                circuit board fractions systematically, we help keep finite
                materials circulating in manufacturing supply chains rather than
                lost in mixed waste.
              </p>
              <Link
                href="/contact?requirement=Metal%20Recovery#enquiry-form"
                className="inline-flex items-center gap-2 bg-forest text-ivory px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.07em] hover:bg-emerald transition-colors"
              >
                Request Metal Procurement Quote
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-6 relative aspect-[16/10] border border-charcoal/14 overflow-hidden">
              <Image
                src="/images/materials-ewaste.jpg"
                alt="Gold-plated circuit board connectors and copper traces"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-charcoal/14">
            {METAL_STREAMS.map((stream) => (
              <div
                key={stream.name}
                className="p-7 border-r border-b border-charcoal/14 bg-ivory-pure space-y-3"
              >
                <div className="flex items-center gap-2.5 text-emerald">
                  <CheckCircle2 className="w-4 h-4" />
                  <h3 className="font-display text-xl font-medium text-charcoal">
                    {stream.name}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted">{stream.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
