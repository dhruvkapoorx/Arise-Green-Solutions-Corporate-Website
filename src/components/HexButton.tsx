import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

interface HexButtonProps {
  href: string;
  label: string;
  variant?: "dark" | "light" | "copper" | "ghost-light";
  direction?: "up-right" | "right" | "down";
  className?: string;
}

/**
 * Architectural sharp-edge editorial button inspired by Koch Finance's
 * signature hexagon-framed directional arrow CTA, tailored to Arise Green Solutions.
 */
export function HexButton({
  href,
  label,
  variant = "dark",
  direction = "up-right",
  className = "",
}: HexButtonProps) {
  const styles = {
    dark: "bg-forest-deep text-ivory hover:bg-forest border border-forest-deep",
    light: "bg-ivory text-forest-deep hover:bg-copper border border-ivory",
    copper: "bg-copper text-forest-deep hover:bg-copper-soft border border-copper",
    "ghost-light":
      "bg-charcoal/35 backdrop-blur-sm text-ivory border border-ivory/30 hover:border-copper hover:text-copper",
  }[variant];

  const hexStroke =
    variant === "ghost-light"
      ? "rgba(243,244,239,0.5)"
      : variant === "dark"
      ? "rgba(208,166,107,0.7)"
      : "rgba(18,61,45,0.45)";

  const Icon =
    direction === "down"
      ? ArrowDown
      : direction === "right"
      ? ArrowRight
      : ArrowUpRight;

  const isAnchor = href.startsWith("#");
  const inner = (
    <>
      <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap">
        {label}
      </span>
      <span className="relative flex items-center justify-center w-8 h-8 shrink-0">
        <svg
          viewBox="0 0 36 36"
          className="absolute inset-0 w-full h-full transition-transform duration-300 group-hover:rotate-30"
          fill="none"
          aria-hidden="true"
        >
          <polygon
            points="18,2 32,10 32,26 18,34 4,26 4,10"
            stroke={hexStroke}
            strokeWidth="1.25"
          />
        </svg>
        <Icon className="w-3.5 h-3.5 relative z-10 transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
      </span>
    </>
  );

  if (isAnchor) {
    return (
      <a
        href={href}
        className={`group inline-flex items-center justify-between gap-6 px-5 py-3.5 transition-all duration-200 ${styles} ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-between gap-6 px-5 py-3.5 transition-all duration-200 ${styles} ${className}`}
    >
      {inner}
    </Link>
  );
}
