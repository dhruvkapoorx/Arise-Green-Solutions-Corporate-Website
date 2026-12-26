import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Arise Green Solutions' eight core services spanning e-waste collection, ITAD, corporate management, metal recovery, dismantling and refurbishment.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        index="02"
        eyebrow="Our Services"
        title="Comprehensive resource recovery and lifecycle services."
        description="Every service is designed for commercial procurement, IT governance, facilities teams and industrial organisations seeking structured material stewardship."
        ctaLabel="Request a Quote"
        ctaHref="/contact#enquiry-form"
        secondaryLabel="Materials We Handle"
        secondaryHref="/materials"
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-20">
          {SERVICES.map((service, index) => {
            const reverse = index % 2 === 1;
            return (
              <Reveal key={service.slug}>
                <article
                  id={service.slug}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-20 border-b border-charcoal/12 last:border-b-0 last:pb-0 scroll-mt-28"
                >
                  <div
                    className={`lg:col-span-5 ${reverse ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <div className="relative aspect-[16/10] border border-charcoal/14 overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                      <span className="absolute top-4 left-4 font-mono text-xs bg-charcoal/88 text-copper px-2.5 py-1">
                        SERVICE {service.number}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 space-y-5 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald">
                      Who It Serves · {service.serves}
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-medium leading-[1.1] text-charcoal">
                      {service.title}
                    </h2>
                    <p className="text-[15.5px] leading-relaxed text-muted max-w-2xl">
                      {service.description}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {service.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-sm text-charcoal/85"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-4 flex flex-wrap gap-3">
                      <Link
                        href={`/contact?requirement=${encodeURIComponent(
                          service.slug.includes("metal")
                            ? "Metal Recovery"
                            : service.slug.includes("refurb")
                            ? "Refurbishment"
                            : service.slug.includes("collection") || service.slug.includes("scrap")
                            ? "Procurement"
                            : "Recycling"
                        )}#enquiry-form`}
                        className="inline-flex items-center gap-2 bg-forest text-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] hover:bg-emerald transition-colors"
                      >
                        Enquire for This Service
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      {service.href.startsWith("/services/") && (
                        <Link
                          href={service.href}
                          className="inline-flex items-center gap-2 border border-charcoal/20 text-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] hover:border-forest transition-colors"
                        >
                          Dedicated Service Page
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
