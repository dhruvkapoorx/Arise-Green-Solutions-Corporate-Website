import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { MaterialsExplorer } from "@/components/MaterialsExplorer";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Materials We Handle",
  description:
    "Interactive catalogue of electronic waste and recoverable metal categories handled by Arise Green Solutions, subject to applicable operational permissions.",
};

export default function MaterialsPage() {
  return (
    <>
      <PageHero
        index="05"
        eyebrow="Materials We Handle"
        title="Electronic waste and recoverable industrial metals."
        description="Search and filter the material categories we inspect, segregate, evaluate for reuse or route for responsible metal recovery."
        ctaLabel="Request a Quote"
        ctaHref="/contact#enquiry-form"
      />
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <MaterialsExplorer />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
