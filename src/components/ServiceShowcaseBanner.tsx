"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/site-data";
import { HexButton } from "./HexButton";

gsap.registerPlugin(ScrollTrigger);

/**
 * Koch Finance-inspired monumental scroll-scrubbed horizontal display banner
 * followed by full-bleed interactive hover-reveal horizontal service rows.
 */
export function ServiceShowcaseBanner() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        trackRef.current,
        { xPercent: 4 },
        {
          xPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const primaryRows = [SERVICES[0], SERVICES[2], SERVICES[4], SERVICES[5]];

  return (
    <section
      ref={sectionRef}
      className="bg-ivory-pure text-charcoal border-b border-charcoal/12 overflow-hidden"
    >
      {/* Monumental Scroll-Scrubbed Typography Band */}
      <div className="py-20 lg:py-28 border-b border-charcoal/12 overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 mb-10 flex items-center justify-center gap-3">
          <span className="font-mono text-xs px-2.5 py-1 border border-emerald/35 text-emerald">
            03
          </span>
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.26em] text-emerald">
            We Offer
          </span>
        </div>

        <div ref={trackRef} className="whitespace-nowrap select-none px-4 will-change-transform">
          <div className="font-display font-semibold uppercase tracking-[-0.04em] leading-[0.94] text-[11vw] sm:text-[9vw] lg:text-[7.5vw] text-center flex flex-col items-center">
            <span className="text-charcoal">Responsible</span>
            <Link
              href="/services"
              className="group inline-flex items-center gap-4 text-copper hover:text-emerald transition-colors"
            >
              <ArrowRight className="w-[0.7em] h-[0.7em] transition-transform duration-300 group-hover:translate-x-2" />
              <span>Recovery</span>
            </Link>
            <span className="text-charcoal">For Enterprise</span>
          </div>
        </div>

        <div className="mt-12 flex justify-center px-5">
          <HexButton href="/services" label="All 8 Services" variant="dark" />
        </div>
      </div>

      {/* Full-Bleed Koch-Style Interactive Horizontal Service Rows */}
      <div className="divide-y divide-charcoal/12 border-b border-charcoal/12">
        {primaryRows.map((service) => (
          <Link
            key={service.slug}
            href={service.href}
            className="group block relative bg-ivory-pure hover:bg-ivory-dim/75 transition-colors duration-300"
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 py-8 lg:py-0 lg:min-h-[250px]">
              {/* Left Title */}
              <div className="lg:col-span-5 flex items-baseline gap-5">
                <span className="font-mono text-xs text-emerald shrink-0">
                  {service.number}
                </span>
                <h3 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium uppercase tracking-[-0.025em] leading-[1.05] text-charcoal group-hover:text-emerald transition-colors duration-300">
                  {service.title}
                </h3>
              </div>

              {/* Middle Description (always legible on mobile, smoothly emphasized on desktop hover) */}
              <div className="lg:col-span-4 space-y-4 lg:opacity-75 lg:group-hover:opacity-100 lg:translate-y-1 lg:group-hover:translate-y-0 transition-all duration-300">
                <p className="text-[14.5px] leading-relaxed text-muted">
                  {service.shortDesc}
                </p>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-forest group-hover:text-emerald">
                  Explore Service
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              {/* Right Landscape Photo */}
              <div className="lg:col-span-3 relative aspect-[16/10] w-full overflow-hidden border border-charcoal/12">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover grayscale-[22%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Remaining 4 Services Compact Ledger */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald mb-5">
          Additional Specialised Capabilities
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-charcoal/12">
          {[SERVICES[1], SERVICES[3], SERVICES[6], SERVICES[7]].map((service) => (
            <Link
              key={service.slug}
              href={service.href}
              className="group p-6 border-r border-b border-charcoal/12 bg-ivory hover:bg-ivory-dim/65 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <span className="font-mono text-[11px] text-emerald">{service.number}</span>
                <h4 className="font-display text-lg font-medium text-charcoal group-hover:text-emerald transition-colors">
                  {service.title}
                </h4>
                <p className="text-[13px] leading-relaxed text-muted">{service.shortDesc}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-forest">
                Details <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
