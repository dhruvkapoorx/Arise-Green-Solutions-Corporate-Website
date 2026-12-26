import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MessageSquare } from "lucide-react";

interface CtaBandProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function CtaBand({
  eyebrow = "Corporate Partnerships",
  title = "Let’s Build a More Sustainable Future Together.",
  description = "Whether you are a multinational corporation, startup, manufacturer, corporate organisation or electronics supplier, partner with Arise Green Solutions to manage electronic waste responsibly and unlock the value of recoverable resources.",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-forest-deep text-ivory py-24 lg:py-28 border-t border-ivory/10">
      <div className="absolute inset-0 z-0 opacity-20">
        <Image
          src="/images/about-editorial.jpg"
          alt="Modern sustainable corporate atrium"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-forest-deep via-forest-deep/90 to-forest-deep/80" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-copper">
              {eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-medium leading-[1.06]">
              {title}
            </h2>
            <p className="text-base leading-relaxed text-ivory/80 max-w-2xl">
              {description}
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row flex-wrap gap-3 lg:justify-end">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center justify-center gap-2 bg-copper text-forest-deep px-6 py-4 text-xs font-semibold uppercase tracking-[0.07em] hover:bg-copper-soft transition-colors"
            >
              Submit a Business Enquiry
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact?requirement=Collection#enquiry-form"
              className="inline-flex items-center justify-center gap-2 border border-ivory/30 text-ivory px-6 py-4 text-xs font-semibold uppercase tracking-[0.07em] hover:border-copper hover:text-copper transition-colors"
            >
              Schedule a Collection
            </Link>
            <Link
              href="/contact#whatsapp-channel"
              className="inline-flex items-center justify-center gap-2 border border-emerald-bright/60 bg-emerald/25 text-ivory px-6 py-4 text-xs font-semibold uppercase tracking-[0.07em] hover:bg-emerald/45 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-copper" />
              Direct WhatsApp
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
