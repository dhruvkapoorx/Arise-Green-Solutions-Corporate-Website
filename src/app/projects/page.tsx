import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import { PROJECTS_CMS } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "CMS-ready portfolio structure for Arise Green Solutions case studies. Sample placeholder cards clearly marked pending verified project data.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        index="08"
        eyebrow="Projects / Case Studies"
        title="CMS-ready portfolio architecture."
        description="Structured to add, edit or remove verified client engagements seamlessly — supporting materials handled, services delivered, scope of work and approved outcomes."
        ctaLabel="Discuss a Project"
        ctaHref="/contact#enquiry-form"
      />

      <section className="py-16 lg:py-24 bg-ivory border-b border-charcoal/12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex items-start gap-3 p-5 bg-copper/12 border border-copper/45 text-xs leading-relaxed text-charcoal">
            <Info className="w-4 h-4 text-forest shrink-0 mt-0.5" />
            <p>
              <strong>Sample Placeholder Content Notice:</strong> No fabricated
              clients, partnerships or performance metrics are displayed. The
              three cards below are editable CMS schema slots defined in{" "}
              <code className="font-mono">src/lib/site-data.ts</code>{" "}
              (<code className="font-mono">PROJECTS_CMS</code>) ready to be
              replaced with verified engagements or connected to a headless CMS
              prior to live promotion.
            </p>
          </div>

          <div className="space-y-10">
            {PROJECTS_CMS.map((project, idx) => (
              <article
                key={project.slug}
                className="grid grid-cols-1 lg:grid-cols-12 border border-charcoal/14 bg-ivory-pure overflow-hidden"
              >
                <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover opacity-85"
                  />
                  <span className="absolute top-4 left-4 bg-charcoal/90 text-copper font-mono text-[10.5px] uppercase tracking-[0.12em] px-2.5 py-1">
                    Sample Slot 0{idx + 1} · Hide or Replace Live
                  </span>
                </div>

                <div className="lg:col-span-7 p-8 space-y-5 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="uppercase tracking-[0.16em] text-emerald font-semibold">
                        {project.industryCategory}
                      </span>
                      <span className="font-mono text-muted">{project.dateLabel}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-medium text-charcoal">
                      {project.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-muted">{project.summary}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-charcoal/10 text-xs">
                      <div>
                        <p className="font-semibold uppercase tracking-[0.12em] text-charcoal mb-1.5">
                          Scope of Work
                        </p>
                        <p className="text-muted leading-relaxed">{project.scope}</p>
                      </div>
                      <div>
                        <p className="font-semibold uppercase tracking-[0.12em] text-charcoal mb-1.5">
                          Verified Outcomes
                        </p>
                        <p className="text-muted leading-relaxed">{project.outcomeNote}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-charcoal/10">
                    <div className="flex flex-wrap gap-1.5">
                      {project.servicesProvided.map((srv) => (
                        <span
                          key={srv}
                          className="text-[11px] px-2.5 py-1 bg-ivory border border-charcoal/12 text-charcoal/80"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/contact#enquiry-form"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.07em] text-forest hover:text-emerald"
                    >
                      Enquire for Similar Scope
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
