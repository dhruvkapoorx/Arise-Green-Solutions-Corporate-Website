"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/site-data";
import { BrandWordmark } from "./BrandMark";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDarkHeroRoute =
    pathname === "/" ||
    pathname === "/process" ||
    pathname === "/sustainability" ||
    pathname === "/partnerships";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const useLightText = scrolled || isDarkHeroRoute;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-forest-deep/92 backdrop-blur-md border-b border-ivory/12 py-3"
            : isDarkHeroRoute
            ? "bg-gradient-to-b from-charcoal/65 via-charcoal/25 to-transparent border-b border-ivory/10 py-5"
            : "bg-ivory/92 backdrop-blur-md border-b border-charcoal/10 py-4"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
          <Link href="/" aria-label="Arise Green Solutions Home" className="shrink-0">
            <BrandWordmark variant={useLightText ? "light" : "dark"} />
          </Link>

          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[13px] font-medium tracking-[0.02em] transition-colors py-1 ${
                    useLightText
                      ? active
                        ? "text-copper"
                        : "text-ivory/85 hover:text-ivory"
                      : active
                      ? "text-emerald"
                      : "text-charcoal/80 hover:text-charcoal"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] ${
                        useLightText ? "bg-copper" : "bg-emerald"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact#enquiry-form"
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-[12.5px] font-semibold tracking-[0.04em] uppercase transition-all duration-200 ${
                useLightText
                  ? "bg-copper text-forest-deep hover:bg-copper-soft"
                  : "bg-forest text-ivory hover:bg-emerald"
              }`}
            >
              Business Enquiry
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`xl:hidden inline-flex items-center justify-center w-10 h-10 border transition-colors ${
                useLightText
                  ? "border-ivory/25 text-ivory hover:border-copper hover:text-copper"
                  : "border-charcoal/20 text-charcoal hover:border-forest"
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-forest-deep text-ivory pt-24 px-6 pb-10 overflow-y-auto xl:hidden flex flex-col justify-between"
          >
            <nav aria-label="Mobile navigation" className="divide-y divide-ivory/12 border-t border-b border-ivory/12">
              {NAV_LINKS.map((item, idx) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between py-4 group"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-[11px] font-mono text-copper/80">
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display text-2xl font-medium ${
                          active ? "text-copper" : "text-ivory"
                        }`}
                      >
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-ivory/50 group-hover:text-copper transition-colors" />
                  </Link>
                );
              })}
            </nav>

            <div className="pt-8 space-y-5">
              <div className="grid grid-cols-2 gap-3 text-xs text-ivory/75">
                <Link href="/materials" className="hover:text-copper transition-colors">
                  Materials We Handle
                </Link>
                <Link href="/certifications" className="hover:text-copper transition-colors">
                  Certifications & Compliance
                </Link>
                <Link href="/projects" className="hover:text-copper transition-colors">
                  Projects / Case Studies
                </Link>
                <Link href="/partnerships" className="hover:text-copper transition-colors">
                  Business Partnerships
                </Link>
              </div>
              <Link
                href="/contact#enquiry-form"
                className="flex w-full items-center justify-center gap-2 bg-copper text-forest-deep py-4 text-sm font-semibold uppercase tracking-[0.06em]"
              >
                Submit Business Enquiry
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
