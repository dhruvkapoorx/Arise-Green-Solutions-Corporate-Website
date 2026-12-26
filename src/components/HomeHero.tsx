"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, CalendarCheck, ChevronRight } from "lucide-react";
import { COMPANY } from "@/lib/site-data";
import { HexButton } from "./HexButton";

const STREAM_TICKER = [
  "E-Waste Collection & Procurement",
  "IT Asset Disposal (ITAD)",
  "Metal Recovery & Recycling",
  "Copper · Brass · Aluminium · Steel",
  "Electronics Refurbishment",
  "Circular Resource Recovery",
  "Corporate Sustainability Partnerships",
];

export function HomeHero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-between bg-forest-deep text-ivory overflow-hidden"
    >
      {/* Parallax Cinematic Industrial Background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/images/hero-facility.jpg"
          alt="Modern industrial resource recovery and circuit board sorting facility"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-forest-deep/70 to-charcoal/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-forest-deep/45 to-transparent" />
      </motion.div>

      {/* Subtle architectural grid overlay */}
      <div className="pointer-events-none absolute inset-0 z-0 editorial-grid-bg opacity-45" />

      {/* Subtle animated copper horizontal energy line */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-copper/45 to-transparent z-[1]"
        initial={{ top: "24%", opacity: 0 }}
        animate={{ top: ["24%", "76%"], opacity: [0, 0.65, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Top Spacer for Sticky Nav */}
      <div className="h-24 shrink-0" />

      {/* Main Hero Copy */}
      <motion.div
        style={{ opacity: textOpacity }}
        className="relative z-10 mx-auto max-w-[1440px] w-full px-5 sm:px-8 lg:px-12 py-12 lg:py-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-3 mb-7"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-copper" />
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.24em] text-copper">
            E-Waste Management · Metal Recovery · Refurbishment
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[40px] sm:text-6xl lg:text-[72px] xl:text-[80px] font-medium leading-[1.03] tracking-[-0.032em] text-ivory"
            >
              Redefining Waste.
              <br />
              <span className="text-copper-soft">Recovering Value.</span>
              <br />
              Restoring Tomorrow.
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 space-y-7 pb-1"
          >
            <p className="text-[15.5px] sm:text-base leading-relaxed text-ivory/82">
              {COMPANY.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <HexButton
                href="/partnerships"
                label="Partner With Us"
                variant="copper"
                className="w-full"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="#recycling-lifecycle"
                  className="inline-flex items-center justify-center gap-2 border border-ivory/28 bg-charcoal/40 backdrop-blur-sm text-ivory px-4 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] hover:border-copper hover:text-copper transition-colors"
                >
                  Explore Process
                </a>
                <Link
                  href="/contact?requirement=Collection#enquiry-form"
                  className="inline-flex items-center justify-center gap-2 border border-emerald-bright/60 bg-emerald/25 backdrop-blur-sm text-ivory px-4 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] hover:bg-emerald/45 transition-colors"
                >
                  <CalendarCheck className="w-3.5 h-3.5 text-copper shrink-0" />
                  Schedule Pickup
                </Link>
              </div>
            </div>

            {/* Koch-inspired floating quick-enquiry card */}
            <Link
              href="/contact#enquiry-form"
              className="group hidden sm:flex items-center gap-4 border border-ivory/18 bg-charcoal/70 backdrop-blur-md p-2.5 hover:border-copper/70 transition-colors"
            >
              <div className="relative w-20 h-14 shrink-0 overflow-hidden border border-ivory/12">
                <Image
                  src="/images/stage-02-inspection.jpg"
                  alt="Schedule an e-waste collection"
                  fill
                  sizes="80px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-charcoal/35">
                  <span className="w-6 h-6 rounded-full border border-copper/80 bg-forest-deep/80 flex items-center justify-center text-copper">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </span>
              </div>
              <div className="min-w-0 flex-1 pr-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-copper">
                  Enquiry Form
                </p>
                <p className="font-display text-sm font-medium text-ivory group-hover:text-copper-soft transition-colors truncate">
                  Schedule a Collection
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-ivory/50 group-hover:text-copper shrink-0 mr-1" />
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Ticker + Scroll Indicator */}
      <div className="relative z-10 border-t border-ivory/12 bg-charcoal/75 backdrop-blur-md">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-4 flex items-center justify-between gap-6">
          <div className="overflow-hidden flex-1 mask-fade">
            <div className="flex items-center gap-10 whitespace-nowrap animate-slow-pan w-max">
              {[...STREAM_TICKER, ...STREAM_TICKER].map((item, i) => (
                <span
                  key={`${item}-${i}`}
                  className="inline-flex items-center gap-3 text-[11.5px] uppercase tracking-[0.16em] text-ivory/72"
                >
                  <span className="w-1 h-1 bg-copper rounded-full" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <a
            href="#about-overview"
            className="hidden sm:inline-flex items-center gap-2 shrink-0 text-[11px] font-mono uppercase tracking-[0.16em] text-copper hover:text-copper-soft transition-colors"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
