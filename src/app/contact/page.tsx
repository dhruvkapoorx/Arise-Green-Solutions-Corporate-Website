import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare, Phone, ShieldAlert } from "lucide-react";
import { COMPANY } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";
import { BusinessEnquiryForm } from "@/components/BusinessEnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us & Business Enquiry",
  description:
    "Submit a business enquiry, schedule an e-waste collection or discuss corporate resource recovery partnerships with Arise Green Solutions.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ requirement?: string; material?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <PageHero
        index="10"
        eyebrow="Contact & Lead Desk"
        title="Start a business enquiry or schedule a collection."
        description="Provide your organisation details, material categories and estimated quantities below. Our form validates every field and connects securely to Google Sheets once configured."
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Directory Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="bg-forest-deep text-ivory p-8 space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-copper mb-1">
                  Company
                </p>
                <h2 className="font-display text-2xl font-medium">
                  {COMPANY.legalName}
                </h2>
              </div>

              <div className="divide-y divide-ivory/12 border-t border-b border-ivory/12 text-sm">
                <div className="py-4 flex items-start gap-3">
                  <Mail className="w-4 h-4 text-copper shrink-0 mt-1" />
                  <div className="space-y-1 min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-copper/85">
                      Business Email (Provisional)
                    </p>
                    <a
                      href={`mailto:${COMPANY.provisionalPrimaryEmail}`}
                      className="text-ivory/90 hover:text-copper break-all"
                    >
                      {COMPANY.provisionalPrimaryEmail}
                    </a>
                    <p className="text-[11px] text-ivory/60">
                      Confirm primary public inbox before launch.
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3">
                  <Phone className="w-4 h-4 text-copper shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-copper/85">
                      Business Phone
                    </p>
                    <p className="text-ivory/75">{COMPANY.phonePlaceholder}</p>
                  </div>
                </div>

                <div id="whatsapp-channel" className="py-4 flex items-start gap-3 scroll-mt-28">
                  <MessageSquare className="w-4 h-4 text-copper shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-copper/85">
                      Direct WhatsApp
                    </p>
                    <p className="text-ivory/75">{COMPANY.whatsappPlaceholder}</p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-copper shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-copper/85">
                      Registered / Office Address
                    </p>
                    <p className="text-ivory/75">{COMPANY.addressPlaceholder}</p>
                    <p className="text-[11px] text-ivory/60">
                      Interactive map will be added once the verified address is supplied.
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-xs text-ivory/70">
                <p className="uppercase tracking-[0.14em] text-copper/85 mb-1">
                  Social Media
                </p>
                <p>{COMPANY.socialPlaceholder}</p>
              </div>
            </div>

            <div className="border border-copper/45 bg-copper/12 p-5 text-xs leading-relaxed text-charcoal flex items-start gap-3">
              <ShieldAlert className="w-4 h-4 text-forest shrink-0 mt-0.5" />
              <p>
                <strong>Pre-Launch Note:</strong> Secondary email{" "}
                <span className="font-mono break-all">{COMPANY.provisionalSecondaryEmail}</span>{" "}
                was previously shared and should be confirmed before displaying
                publicly.
              </p>
            </div>
          </aside>

          {/* Main Lead Generation Form */}
          <div className="lg:col-span-8">
            <BusinessEnquiryForm
              defaultRequirement={params.requirement}
              defaultMaterial={params.material}
            />
          </div>
        </div>
      </section>
    </>
  );
}
