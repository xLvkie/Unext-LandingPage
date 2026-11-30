"use client";

import React from "react";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { ActionButton } from "@/components/ActionButton";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { APP_ROUTES, SECTION_ANCHORS } from "@/config/env";
import { useLanguage } from "@/i18n";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FF] via-[#F9FBFF] to-white pt-14 pb-20 lg:pt-24 lg:pb-28"
    >
      {/* Subtle architectural dot grid and primary glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-36 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#274DEA]/8 blur-3xl" />
        <div className="h-full w-full opacity-35 bg-[radial-gradient(#274DEA_1px,transparent_1px)] bg-[length:26px_26px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_35%,#000_55%,transparent_100%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <RevealOnScroll immediate>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#274DEA]/20 bg-white/95 px-4 py-1.5 text-xs font-semibold text-[#274DEA] shadow-sm shadow-[#274DEA]/10">
            <ShieldCheck className="h-4 w-4 text-[#059669]" aria-hidden="true" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-slate-900 leading-[1.12] sm:text-5xl lg:text-6xl">
            {t.hero.titleStart}
            <span className="bg-gradient-to-r from-[#274DEA] to-[#1B38B8] bg-clip-text text-transparent">
              {t.hero.titleHighlight}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg lg:text-xl">
            {t.hero.subtitle}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <ActionButton
              href={APP_ROUTES.register}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto px-8 py-4 text-base font-bold"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </ActionButton>
            <ActionButton
              href={SECTION_ANCHORS.roles}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto px-8 py-4 text-base font-semibold"
            >
              {t.hero.secondaryCta}
            </ActionButton>
          </div>
        </RevealOnScroll>

        <RevealOnScroll immediate delay={120} className="mt-14">
          <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-sm sm:p-6">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-100 pb-5 text-left sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF3FF] text-[#274DEA]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {t.hero.aiCardTitle}
                  </p>
                  <p className="text-xs text-slate-500">
                    {t.hero.aiCardSubtitle}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.hero.aiCardStatus}</span>
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
              {t.hero.metrics.map((metric) => (
                <div
                  key={metric.value}
                  className="rounded-xl border border-slate-100 bg-[#F8FAFF] px-4 py-3"
                >
                  <p className="text-base font-extrabold tracking-tight text-[#274DEA]">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-600">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
