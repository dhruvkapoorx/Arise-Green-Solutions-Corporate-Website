"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { LIFECYCLE_STAGES } from "@/lib/site-data";
import { CircularLoopGraphic } from "./CircularLoopGraphic";

gsap.registerPlugin(ScrollTrigger);

interface RecyclingLifecycleProps {
  compact?: boolean;
}

export function RecyclingLifecycle({ compact = false }: RecyclingLifecycleProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>("[data-lifecycle-step]");

      steps.forEach((step, idx) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top+=100",
        end: "bottom bottom-=120",
        scrub: 0.4,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleY(${Math.max(
              0.08,
              self.progress
            )})`;
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const currentStage = LIFECYCLE_STAGES[activeIndex] ?? LIFECYCLE_STAGES[0];

  const scrollToStage = (idx: number) => {
    setActiveIndex(idx);
    const el = containerRef.current?.querySelector(`[data-lifecycle-step="${idx}"]`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      id="recycling-lifecycle"
      ref={containerRef}
      className="relative bg-charcoal text-ivory border-t border-b border-ivory/10 editorial-grid-bg"
    >
      {/* Top Section Header */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-20 pb-12 lg:pt-28 lg:pb-16 border-b border-ivory/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs px-2.5 py-1 border border-copper/40 text-copper">
                02
              </span>
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-copper">
                End-to-End Material Recovery Journey
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-medium leading-[1.06]">
              From discarded electronics back to industrial value.
            </h2>
          </div>
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[15px] leading-relaxed text-muted-light">
              Scroll through the six connected operational stages showing how
              Arise Green Solutions moves materials from corporate collection to
              refurbishment, metal recovery and circular return.
            </p>
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-copper">
              <span>Stage {currentStage.number} / 06</span>
              <span>{Math.round(Math.max(activeIndex / 5, scrollProgress) * 100)}% Journey</span>
            </div>
            <div className="h-[2px] w-full bg-ivory/12 overflow-hidden">
              <motion.div
                className="h-full bg-copper origin-left"
                animate={{ scaleX: Math.max((activeIndex + 1) / 6, scrollProgress) }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>

        {/* Interactive Stage Selector Bar */}
        <div
          className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
          role="tablist"
          aria-label="Material recovery lifecycle stages"
        >
          {LIFECYCLE_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => scrollToStage(idx)}
                className={`text-left px-4 py-3.5 border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-forest border-copper text-ivory"
                    : "bg-charcoal-soft/70 border-ivory/12 text-ivory/65 hover:border-ivory/35 hover:text-ivory"
                }`}
              >
                <div className="font-mono text-[11px] text-copper mb-1">
                  {stage.number}
                </div>
                <div className="text-[12.5px] font-medium leading-tight">
                  {stage.shortTitle}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Scroll-Controlled Storytelling */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT: Scrolling Stage Narrative Rail */}
          <div className="lg:col-span-5 relative">
            {/* Vertical GSAP Progress Line */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[15px] top-4 bottom-4 w-[1.5px] bg-ivory/12"
            >
              <div
                ref={progressBarRef}
                className="w-full h-full bg-gradient-to-b from-copper via-emerald-bright to-copper origin-top"
                style={{ transform: "scaleY(0.16)" }}
              />
            </div>

            <div className="space-y-6 lg:space-y-10">
              {LIFECYCLE_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={stage.id}
                    data-lifecycle-step={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative sm:pl-12 cursor-pointer transition-all duration-300 ${
                      compact ? "py-6" : "lg:min-h-[420px] py-6 lg:py-10 flex flex-col justify-center"
                    } ${isActive ? "opacity-100" : "opacity-55 hover:opacity-85"}`}
                  >
                    {/* Node dot */}
                    <span
                      aria-hidden="true"
                      className={`hidden sm:flex items-center justify-center absolute left-0 top-10 lg:top-1/2 lg:-translate-y-1/2 w-[31px] h-[31px] border font-mono text-[11px] transition-colors ${
                        isActive
                          ? "bg-copper text-forest-deep border-copper font-semibold"
                          : "bg-charcoal border-ivory/25 text-ivory/70"
                      }`}
                    >
                      {stage.number}
                    </span>

                    <div
                      className={`border p-6 transition-all duration-300 ${
                        isActive
                          ? "bg-forest-deep/80 border-copper/55"
                          : "bg-charcoal-soft/40 border-ivory/10"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-copper">
                          Stage {stage.number} · {stage.accentLabel}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-medium text-ivory mb-3">
                        {stage.title}
                      </h3>
                      <p className="text-[14.5px] leading-relaxed text-ivory/80 mb-5">
                        {stage.summary}
                      </p>

                      {/* Mobile inline visual preview */}
                      <div className="lg:hidden relative aspect-[16/10] w-full overflow-hidden border border-ivory/12 mb-5">
                        <Image
                          src={stage.image}
                          alt={stage.imageAlt}
                          fill
                          sizes="100vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
                          {stage.streams.map((stream) => (
                            <span
                              key={stream}
                              className="text-[10.5px] font-mono bg-charcoal/85 border border-copper/40 text-ivory px-2 py-0.5"
                            >
                              {stream}
                            </span>
                          ))}
                        </div>
                      </div>

                      <ul className="grid grid-cols-1 gap-2">
                        {stage.sources.map((src) => (
                          <li
                            key={src}
                            className="flex items-start gap-2.5 text-[13px] text-muted-light"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-copper shrink-0 mt-1" />
                            <span>{src}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Sticky Cinematic Visual & Animated Conveyor Flow */}
          <div className="hidden lg:block lg:col-span-7 sticky top-28">
            <div className="border border-ivory/15 bg-forest-deep overflow-hidden">
              {/* Visual Viewport */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStage.id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    {currentStage.id === "circular" ? (
                      <div className="relative w-full h-full flex items-center justify-center bg-forest-deep">
                        <Image
                          src={currentStage.image}
                          alt={currentStage.imageAlt}
                          fill
                          sizes="60vw"
                          className="object-cover opacity-28"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-forest-deep via-forest-deep/75 to-charcoal/65" />
                        <div className="relative z-10 scale-90">
                          <CircularLoopGraphic activeStageIndex={5} />
                        </div>
                      </div>
                    ) : (
                      <>
                        <Image
                          src={currentStage.image}
                          alt={currentStage.imageAlt}
                          fill
                          sizes="60vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/25 to-forest-deep/25" />

                        {/* Animated technical scan / material flow overlay */}
                        <motion.div
                          aria-hidden="true"
                          className="absolute inset-y-0 w-[2px] bg-gradient-to-b from-transparent via-copper/80 to-transparent"
                          initial={{ left: "-5%" }}
                          animate={{ left: "105%" }}
                          transition={{
                            duration: 3.4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            repeatDelay: 0.8,
                          }}
                        />

                        {/* Stage 04 material separation indicator chips */}
                        {currentStage.id === "dismantling" && (
                          <div className="absolute top-5 right-5 flex flex-wrap justify-end gap-2 max-w-xs">
                            {["PCBs", "Copper", "Aluminium", "Brass", "Steel", "Plastics"].map(
                              (m, i) => (
                                <motion.span
                                  key={m}
                                  initial={{ opacity: 0, y: -8 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: i * 0.08 }}
                                  className="px-2.5 py-1 text-[11px] font-mono bg-charcoal/85 border border-copper/50 text-copper"
                                >
                                  {m}
                                </motion.span>
                              )
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Corner Index */}
                <div className="absolute top-5 left-5 z-20 flex items-center gap-3">
                  <span className="font-mono text-xs bg-copper text-forest-deep px-2.5 py-1 font-semibold">
                    {currentStage.number}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] bg-charcoal/80 backdrop-blur-sm text-ivory px-3 py-1 border border-ivory/15">
                    {currentStage.accentLabel}
                  </span>
                </div>

                {/* Bottom Overlay Title */}
                <div className="absolute bottom-5 left-5 right-5 z-20 flex items-end justify-between gap-6">
                  <div>
                    <h4 className="font-display text-2xl xl:text-3xl font-medium text-ivory">
                      {currentStage.title}
                    </h4>
                  </div>
                  <Link
                    href="/contact?requirement=Collection#enquiry-form"
                    className="shrink-0 inline-flex items-center gap-1.5 bg-ivory text-forest-deep px-4 py-2 text-[11.5px] font-semibold uppercase tracking-[0.06em] hover:bg-copper transition-colors"
                  >
                    Enquire
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Animated Continuous Conveyor Pipeline Strip */}
              <div className="px-6 py-5 bg-charcoal border-t border-ivory/12">
                <div className="flex items-center justify-between text-[10.5px] font-mono uppercase tracking-[0.16em] text-muted-light mb-3">
                  <span>Active Material Streams</span>
                  <span className="text-copper flex items-center gap-1.5">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
                    Continuous Flow
                  </span>
                </div>
                <div className="relative flex items-center gap-2 overflow-hidden">
                  {currentStage.streams.map((stream, i) => (
                    <React.Fragment key={stream}>
                      <motion.span
                        key={`${currentStage.id}-${stream}`}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="shrink-0 text-[12px] px-3 py-1.5 bg-forest/70 border border-ivory/12 text-ivory"
                      >
                        {stream}
                      </motion.span>
                      {i < currentStage.streams.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-copper/70 shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Bottom Controls */}
              <div className="px-6 py-4 bg-forest-deep/90 border-t border-ivory/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollToStage(Math.max(0, activeIndex - 1))}
                    disabled={activeIndex === 0}
                    className="px-3.5 py-1.5 text-xs border border-ivory/20 text-ivory hover:border-copper disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      scrollToStage(Math.min(LIFECYCLE_STAGES.length - 1, activeIndex + 1))
                    }
                    disabled={activeIndex === LIFECYCLE_STAGES.length - 1}
                    className="px-3.5 py-1.5 text-xs bg-copper text-forest-deep font-semibold hover:bg-copper-soft disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    Next Stage
                  </button>
                </div>
                <Link
                  href="/process"
                  className="text-xs font-medium text-copper hover:text-copper-soft inline-flex items-center gap-1.5"
                >
                  Full Process Overview
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
