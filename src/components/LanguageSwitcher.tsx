"use client";

import React from "react";
import { useLanguage } from "@/i18n";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.languageSwitcher.groupAria}
      className={cn(
        "inline-flex items-center rounded-full border border-slate-200/90 bg-slate-100/80 p-0.5 shadow-xs",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setLanguage("es")}
        aria-label={t.languageSwitcher.switchToEs}
        aria-pressed={language === "es"}
        title={t.languageSwitcher.tooltipEs}
        className={cn(
          "cursor-pointer rounded-full px-2.5 py-1 text-xs font-bold tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#274DEA]",
          language === "es"
            ? "bg-[#274DEA] text-white shadow-sm shadow-[#274DEA]/25"
            : "text-slate-600 hover:text-slate-900"
        )}
      >
        ES
      </button>
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-label={t.languageSwitcher.switchToEn}
        aria-pressed={language === "en"}
        title={t.languageSwitcher.tooltipEn}
        className={cn(
          "cursor-pointer rounded-full px-2.5 py-1 text-xs font-bold tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#274DEA]",
          language === "en"
            ? "bg-[#274DEA] text-white shadow-sm shadow-[#274DEA]/25"
            : "text-slate-600 hover:text-slate-900"
        )}
      >
        EN
      </button>
    </div>
  );
}
