"use client";

import React from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

export type RevealDirection = "up" | "left" | "right" | "none";

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
  immediate?: boolean;
}

const hiddenDirectionClasses: Record<RevealDirection, string> = {
  up: "reveal-hidden-up",
  left: "reveal-hidden-left",
  right: "reveal-hidden-right",
  none: "reveal-hidden-none",
};

export function RevealOnScroll({
  children,
  className,
  delay = 0,
  direction = "up",
  immediate = false,
}: RevealOnScrollProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ immediate });

  return (
    <div
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(
        "reveal-base",
        isVisible ? "reveal-visible" : hiddenDirectionClasses[direction],
        className
      )}
    >
      {children}
    </div>
  );
}
