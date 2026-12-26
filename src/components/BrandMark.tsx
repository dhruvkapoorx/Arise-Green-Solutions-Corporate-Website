import React from "react";
import { Lexend } from "next/font/google";

const lexend = Lexend({ subsets: ["latin"], weight: "300" });

interface BrandMarkProps {
  className?: string;
  size?: number;
  variant?: "light" | "dark";
}

/** Arise sunburst mark, simplified from the business card so it stays clear at small sizes. */
export function BrandMark({
  className = "",
  size = 40,
  variant = "light",
}: BrandMarkProps) {
  const color = variant === "light" ? "#D9DEE7" : "#3F4756";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke={color}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path strokeWidth="3.2" d="M50.0 29.0L50.0 2.0M55.4 29.7L62.4 3.6M60.5 31.8L74.0 8.4M64.8 35.2L83.9 16.1M68.2 39.5L91.6 26.0M70.3 44.6L96.4 37.6M71.0 50.0L98.0 50.0M70.3 55.4L96.4 62.4M68.2 60.5L91.6 74.0M64.8 64.8L83.9 83.9M60.5 68.2L74.0 91.6M55.4 70.3L62.4 96.4M50.0 71.0L50.0 98.0M44.6 70.3L37.6 96.4M39.5 68.2L26.0 91.6M35.2 64.8L16.1 83.9M31.8 60.5L8.4 74.0M29.7 55.4L3.6 62.4M29.0 50.0L2.0 50.0M29.7 44.6L3.6 37.6M31.8 39.5L8.4 26.0M35.2 35.2L16.1 16.1M39.5 31.8L26.0 8.4M44.6 29.7L37.6 3.6" />
      <path strokeWidth="2" d="M52.7 29.2L55.0 12.3M58.0 30.6L64.5 14.9M62.8 33.3L73.1 19.9M66.7 37.2L80.1 26.9M69.4 42.0L85.1 35.5M70.8 47.3L87.7 45.0M70.8 52.7L87.7 55.0M69.4 58.0L85.1 64.5M66.7 62.8L80.1 73.1M62.8 66.7L73.1 80.1M58.0 69.4L64.5 85.1M52.7 70.8L55.0 87.7M47.3 70.8L45.0 87.7M42.0 69.4L35.5 85.1M37.2 66.7L26.9 80.1M33.3 62.8L19.9 73.1M30.6 58.0L14.9 64.5M29.2 52.7L12.3 55.0M29.2 47.3L12.3 45.0M30.6 42.0L14.9 35.5M33.3 37.2L19.9 26.9M37.2 33.3L26.9 19.9M42.0 30.6L35.5 14.9M47.3 29.2L45.0 12.3" />
    </svg>
  );
}

export function BrandWordmark({
  variant = "light",
  className = "",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const textColor = variant === "light" ? "text-ivory" : "text-charcoal";
  const subColor = variant === "light" ? "text-copper" : "text-emerald";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <BrandMark variant={variant} className="h-9 w-9 shrink-0 md:h-10 md:w-10 lg:h-11 lg:w-11" />
      <span className="flex flex-col leading-none">
      <span
  className={`${lexend.className} text-xl sm:text-2xl uppercase tracking-[0.4em] leading-none ${textColor}`}
>
  Arise
</span>
        <span
          className={`mt-[3px] text-[9.5px] font-medium tracking-[0.26em] uppercase ${subColor}`}
        >
          Green Solutions
        </span>
      </span>
    </span>
  );
}
