import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, FileCheck2, ShieldAlert } from "lucide-react";
import {
  COMPANY,
  COMPLIANCE_PLACEHOLDERS,
  INDUSTRIES,
  PROJECTS_CMS,
} from "@/lib/site-data";
import { HomeHero } from "@/components/HomeHero";
import { RecyclingLifecycle } from "@/components/RecyclingLifecycle";
import { ServiceShowcaseBanner } from "@/components/ServiceShowcaseBanner";
import { MaterialsExplorer } from "@/components/MaterialsExplorer";
import { CircularLoopGraphic } from "@/components/CircularLoopGraphic";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <HomeHero />

      {/* 01 · ABOUT & BRAND POSITIONING */}
      <section
        id="about-overview"
        className="bg-ivory text-charcoal py-20 lg:py-28 border-b border-charcoal/12"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs px-2.5 py-1 border border-emerald/35 text-emerald">
                  01
                </span>
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-emerald">
                  About Arise Green Solutions
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] text-charcoal">
                A modern resource recovery enterprise built for circular value.
              </h2>
              <p className="text-[15.5px] leading-relaxed text-muted">
                Arise Green Solutions is a sustainability-driven enterprise
                committed to transforming electronic waste and discarded
                industrial materials into valuable resources through structured
                collection, segregation, refurbishment and responsible recycling.
              </p>
              <p className="text-[15.5px] leading-relaxed text-muted">
                We collaborate with multinational corporations, IT companies,
                startups, corporate offices, manufacturers and electronic
                markets — moving beyond informal scrap trading towards
                accountable circular stewardship.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-forest border-b border-forest pb-1 hover:text-emerald hover:border-emerald transition-colors"
                >
                  Read Our Full Story
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-8">
              <div className="relative aspect-[16/9] w-full overflow-hidden border border-charcoal/12">
                <Image
                  src="/images/about-editorial.jpg"
                  alt="Architectural headquarters atrium representing modern sustainability"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-charcoal/85 backdrop-blur-sm text-ivory px-4 py-2 text-[11px] font-mono uppercase tracking-[0.16em]">
                  Responsible Resource Recovery Ecosystem
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-b border-charcoal/14 divide-y sm:divide-y-0 sm:divide-x divide-charcoal/14">
                <div className="py-6 sm:pr-8 space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald">
                    Our Mission
                  </p>
                  <p className="text-[14.5px] leading-relaxed text-charcoal/85">
                    {COMPANY.mission}
                  </p>
                </div>
                <div className="py-6 sm:pl-8 space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald">
                    Our Vision
                  </p>
                  <p className="text-[14.5px] leading-relaxed text-charcoal/85">
                    {COMPANY.vision}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 · SIGNATURE END-TO-END RECYCLING LIFECYCLE ANIMATION */}
      <RecyclingLifecycle />

      {/* 03 · OUR SERVICES (Koch-inspired monumental display + interactive horizontal rows) */}
      <ServiceShowcaseBanner />

      {/* 04 · INDUSTRIES WE SERVE */}
      <section className="bg-ivory-dim/65 text-charcoal py-20 lg:py-28 border-b border-charcoal/12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Reveal className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs px-2.5 py-1 border border-emerald/35 text-emerald">
                  04
                </span>
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-emerald">
                  Industries We Serve
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08]">
                Built for procurement, IT and sustainability teams across sectors.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 space-y-4">
              <p className="text-[15px] leading-relaxed text-muted">
                We establish both on-demand clearances and recurring collection
                partnerships tailored to each organisation&apos;s hardware mix and
                operational cadence.
              </p>
              <Link
                href="/industries"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-forest border-b border-forest pb-1 hover:text-emerald"
              >
                View Sector Details
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-charcoal/14">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.number}
                className="border-r border-b border-charcoal/14 p-6 bg-ivory-pure/60 hover:bg-ivory-pure transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <span className="font-mono text-[11px] text-emerald">
                    {industry.number}
                  </span>
                  <h3 className="font-display text-[17px] font-medium leading-snug text-charcoal">
                    {industry.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-muted">
                    {industry.desc}
                  </p>
                </div>
                <p className="text-[11.5px] text-forest font-medium border-t border-charcoal/10 pt-3">
                  {industry.partnership}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 · MATERIALS WE HANDLE */}
      <section className="bg-ivory text-charcoal py-20 lg:py-28 border-b border-charcoal/12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Reveal className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs px-2.5 py-1 border border-emerald/35 text-emerald">
                  05
                </span>
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-emerald">
                  Materials We Handle
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08]">
                Electronic waste and recoverable industrial metals.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="text-[15px] leading-relaxed text-muted">
                Browse categories interactively to understand how each stream is
                segregated, evaluated for reuse or directed into metal recovery.
              </p>
            </Reveal>
          </div>

          <MaterialsExplorer />
        </div>
      </section>

      {/* 06 · SUSTAINABILITY & CIRCULAR ECONOMY */}
      <section className="bg-forest text-ivory py-20 lg:py-28 border-b border-ivory/10 editorial-grid-bg">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-7">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs px-2.5 py-1 border border-copper/45 text-copper">
                  06
                </span>
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-copper">
                  Sustainability & Circular Impact
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08]">
                Closing the loop with honesty, not fabricated statistics.
              </h2>
              <p className="text-[15.5px] leading-relaxed text-ivory/80">
                We focus on tangible operational discipline: keeping discarded
                electronics out of informal disposal channels, extending device
                lifecycles through refurbishment, and recovering pure metallic
                resources for secondary manufacturing.
              </p>

              <ul className="divide-y divide-ivory/12 border-t border-b border-ivory/12">
                {[
                  "Reduced improper electronic waste dumping through structured intake",
                  "Reuse-first evaluation before dismantling any functional asset",
                  "Recovery of high-value raw materials such as copper, brass and aluminium",
                  "Responsible residue routing through authorised downstream channels",
                ].map((item) => (
                  <li key={item} className="py-4 flex items-start gap-3 text-[14.5px] text-ivory/85">
                    <CheckCircle2 className="w-4 h-4 text-copper shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href="/sustainability"
                  className="inline-flex items-center gap-2 bg-copper text-forest-deep px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.07em] hover:bg-copper-soft transition-colors"
                >
                  Explore Sustainability Approach
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <CircularLoopGraphic activeStageIndex={5} />
              <p className="text-center text-xs text-ivory/60 mt-4 max-w-md mx-auto">
                Quantitative impact metrics (tonnage recovered, carbon avoided)
                will only be published once independently verified from live
                operational records.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 07 · CERTIFICATIONS & COMPLIANCE PREVIEW */}
      <section className="bg-ivory text-charcoal py-20 lg:py-24 border-b border-charcoal/12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Reveal className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs px-2.5 py-1 border border-emerald/35 text-emerald">
                  07
                </span>
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-emerald">
                  Certifications & Compliance
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.08]">
                Verification-first compliance register.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/certifications"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-forest border-b border-forest pb-1 hover:text-emerald"
              >
                Open Credentials Register
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMPLIANCE_PLACEHOLDERS.map((item) => (
              <div
                key={item.title}
                className="border border-charcoal/14 bg-ivory-pure p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <FileCheck2 className="w-5 h-5 text-emerald" />
                  <h3 className="font-display text-lg font-medium leading-snug text-charcoal">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted">{item.scope}</p>
                </div>
                <div className="pt-3 border-t border-charcoal/10 font-mono text-[11px] text-charcoal/70 space-y-1">
                  <div>{item.reference}</div>
                  <div className="text-muted">{item.validity}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-3 p-4 bg-copper/12 border border-copper/40 text-xs text-charcoal/85">
            <ShieldAlert className="w-4 h-4 text-forest shrink-0 mt-0.5" />
            <p>
              <strong>Verification Required Before Publication:</strong> Previously
              referenced registrations (IEC, LMPC, EPR and CPCB CTE/CTO
              authorisations) are held as editable placeholders until current
              validity, issuing authority and entity scope are formally verified.
            </p>
          </div>
        </div>
      </section>

      {/* 08 · PROJECTS / CASE STUDIES (Koch-inspired dark full-width editorial banners) */}
      <section className="bg-charcoal text-ivory py-20 lg:py-28 border-t border-ivory/10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-ivory/12">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs px-2.5 py-1 border border-copper/45 text-copper">
                  08
                </span>
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-copper">
                  Projects & Portfolio
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.08]">
                CMS-ready project showcase.
              </h2>
              <p className="text-[15px] text-muted-light leading-relaxed">
                Editable slots below follow the case study banner architecture
                without fabricating client names, partnerships or operational results.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border border-ivory/30 text-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] hover:border-copper hover:text-copper shrink-0 transition-colors"
            >
              All Project Slots
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-6">
            {PROJECTS_CMS.map((project) => (
              <Link
                key={project.slug}
                href="/projects"
                className="group relative block overflow-hidden border border-ivory/15 min-h-[290px] sm:min-h-[340px]"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="100vw"
                  className="object-cover grayscale-[25%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/20" />

                <div className="relative z-10 h-full min-h-[290px] sm:min-h-[340px] p-7 sm:p-10 flex flex-col justify-between">
                  <div>
                    <span className="bg-charcoal/85 border border-copper/45 text-copper px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em]">
                      Sample Slot — Replace Before Live
                    </span>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="border-l-2 border-copper pl-5 space-y-2 max-w-2xl">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-copper font-semibold">
                        {project.industryCategory}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium text-ivory">
                        {project.title}
                      </h3>
                      <p className="text-sm text-ivory/80 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-2 border border-ivory/35 bg-charcoal/50 backdrop-blur-sm text-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] group-hover:bg-copper group-hover:text-forest-deep group-hover:border-copper transition-colors">
                      Case Slot
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 09 · PARTNERSHIPS CTA */}
      <CtaBand />
    </>
  );
}
