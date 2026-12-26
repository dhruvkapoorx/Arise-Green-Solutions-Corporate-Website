import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface PageHeroProps {
  index?: string;
  eyebrow: string;
  title: string;
  description: string;
  theme?: "light" | "dark";
  image?: string;
  imageAlt?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function PageHero({
  index,
  eyebrow,
  title,
  description,
  theme = "light",
  image,
  imageAlt = "",
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
}: PageHeroProps) {
  const isDark = theme === "dark";

  return (
    <section
      className={`relative overflow-hidden border-b ${
        isDark
          ? "bg-forest-deep text-ivory border-ivory/12 pt-32 pb-20 lg:pt-40 lg:pb-24"
          : "bg-ivory text-charcoal border-charcoal/12 pt-32 pb-16 lg:pt-36 lg:pb-20 editorial-grid-bg-light"
      }`}
    >
      {isDark && image && (
        <div className="absolute inset-0 z-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/75 to-forest-deep/60" />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3 mb-7">
          {index && (
            <span
              className={`font-mono text-xs px-2.5 py-1 border ${
                isDark
                  ? "border-copper/40 text-copper"
                  : "border-emerald/30 text-emerald"
              }`}
            >
              {index}
            </span>
          )}
          <span
            className={`text-[11.5px] font-semibold uppercase tracking-[0.2em] ${
              isDark ? "text-copper" : "text-emerald"
            }`}
          >
            {eyebrow}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-medium leading-[1.06] tracking-[-0.03em]">
              {title}
            </h1>
          </div>
          <div className="lg:col-span-4 space-y-6">
            <p
              className={`text-[15.5px] leading-relaxed ${
                isDark ? "text-ivory/80" : "text-muted"
              }`}
            >
              {description}
            </p>
            {(ctaLabel || secondaryLabel) && (
              <div className="flex flex-wrap gap-3">
                {ctaLabel && ctaHref && (
                  <Link
                    href={ctaHref}
                    className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] transition-colors ${
                      isDark
                        ? "bg-copper text-forest-deep hover:bg-copper-soft"
                        : "bg-forest text-ivory hover:bg-emerald"
                    }`}
                  >
                    {ctaLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                )}
                {secondaryLabel && secondaryHref && (
                  <Link
                    href={secondaryHref}
                    className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] border transition-colors ${
                      isDark
                        ? "border-ivory/25 text-ivory hover:border-copper hover:text-copper"
                        : "border-charcoal/20 text-charcoal hover:border-forest"
                    }`}
                  >
                    {secondaryLabel}
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
