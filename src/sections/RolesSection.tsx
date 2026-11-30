"use client";

import React from "react";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { RoleCard } from "@/components/RoleCard";
import { useLanguage } from "@/i18n";

export function RolesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="roles"
      className="scroll-mt-20 border-y border-slate-200/80 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#274DEA]">
              {t.roles.eyebrow}
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.roles.title}
            </h2>
            <p className="mt-3 text-base text-slate-600">{t.roles.subtitle}</p>
          </div>
        </RevealOnScroll>

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {t.roles.profiles.map((profile, index) => (
            <RevealOnScroll
              key={profile.id}
              delay={index * 110}
              className="h-full"
            >
              <RoleCard profile={profile} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
