"use client";

import React from "react";
import { CheckCircle2, Search, ShieldCheck, Sparkles } from "lucide-react";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { useLanguage } from "@/i18n";

const featureIcons = {
  verified: ShieldCheck,
  sharedBoard: Search,
  aiMatching: Sparkles,
  singleApply: CheckCircle2,
} as const;

const featureIconStyles = {
  verified: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
  sharedBoard: "bg-[#EEF3FF] text-[#274DEA] border-[#274DEA]/20",
  aiMatching: "bg-indigo-50 text-indigo-700 border-indigo-200/70",
  singleApply: "bg-sky-50 text-sky-700 border-sky-200/70",
} as const;

export function FeaturesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="beneficios"
      className="scroll-mt-20 bg-[#F8FAFF] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#274DEA]">
              {t.features.eyebrow}
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.features.title}
            </h2>
            <p className="mt-3 text-base text-slate-600">
              {t.features.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.features.items.map((item, index) => {
            const Icon = featureIcons[item.id];
            return (
              <RevealOnScroll
                key={item.id}
                delay={index * 90}
                className="h-full"
              >
                <div className="group flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#274DEA]/35 hover:shadow-lg hover:shadow-[#274DEA]/8">
                  <div
                    className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${featureIconStyles[item.id]}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
