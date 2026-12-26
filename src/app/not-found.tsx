import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[75vh] flex items-center bg-ivory text-charcoal pt-32 pb-20 editorial-grid-bg-light">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <span className="font-mono text-xs px-2.5 py-1 border border-emerald/35 text-emerald">
          404
        </span>
        <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.06] mt-6 max-w-2xl">
          This page could not be located.
        </h1>
        <p className="text-base text-muted leading-relaxed mt-5 max-w-lg">
          The route you requested may have moved or is no longer available.
          Return to the homepage or submit a business enquiry directly.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-forest text-ivory px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.07em] hover:bg-emerald transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Return Home
          </Link>
          <Link
            href="/contact#enquiry-form"
            className="inline-flex items-center gap-2 border border-charcoal/25 text-charcoal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.07em] hover:border-forest transition-colors"
          >
            Business Enquiry
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
