"use client";

import React from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { APP_ROUTES, SECTION_ANCHORS } from "@/config/env";
import { useLanguage } from "@/i18n";
import { UnextLogo } from "./UnextLogo";

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/90 bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <a
              href={SECTION_ANCHORS.top}
              aria-label={t.brand.backToTopAria}
              className="inline-flex rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#274DEA]"
            >
              <UnextLogo
                name={t.brand.name}
                subtitle={t.brand.subtitle}
                size="sm"
              />
            </a>
            <p className="text-xs leading-relaxed text-slate-500">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              {t.footer.platformTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-600">
              <li>
                <a
                  href={SECTION_ANCHORS.vision}
                  className="transition-colors hover:text-[#274DEA]"
                >
                  {t.footer.platformLinks.vision}
                </a>
              </li>
              <li>
                <a
                  href={SECTION_ANCHORS.benefits}
                  className="transition-colors hover:text-[#274DEA]"
                >
                  {t.footer.platformLinks.benefits}
                </a>
              </li>
              <li>
                <a
                  href={SECTION_ANCHORS.roles}
                  className="transition-colors hover:text-[#274DEA]"
                >
                  {t.footer.platformLinks.roles}
                </a>
              </li>
              <li>
                <a
                  href={SECTION_ANCHORS.testimonials}
                  className="transition-colors hover:text-[#274DEA]"
                >
                  {t.footer.platformLinks.testimonials}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              {t.footer.portalsTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-600">
              <li>
                <a
                  href={APP_ROUTES.login}
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#274DEA]"
                >
                  <span>{t.footer.portalLinks.students}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={APP_ROUTES.login}
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#274DEA]"
                >
                  <span>{t.footer.portalLinks.companies}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={APP_ROUTES.login}
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#274DEA]"
                >
                  <span>{t.footer.portalLinks.institutions}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={APP_ROUTES.register}
                  className="inline-flex items-center gap-1 font-semibold text-[#274DEA] transition-colors hover:text-[#1E3BB8]"
                >
                  <span>{t.footer.portalLinks.register}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              {t.footer.securityTitle}
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              {t.footer.securityDescription}
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[#274DEA]/15 bg-[#EEF3FF] px-3 py-1.5 text-[11px] font-semibold text-[#274DEA]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.footer.securityBadge}</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p suppressHydrationWarning>
            © {currentYear} {t.footer.copyright}
          </p>
          <div className="flex items-center gap-5">
            <a
              href={SECTION_ANCHORS.top}
              className="transition-colors hover:text-[#274DEA]"
            >
              {t.footer.backToTop}
            </a>
            <a
              href={APP_ROUTES.login}
              className="inline-flex items-center gap-1 font-medium text-slate-700 transition-colors hover:text-[#274DEA]"
            >
              <span>{t.footer.accessApp}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
