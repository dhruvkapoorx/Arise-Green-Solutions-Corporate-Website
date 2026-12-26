"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Info, Search } from "lucide-react";
import { MATERIALS } from "@/lib/site-data";

export function MaterialsExplorer() {
  const [activeTab, setActiveTab] = useState<"all" | "ewaste" | "metals">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MATERIALS.filter((item) => {
      const matchTab = activeTab === "all" || item.category === activeTab;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q);
      return matchTab && matchQuery;
    });
  }, [activeTab, query]);

  return (
    <div className="space-y-10">
      {/* Visual Category Pair */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <button
          type="button"
          onClick={() => setActiveTab("ewaste")}
          className={`group relative overflow-hidden aspect-[16/9] border text-left transition-all cursor-pointer ${
            activeTab === "ewaste" ? "border-copper ring-2 ring-copper/40" : "border-charcoal/15"
          }`}
        >
          <Image
            src="/images/materials-ewaste.jpg"
            alt="Enterprise circuit boards and electronic waste components"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/45 to-charcoal/15" />
          <div className="absolute bottom-6 left-6 right-6 text-ivory">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">
              Stream 01 · 08 Categories
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-medium mt-1">
              Electronic Waste
            </h3>
            <p className="text-sm text-ivory/80 mt-2 max-w-md">
              Computers, laptops, servers, PCBs, peripherals, cables and communication hardware.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("metals")}
          className={`group relative overflow-hidden aspect-[16/9] border text-left transition-all cursor-pointer ${
            activeTab === "metals" ? "border-copper ring-2 ring-copper/40" : "border-charcoal/15"
          }`}
        >
          <Image
            src="/images/stage-06-circular.jpg"
            alt="Recovered copper wire and aluminium metal streams"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-charcoal/15" />
          <div className="absolute bottom-6 left-6 right-6 text-ivory">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">
              Stream 02 · 06 Categories
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-medium mt-1">
              Metals & Recoverable Materials
            </h3>
            <p className="text-sm text-ivory/80 mt-2 max-w-md">
              Copper, brass, aluminium, iron, steel and segregated mixed industrial scrap.
            </p>
          </div>
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-charcoal/12">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Material categories">
          {[
            { id: "all", label: "All Categories (14)" },
            { id: "ewaste", label: "Electronic Waste (8)" },
            { id: "metals", label: "Metals & Recovery (6)" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id as "all" | "ewaste" | "metals")}
              className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] border transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-forest text-ivory border-forest"
                  : "bg-ivory-pure text-charcoal border-charcoal/15 hover:border-forest"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <label className="relative w-full sm:w-72">
          <span className="sr-only">Filter material categories</span>
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search material (e.g. copper, PCB)..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-ivory-pure border border-charcoal/18 text-charcoal placeholder:text-muted/70 focus:border-emerald outline-none"
          />
        </label>
      </div>

      {/* Editorial Row Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeTab}-${query}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="divide-y divide-charcoal/12 border-t border-b border-charcoal/12"
        >
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted">
              No material categories match &ldquo;{query}&rdquo;. Try another keyword or submit a custom enquiry.
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.code}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-ivory-pure/70 transition-colors px-2 sm:px-4"
              >
                <div className="md:col-span-1 font-mono text-xs text-emerald font-medium">
                  {item.code}
                </div>
                <div className="md:col-span-3">
                  <h4 className="font-display text-lg font-medium text-charcoal">
                    {item.name}
                  </h4>
                  <span className="text-[10.5px] uppercase tracking-[0.14em] text-muted">
                    {item.category === "ewaste" ? "Electronic Waste" : "Metal Stream"}
                  </span>
                </div>
                <div className="md:col-span-4 text-sm text-muted leading-relaxed">
                  {item.description}
                </div>
                <div className="md:col-span-3 text-[13px] text-charcoal/80 leading-relaxed">
                  {item.recoveryNote}
                </div>
                <div className="md:col-span-1 flex md:justify-end">
                  <Link
                    href={`/contact?material=${encodeURIComponent(item.name)}#enquiry-form`}
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.06em] text-forest hover:text-emerald transition-colors"
                  >
                    Quote
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))
          )}
        </motion.div>
      </AnimatePresence>

      {/* Honest Scope Disclaimer */}
      <div className="flex items-start gap-3 p-5 bg-ivory-dim/70 border border-charcoal/12 text-xs leading-relaxed text-charcoal/80">
        <Info className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
        <p>
          <strong>Operational Scope Notice:</strong> Actual acceptance, collection
          and processing of any listed e-waste or recyclable metal category remain
          subject to applicable regulatory permissions, verified entity
          authorisations and current operational capabilities. Contact our team to
          confirm eligibility for your specific consignment.
        </p>
      </div>
    </div>
  );
}
