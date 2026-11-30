"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ActionVariant = "primary" | "secondary" | "outline" | "ghost" | "white";
type ActionSize = "sm" | "md" | "lg";

interface ActionButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: ActionVariant;
  size?: ActionSize;
  className?: string;
  title?: string;
  ariaLabel?: string;
}

const variantStyles: Record<ActionVariant, string> = {
  primary:
    "bg-gradient-to-r from-[#274DEA] to-[#1E3BB8] text-white shadow-md shadow-[#274DEA]/25 hover:shadow-lg hover:shadow-[#274DEA]/30 hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "bg-[#EEF3FF] text-[#274DEA] border border-[#274DEA]/20 hover:bg-[#E0E9FF] hover:border-[#274DEA]/35 hover:-translate-y-0.5",
  outline:
    "bg-white text-slate-800 border border-slate-200/90 shadow-xs hover:border-[#274DEA]/40 hover:text-[#274DEA] hover:bg-[#F8FAFF] hover:-translate-y-0.5",
  ghost:
    "bg-transparent text-white/95 border border-white/25 hover:bg-white/10 hover:border-white/45",
  white:
    "bg-white text-[#274DEA] shadow-lg shadow-slate-950/15 hover:bg-[#F8FAFF] hover:-translate-y-0.5 active:translate-y-0",
};

const sizeStyles: Record<ActionSize, string> = {
  sm: "px-4 py-2 text-xs rounded-lg gap-1.5",
  md: "px-5 py-2.5 text-sm rounded-xl gap-2",
  lg: "px-7 py-3.5 text-base rounded-xl gap-2.5",
};

const baseClasses =
  "inline-flex items-center justify-center font-semibold tracking-tight whitespace-nowrap transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#274DEA]";

export function ActionButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className,
  title,
  ariaLabel,
}: ActionButtonProps) {
  const composedClassName = cn(
    baseClasses,
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        title={title}
        aria-label={ariaLabel}
        className={composedClassName}
      >
        {children}
      </a>
    );
  }

  return (
    <Button
      type="button"
      onClick={onClick}
      title={title}
      aria-label={ariaLabel}
      className={cn("h-auto border-0", composedClassName)}
    >
      {children}
    </Button>
  );
}
