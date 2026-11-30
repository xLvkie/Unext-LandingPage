"use client";

import React from "react";
import { Quote } from "lucide-react";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { useLanguage } from "@/i18n";

const testimonialBadgeStyles = {
  student: "bg-[#EEF3FF] text-[#274DEA] border-[#274DEA]/20",
  recruiter: "bg-sky-50 text-sky-700 border-sky-200/80",
  institution: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
} as const;

export function TestimonialsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="testimonios"
      className="scroll-mt-20 bg-[#F8FAFF] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#274DEA]">
              {t.testimonials.eyebrow}
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.testimonials.title}
            </h2>
            <p className="mt-3 text-base text-slate-600">
              {t.testimonials.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {t.testimonials.items.map((item, index) => (
            <RevealOnScroll
              key={item.id}
              delay={index * 100}
              className="h-full"
            >
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#274DEA]/30 hover:shadow-lg">
                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EEF3FF] text-[#274DEA]">
                      <Quote className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-0.5 text-[11px] font-semibold ${testimonialBadgeStyles[item.id]}`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <blockquote className="text-sm leading-relaxed text-slate-700">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-sm font-bold text-slate-900">
                    {item.author}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-600">
                    {item.role}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#274DEA]">
                    {item.organization}
                  </p>
                </figcaption>
              </figure>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
