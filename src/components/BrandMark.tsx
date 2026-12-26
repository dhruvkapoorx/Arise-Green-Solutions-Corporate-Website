import React from "react";

interface BrandMarkProps {
  className?: string;
  size?: number;
  variant?: "light" | "dark";
}

/**
 * Temporary geometric brand mark for Arise Green Solutions combining
 * a subtle rising leaf blade, circular economy recovery loop, and copper node.
 * Replace this SVG seamlessly when the official logo asset is finalised.
 */
export function BrandMark({
  className = "",
  size = 34,
  variant = "light",
}: BrandMarkProps) {
  const strokePrimary = variant === "light" ? "#F3F4EF" : "#123D2D";
  const accent = "#D0A66B";
  const emerald = "#26734D";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Circular recovery arc */}
      <path
        d="M20 4.5C11.4396 4.5 4.5 11.4396 4.5 20C4.5 25.197 7.058 29.797 10.985 32.604"
        stroke={strokePrimary}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 35.5C28.5604 35.5 35.5 28.5604 35.5 20C35.5 14.803 32.942 10.203 29.015 7.396"
        stroke={accent}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Rising geometric leaf / precision vane */}
      <path
        d="M14.5 25.5C14.5 17.5 20.5 11.5 27.5 11.5C27.5 18.5 21.5 25.5 14.5 25.5Z"
        fill={emerald}
        fillOpacity="0.92"
        stroke={strokePrimary}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Central axis vein */}
      <path
        d="M14.5 25.5L23.5 16.5"
        stroke="#F3F4EF"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Copper recovery node */}
      <circle cx="29" cy="7.5" r="2.2" fill={accent} />
      <circle cx="11" cy="32.5" r="1.8" fill={strokePrimary} />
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
      <BrandMark variant={variant} size={32} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[15px] font-semibold tracking-[0.06em] uppercase ${textColor}`}
        >
          Arise Green
        </span>
        <span
          className={`mt-[3px] text-[9.5px] font-medium tracking-[0.26em] uppercase ${subColor}`}
        >
          Solutions
        </span>
      </span>
    </span>
  );
}
