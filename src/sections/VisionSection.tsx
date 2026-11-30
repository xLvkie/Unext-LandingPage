"use client";

import React from "react";
import {
  Briefcase,
  Building2,
  FileCheck,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { useLanguage } from "@/i18n";

const pillarIcons = {
  institutional: ShieldCheck,
  centralized: Briefcase,
  transparent: Sparkles,
} as const;

const pillarAccent = {
  institutional: "bg-[#059669] text-white",
  centralized: "bg-[#274DEA] text-white",
  transparent: "bg-[#1E1B4B] text-white",
} as const;

const goalIcons = {
  network: Building2,
  zeroFake: FileCheck,
  aiPlacement: Sparkles,
} as const;

const goalAccent = {
  network: "bg-[#EEF3FF] text-[#274DEA]",
  zeroFake: "bg-emerald-50 text-emerald-700",
  aiPlacement: "bg-indigo-50 text-indigo-700",
} as const;

export function VisionSection() {
  const { t } = useLanguage();

  return (
    <section
      id="vision"
      className="scroll-mt-20 border-y border-slate-200/80 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#274DEA]">
              {t.vision.eyebrow}
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.vision.title}
            </h2>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          <RevealOnScroll direction="left" className="space-y-5">
            <h3 className="text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-[1.75rem]">
              {t.vision.headline}
            </h3>
            <p className="text-base leading-relaxed text-slate-600">
              {t.vision.paragraphOne}
            </p>
            <p className="text-base leading-relaxed text-slate-600">
              {t.vision.paragraphTwo}
            </p>
          </RevealOnScroll>

          <RevealOnScroll direction="right" delay={100}>
            <div className="space-y-4 rounded-2xl border border-[#274DEA]/15 bg-gradient-to-br from-[#F4F7FF] to-[#EEF3FF]/70 p-6 shadow-sm sm:p-8">
              {t.vision.pillars.map((pillar) => {
                const Icon = pillarIcons[pillar.id];
                return (
                  <div
                    key={pillar.id}
                    className="flex items-start gap-4 rounded-xl border border-white/80 bg-white/90 p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${pillarAccent[pillar.id]}`}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {pillar.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealOnScroll>
        </div>

        <div className="mt-20 border-t border-slate-100 pt-16">
          <RevealOnScroll>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#274DEA]">
                {t.vision.goalsEyebrow}
              </span>
              <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {t.vision.goalsTitle}
              </h3>
            </div>
          </RevealOnScroll>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.vision.goals.map((goal, index) => {
              const Icon = goalIcons[goal.id];
              return (
                <RevealOnScroll
                  key={goal.id}
                  delay={index * 100}
                  className="h-full"
                >
                  <div className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#274DEA]/35 hover:shadow-lg hover:shadow-[#274DEA]/8">
                    <div
                      className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${goalAccent[goal.id]}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900">
                      {goal.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {goal.description}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
