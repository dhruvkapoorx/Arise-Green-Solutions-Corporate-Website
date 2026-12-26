import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { RecyclingLifecycle } from "@/components/RecyclingLifecycle";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Experience the complete 6-stage Arise Green Solutions lifecycle — from collection and inspection through refurbishment, dismantling, recycling and circular return.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        index="03"
        eyebrow="End-to-End Material Journey"
        title="Six connected stages from intake to circular return."
        description="Follow how discarded corporate electronics and recyclable metals move cleanly through collection, inspection, refurbishment, dismantling, processing and manufacturing return."
        theme="dark"
        image="/images/hero-facility.jpg"
        imageAlt="Modern electronics recovery sorting facility"
        ctaLabel="Schedule a Collection"
        ctaHref="/contact?requirement=Collection#enquiry-form"
      />
      <RecyclingLifecycle />
      <CtaBand />
    </>
  );
}
