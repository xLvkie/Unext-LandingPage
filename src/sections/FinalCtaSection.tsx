"use client";

import React from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { ActionButton } from "@/components/ActionButton";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { APP_ROUTES } from "@/config/env";
import { useLanguage } from "@/i18n";

export function FinalCtaSection() {
  const { t } = useLanguage();

  return (
    <section
      id="unirse"
      className="scroll-mt-20 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#274DEA] via-[#2142CA] to-[#162F9E] px-6 py-14 text-center text-white shadow-2xl shadow-[#274DEA]/25 sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#8EB9FC]/20 blur-3xl"
            />

            <div className="relative z-10 mx-auto max-w-3xl">
              <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.14em] text-white">
                {t.cta.badge}
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t.cta.title}
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
                {t.cta.subtitle}
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <ActionButton
                  href={APP_ROUTES.register}
                  variant="white"
                  size="lg"
                  className="w-full sm:w-auto px-8 py-4 text-base font-extrabold"
                >
                  <span>{t.cta.primaryCta}</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </ActionButton>
                <ActionButton
                  href={APP_ROUTES.login}
                  variant="ghost"
                  size="lg"
                  className="w-full sm:w-auto px-7 py-4 text-base font-semibold"
                >
                  {t.cta.secondaryCta}
                </ActionButton>
              </div>

              <p className="mt-6 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-blue-100/90">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.cta.ssoNote}</span>
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
