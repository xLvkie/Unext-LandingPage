export type Language = "es" | "en";

export type RoleAccent = "blue" | "sky" | "emerald";

export interface RoleStep {
  number: string;
  title: string;
  description: string;
}

export interface RoleProfile {
  id: "applicants" | "companies" | "institutions";
  accent: RoleAccent;
  badge: string;
  title: string;
  audience: string;
  summary: string;
  steps: readonly [RoleStep, RoleStep, RoleStep];
  ctaLabel: string;
  ctaHref: "register" | "login";
}

export interface FeatureItem {
  id: "verified" | "sharedBoard" | "aiMatching" | "singleApply";
  title: string;
  description: string;
}

export interface VisionPillar {
  id: "institutional" | "centralized" | "transparent";
  title: string;
  description: string;
}

export interface StrategicGoal {
  id: "network" | "zeroFake" | "aiPlacement";
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: "student" | "recruiter" | "institution";
  quote: string;
  author: string;
  role: string;
  organization: string;
  badge: string;
}

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    subtitle: string;
    backToTopAria: string;
  };
  languageSwitcher: {
    groupAria: string;
    switchToEs: string;
    switchToEn: string;
    tooltipEs: string;
    tooltipEn: string;
  };
  nav: {
    vision: string;
    benefits: string;
    roles: string;
    testimonials: string;
    login: string;
    register: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    aiCardTitle: string;
    aiCardSubtitle: string;
    aiCardStatus: string;
    metrics: readonly [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
    ];
  };
  vision: {
    eyebrow: string;
    title: string;
    headline: string;
    paragraphOne: string;
    paragraphTwo: string;
    pillars: readonly [VisionPillar, VisionPillar, VisionPillar];
    goalsEyebrow: string;
    goalsTitle: string;
    goals: readonly [StrategicGoal, StrategicGoal, StrategicGoal];
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: readonly [FeatureItem, FeatureItem, FeatureItem, FeatureItem];
  };
  roles: {
    eyebrow: string;
    title: string;
    subtitle: string;
    profiles: readonly [RoleProfile, RoleProfile, RoleProfile];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: readonly [TestimonialItem, TestimonialItem, TestimonialItem];
  };
  cta: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    ssoNote: string;
  };
  footer: {
    description: string;
    platformTitle: string;
    platformLinks: {
      vision: string;
      benefits: string;
      roles: string;
      testimonials: string;
    };
    portalsTitle: string;
    portalLinks: {
      students: string;
      companies: string;
      institutions: string;
      register: string;
    };
    securityTitle: string;
    securityDescription: string;
    securityBadge: string;
    copyright: string;
    backToTop: string;
    accessApp: string;
  };
}
