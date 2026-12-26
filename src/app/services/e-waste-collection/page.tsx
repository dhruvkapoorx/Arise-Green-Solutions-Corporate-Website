import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "E-Waste Collection & Procurement",
  description:
    "Scheduled pickup and responsible commercial procurement of electronic waste from corporates, IT parks, manufacturers and electronic markets.",
};

export default function EWasteCollectionPage() {
  return (
    <>
      <PageHero
        index="S-01"
        eyebrow="Core Service · Inbound Logistics"
        title="E-Waste Collection & Procurement"
        description="Structured, reliable intake of discarded electronics and IT equipment from corporate offices, multinational campuses, startups, electronic markets and industrial facilities."
        ctaLabel="Schedule a Collection"
        ctaHref="/contact?requirement=Collection#enquiry-form"
        secondaryLabel="All Services"
        secondaryHref="/services"
      />

      <section className="py-20 bg-ivory border-b border-charcoal/12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 relative aspect-[16/10] border border-charcoal/14 overflow-hidden">
            <Image
              src="/images/stage-02-inspection.jpg"
              alt="Clean e-waste collection and weighing bay"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl font-medium">
              From single-office clearances to recurring corporate procurement.
            </h2>
            <p className="text-[15.5px] leading-relaxed text-muted">
              Whether your organisation is refreshing enterprise laptops or
              clearing surplus industrial electronics, Arise Green Solutions
              organises timely pickup, batch weighing, material categorisation
              and responsible onward routing.
            </p>
            <ul className="space-y-3 border-t border-b border-charcoal/12 py-6">
              {[
                "Desktops, laptops, servers, networking gear and peripherals",
                "Commercial procurement of circuit boards, wiring and components",
                "Transparent intake inspection and condition-based evaluation",
                "Flexible one-time pickups or scheduled quarterly partnerships",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-charcoal/85">
                  <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact?requirement=Collection#enquiry-form"
              className="inline-flex items-center gap-2 bg-forest text-ivory px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.07em] hover:bg-emerald transition-colors"
            >
              Book a Pickup Enquiry
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
