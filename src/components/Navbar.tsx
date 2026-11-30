"use client";

import React, { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { APP_ROUTES, SECTION_ANCHORS } from "@/config/env";
import { useLanguage } from "@/i18n";
import { ActionButton } from "./ActionButton";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { UnextLogo } from "./UnextLogo";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { href: SECTION_ANCHORS.vision, label: t.nav.vision },
    { href: SECTION_ANCHORS.benefits, label: t.nav.benefits },
    { href: SECTION_ANCHORS.roles, label: t.nav.roles },
    { href: SECTION_ANCHORS.testimonials, label: t.nav.testimonials },
  ];

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href={SECTION_ANCHORS.top}
          aria-label={t.brand.backToTopAria}
          className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#274DEA]"
        >
          <UnextLogo name={t.brand.name} subtitle={t.brand.subtitle} />
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#274DEA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#274DEA]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <ActionButton
            href={APP_ROUTES.login}
            variant="outline"
            size="sm"
            className="px-4 py-2.5 text-sm"
          >
            {t.nav.login}
          </ActionButton>
          <ActionButton
            href={APP_ROUTES.register}
            variant="primary"
            size="sm"
            className="px-5 py-2.5 text-sm"
          >
            <span>{t.nav.register}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionButton>
        </div>

        <div className="flex items-center gap-2.5 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#274DEA]"
            aria-label={
              mobileMenuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria
            }
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-200/80 bg-white px-4 pt-3 pb-6 shadow-lg md:hidden">
          <nav className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-[#EEF3FF] hover:text-[#274DEA]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4 sm:grid-cols-2">
            <ActionButton
              href={APP_ROUTES.login}
              onClick={closeMobileMenu}
              variant="outline"
              size="md"
              className="w-full"
            >
              {t.nav.login}
            </ActionButton>
            <ActionButton
              href={APP_ROUTES.register}
              onClick={closeMobileMenu}
              variant="primary"
              size="md"
              className="w-full"
            >
              <span>{t.nav.register}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionButton>
          </div>
        </div>
      )}
    </header>
  );
}
