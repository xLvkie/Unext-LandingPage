"use client";

import { useEffect, useRef, useState } from "react";

export interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
  immediate?: boolean;
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.08,
  rootMargin = "0px 0px -32px 0px",
  once = true,
  immediate = false,
}: UseScrollRevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(immediate);

  useEffect(() => {
    if (immediate || isVisible) {
      return;
    }

    const element = ref.current;
    if (!element) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => {
        setIsVisible(true);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const revealIfInOrAboveViewport = () => {
      const rect = element.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.98) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top <= window.innerHeight
          ) {
            setIsVisible(true);
            if (once) {
              observer.unobserve(entry.target);
            }
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    const handleScrollCheck = () => {
      if (revealIfInOrAboveViewport() && once) {
        observer.unobserve(element);
        window.removeEventListener("scroll", handleScrollCheck);
      }
    };

    window.addEventListener("scroll", handleScrollCheck, { passive: true });

    // Initial check for reloads mid-page and delayed fallback for rapid jumps
    const frameId = window.requestAnimationFrame(handleScrollCheck);
    const safetyTimer = window.setTimeout(handleScrollCheck, 1200);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(safetyTimer);
      window.removeEventListener("scroll", handleScrollCheck);
      observer.disconnect();
    };
  }, [immediate, isVisible, once, rootMargin, threshold]);

  return { ref, isVisible: immediate || isVisible };
}
