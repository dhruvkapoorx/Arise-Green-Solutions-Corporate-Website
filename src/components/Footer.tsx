"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, Minus, Phone, Plus } from "lucide-react";
import { COMPANY, FOOTER_COLUMNS } from "@/lib/site-data";
import { BrandWordmark } from "./BrandMark";

const ALL_SITE_ROUTES = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "E-Waste Collection", href: "/services/e-waste-collection" },
  { label: "Metal Recovery", href: "/services/metal-recovery" },
  { label: "Refurbishment", href: "/services/electronics-refurbishment" },
  { label: "Our Process", href: "/process" },
  { label: "Industries", href: "/industries" },
  { label: "Materials", href: "/materials" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Certifications", href: "/certifications" },
  { label: "Projects", href: "/projects" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const [openAccordion, setOpenAccordion] = useState<"pages" | "legal" | null>(null);

  return (
    <footer className="bg-charcoal text-ivory border-t border-ivory/10">
      {/* Koch-inspired Photo-Backed Top Editorial Banner */}
      <div className="relative overflow-hidden border-b border-ivory/12">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/images/hero-facility.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/88 to-forest-deep/85" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-16 pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <Link href="/" aria-label="Arise Green Solutions">
                <BrandWordmark variant="light" />
              </Link>
              <a
                href={`mailto:${COMPANY.provisionalPrimaryEmail}`}
                className="block font-display text-2xl sm:text-3xl lg:text-[34px] font-medium text-copper hover:text-copper-soft transition-colors break-all"
              >
                {COMPANY.provisionalPrimaryEmail}
              </a>
              <p className="text-sm leading-relaxed text-muted-light max-w-md">
                {COMPANY.tagline} Responsible e-waste management, metal recovery
                and electronics refurbishment.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact#enquiry-form"
                  className="inline-flex items-center gap-2 bg-copper text-forest-deep px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] hover:bg-copper-soft transition-colors"
                >
                  Schedule a Collection
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/partnerships"
                  className="inline-flex items-center gap-2 border border-ivory/25 text-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] hover:border-copper hover:text-copper transition-colors"
                >
                  Partner With Us
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title}>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-copper mb-5">
                    {col.title}
                  </h3>
                  <ul className="space-y-3">
                    {col.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-[13.5px] text-ivory/75 hover:text-ivory transition-colors leading-snug inline-block"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Koch-style Expandable Sitemap Accordion Rows */}
      <div className="border-b border-ivory/10">
        <button
          type="button"
          onClick={() =>
            setOpenAccordion((prev) => (prev === "pages" ? null : "pages"))
          }
          aria-expanded={openAccordion === "pages"}
          className="w-full py-5 px-5 sm:px-8 lg:px-12 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory/80 hover:text-copper transition-colors cursor-pointer"
        >
          {openAccordion === "pages" ? (
            <Minus className="w-3.5 h-3.5 text-copper" />
          ) : (
            <Plus className="w-3.5 h-3.5 text-copper" />
          )}
          <span>All Website Pages (16)</span>
        </button>
        <AnimatePresence initial={false}>
          {openAccordion === "pages" && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-ivory/10 bg-forest-deep/40"
            >
              <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-6 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.12em]">
                {ALL_SITE_ROUTES.map((route) => (
                  <Link
                    key={route.href}
                    href={route.href}
                    className="text-ivory/75 hover:text-copper transition-colors"
                  >
                    {route.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="border-b border-ivory/10">
        <button
          type="button"
          onClick={() =>
            setOpenAccordion((prev) => (prev === "legal" ? null : "legal"))
          }
          aria-expanded={openAccordion === "legal"}
          className="w-full py-5 px-5 sm:px-8 lg:px-12 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory/80 hover:text-copper transition-colors cursor-pointer"
        >
          {openAccordion === "legal" ? (
            <Minus className="w-3.5 h-3.5 text-copper" />
          ) : (
            <Plus className="w-3.5 h-3.5 text-copper" />
          )}
          <span>Legal & Compliance Pages</span>
        </button>
        <AnimatePresence initial={false}>
          {openAccordion === "legal" && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-ivory/10 bg-forest-deep/40"
            >
              <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-6 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.12em]">
                <Link href="/privacy-policy" className="text-ivory/75 hover:text-copper transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-ivory/75 hover:text-copper transition-colors">
                  Terms & Conditions
                </Link>
                <Link href="/certifications" className="text-ivory/75 hover:text-copper transition-colors">
                  Certifications Register
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Koch-inspired 4-Cell Bottom Utility Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-ivory/10 border-b border-ivory/10 text-xs">
        <a
          href={`mailto:${COMPANY.provisionalPrimaryEmail}`}
          className="p-6 flex items-center justify-center gap-2.5 text-ivory/75 hover:text-copper transition-colors"
        >
          <Mail className="w-4 h-4 text-copper" />
          <span>Email Desk (Provisional)</span>
        </a>
        <div className="p-6 flex items-center justify-center gap-2.5 text-ivory/60">
          <Phone className="w-4 h-4 text-copper/80" />
          <span className="truncate">{COMPANY.phonePlaceholder}</span>
        </div>
        <div className="p-6 flex items-center justify-center text-ivory/60 text-center">
          <span className="truncate">{COMPANY.addressPlaceholder}</span>
        </div>
        <div className="p-6 flex items-center justify-center text-copper/85 font-mono uppercase tracking-[0.14em]">
          © {year} {COMPANY.legalName}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-5 text-[11.5px] text-muted-light text-center">
        Service acceptance is subject to applicable operational permissions and verified authorisation scope.
      </div>
    </footer>
  );
}
