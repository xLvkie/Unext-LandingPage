"use client";

import React from "react";
import { ArrowRight, Award, Building2, GraduationCap } from "lucide-react";
import { APP_ROUTES } from "@/config/env";
import type { RoleAccent, RoleProfile } from "@/i18n";
import { cn } from "@/lib/utils";
import { ActionButton } from "./ActionButton";

const roleIcons = {
  applicants: GraduationCap,
  companies: Building2,
  institutions: Award,
} as const;

const accentConfig: Record<
  RoleAccent,
  {
    iconBg: string;
    badge: string;
    stepNum: string;
    cardHover: string;
    stepBg: string;
  }
> = {
  blue: {
    iconBg: "bg-[#274DEA] text-white shadow-md shadow-[#274DEA]/25",
    badge: "bg-[#EEF3FF] text-[#274DEA] border-[#274DEA]/20",
    stepNum: "text-[#274DEA]",
    cardHover: "hover:border-[#274DEA]/40 hover:shadow-[#274DEA]/10",
    stepBg: "bg-[#F8FAFF] border-slate-200/80",
  },
  sky: {
    iconBg: "bg-[#0284C7] text-white shadow-md shadow-[#0284C7]/25",
    badge: "bg-sky-50 text-sky-700 border-sky-200/80",
    stepNum: "text-[#0284C7]",
    cardHover: "hover:border-sky-300 hover:shadow-sky-500/10",
    stepBg: "bg-sky-50/40 border-sky-100",
  },
  emerald: {
    iconBg: "bg-[#059669] text-white shadow-md shadow-[#059669]/25",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    stepNum: "text-[#059669]",
    cardHover: "hover:border-emerald-300 hover:shadow-emerald-500/10",
    stepBg: "bg-emerald-50/40 border-emerald-100",
  },
};

interface RoleCardProps {
  profile: RoleProfile;
}

export function RoleCard({ profile }: RoleCardProps) {
  const Icon = roleIcons[profile.id];
  const styles = accentConfig[profile.accent];
  const ctaUrl =
    profile.ctaHref === "login" ? APP_ROUTES.login : APP_ROUTES.register;

  return (
    <article
      className={cn(
        "group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
        styles.cardHover
      )}
    >
      <div>
        <div className="mb-5 flex items-start justify-between gap-3">
          <div
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105",
              styles.iconBg
            )}
          >
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide",
              styles.badge
            )}
          >
            {profile.badge}
          </span>
        </div>

        <h3 className="text-xl font-bold tracking-tight text-slate-900">
          {profile.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-slate-500">
          {profile.audience}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {profile.summary}
        </p>

        <ol className="mt-6 space-y-3">
          {profile.steps.map((step) => (
            <li
              key={step.number}
              className={cn(
                "rounded-xl border p-4 transition-colors duration-200",
                styles.stepBg
              )}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={cn(
                    "font-mono text-xs font-extrabold tracking-wider",
                    styles.stepNum
                  )}
                >
                  {step.number}
                </span>
                <h4 className="text-sm font-bold text-slate-900">
                  {step.title}
                </h4>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-6 pt-2">
        <ActionButton
          href={ctaUrl}
          variant="outline"
          size="md"
          className="w-full justify-between px-4 py-3 text-sm font-semibold group-hover:border-[#274DEA]/35 group-hover:text-[#274DEA]"
        >
          <span>{profile.ctaLabel}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </ActionButton>
      </div>
    </article>
  );
}
