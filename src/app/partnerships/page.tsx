import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MessageSquare } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BusinessEnquiryForm } from "@/components/BusinessEnquiryForm";

export const metadata: Metadata = {
  title: "Business Partnerships",
  description:
    "Build long-term corporate e-waste management, ITAD, refurbishment and metal recovery partnerships with Arise Green Solutions.",
};

const MODELS = [
  {
    number: "01",
    title: "Recurring Corporate Collection",
    desc: "Scheduled quarterly, monthly or annual pickups aligned with IT hardware refresh and office decommissioning cycles.",
  },
  {
    number: "02",
    title: "Industrial Scrap Recovery",
    desc: "Continuous B2B procurement of production rejects, PCBs, copper wiring, aluminium frames and mixed metallic scrap.",
  },
  {
    number: "03",
    title: "Electronic Market Aggregation",
    desc: "Structured intake and sorting partnerships with electronic retailers, wholesalers and commercial markets.",
  },
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        index="09"
        eyebrow="Business Partnerships"
        title="Let’s Build a More Sustainable Future Together."
        description="Whether you are a multinational corporation, startup, manufacturer, corporate organisation or electronics supplier, partner with Arise Green Solutions to manage electronic waste responsibly and unlock the value of recoverable resources."
        theme="dark"
        image="/images/about-editorial.jpg"
        imageAlt="Modern sustainable corporate headquarters"
        ctaLabel="Submit Partnership Enquiry"
        ctaHref="#enquiry-form"
        secondaryLabel="Direct WhatsApp"
        secondaryHref="/contact#whatsapp-channel"
      />

      <section className="py-20 bg-ivory border-b border-charcoal/12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-charcoal/14">
            {MODELS.map((model) => (
              <div
                key={model.number}
                className="p-8 border-r border-b border-charcoal/14 bg-ivory-pure space-y-4"
              >
                <span className="font-mono text-xs text-emerald">{model.number}</span>
                <h2 className="font-display text-2xl font-medium text-charcoal">
                  {model.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted">{model.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-emerald">
                Why Partner With Us
              </p>
              <h2 className="font-display text-3xl font-medium leading-[1.1]">
                Built for long-term commercial reliability.
              </h2>
              <ul className="space-y-3 text-sm text-charcoal/85">
                {[
                  "Single accountable partner across e-waste, ITAD, refurbishment & metals",
                  "Reuse-first evaluation before material dismantling",
                  "Flexible one-time or recurring procurement cadence",
                  "Transparent pre-publication verification of credentials",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="p-5 bg-forest-deep text-ivory space-y-3">
                <p className="text-xs uppercase tracking-[0.16em] text-copper font-semibold">
                  Fast-Track Channels
                </p>
                <Link
                  href="/contact#whatsapp-channel"
                  className="inline-flex items-center gap-2 text-sm text-ivory hover:text-copper transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-copper" />
                  Direct WhatsApp (Add Verified Number)
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <BusinessEnquiryForm defaultRequirement="Procurement" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
