import React from "react";
import { cn } from "@/lib/utils";

interface UnextLogoProps {
  name?: string;
  subtitle?: string;
  size?: "sm" | "md";
  showSubtitle?: boolean;
  className?: string;
}

export function UnextLogo({
  name = "UNEXT",
  subtitle = "By Nextworks",
  size = "md",
  showSubtitle = true,
  className,
}: UnextLogoProps) {
  const iconDimensions = size === "sm" ? "h-9 w-9" : "h-10 w-10";
  const textSize = size === "sm" ? "text-xl" : "text-2xl";

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        className={cn(
          "relative flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#355BFF] via-[#274DEA] to-[#1B38B8] shadow-md shadow-[#274DEA]/25 ring-1 ring-white/20",
          iconDimensions
        )}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19 17.5C19 16.6716 19.6716 16 20.5 16H26.5C27.3284 16 28 16.6716 28 17.5V35.2C28 38.4585 29.7406 40.3 32 40.3C34.2594 40.3 36 38.4585 36 35.2V17.5C36 16.6716 36.6716 16 37.5 16H43.5C44.3284 16 45 16.6716 45 17.5V35.5C45 43.3989 39.6798 48.5 32 48.5C24.3202 48.5 19 43.3989 19 35.5V17.5Z"
            fill="#FFFFFF"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-extrabold tracking-tight text-[#0F172A]",
            textSize
          )}
        >
          {name}
        </span>
        {showSubtitle && (
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
}
