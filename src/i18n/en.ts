import type { Translations } from "./types";

export const en: Translations = {
  meta: {
    title: "UNEXT — Connect your talent with the best opportunities",
    description:
      "Certified inter-university employability network. We connect university talent with real internships and jobs backed by their institution.",
  },
  brand: {
    name: "UNEXT",
    subtitle: "By Nextworks",
    backToTopAria: "UNEXT, scroll back to top",
  },
  languageSwitcher: {
    groupAria: "Language selector",
    switchToEs: "Switch language to Spanish",
    switchToEn: "Switch language to English",
    tooltipEs: "Cambiar idioma a Español",
    tooltipEn: "View content in English",
  },
  nav: {
    vision: "Vision",
    benefits: "Benefits",
    roles: "How It Works",
    testimonials: "Testimonials",
    login: "Sign in",
    register: "Get started",
    openMenuAria: "Open navigation menu",
    closeMenuAria: "Close navigation menu",
  },
  hero: {
    badge: "Certified Inter-University Employability Network",
    titleStart: "We connect university talent with ",
    titleHighlight: "real, validated opportunities",
    subtitle:
      "The shared platform where universities accredit your actual academic achievements so you can apply to jobs and internships with zero intermediaries and zero inflated claims.",
    primaryCta: "Get started",
    secondaryCta: "See how it works",
    aiCardTitle: "Semantic AI Matching Engine",
    aiCardSubtitle:
      "Measures real compatibility between open roles and accredited coursework",
    aiCardStatus: "100% Verified",
    metrics: [
      { value: "SSO", label: "Certified institutional access" },
      { value: "3 Roles", label: "Applicants, companies & campuses" },
      { value: "0 Spam", label: "Single, traceable application flow" },
    ],
  },
  vision: {
    eyebrow: "Our Purpose",
    title: "Product Vision",
    headline:
      "The first inter-university ecosystem that guarantees the authenticity of young talent.",
    paragraphOne:
      "Unlike open job boards where anyone can claim unverified skills, UNEXT integrates higher education institutions as official guarantors of every student profile.",
    paragraphTwo:
      "We strive to help every student land internships and roles that match their true capabilities, giving recruiters transparent technical certainty from day one.",
    pillars: [
      {
        id: "institutional",
        title: "Institutional Backing",
        description:
          "Academic faculties endorse grades, active terms, completed courses, and academic honors.",
      },
      {
        id: "centralized",
        title: "Centralized Talent Board",
        description:
          "Multiple universities connected in one shared network open to leading employers.",
      },
      {
        id: "transparent",
        title: "Transparent Applications",
        description:
          "Single-application controls prevent duplicate submissions and ghost candidate flooding.",
      },
    ],
    goalsEyebrow: "Strategic Goals",
    goalsTitle: "Our Goals for University Talent",
    goals: [
      {
        id: "network",
        title: "Unified Inter-University Network",
        description:
          "Bring faculties and institutes together on shared infrastructure, replacing isolated and fragmented campus job boards.",
      },
      {
        id: "zeroFake",
        title: "Zero Unverified Skills",
        description:
          "Eliminate self-declared fluff: every core technical skill is backed by an approved academic curriculum.",
      },
      {
        id: "aiPlacement",
        title: "Agile AI Placement",
        description:
          "Match students to roles aligned with their academic term and major through semantic analysis and direct chat.",
      },
    ],
  },
  features: {
    eyebrow: "Competitive Advantages",
    title: "Why choose UNEXT?",
    subtitle:
      "Built to establish verifiable trust at every step between academia and industry.",
    items: [
      {
        id: "verified",
        title: "Trustworthy Profiles",
        description:
          "Say goodbye to exaggerated resumes thanks to official university verification badges.",
      },
      {
        id: "sharedBoard",
        title: "Shared Opportunity Hub",
        description:
          "Discover openings and verified candidates across partner universities in one central portal.",
      },
      {
        id: "aiMatching",
        title: "AI Semantic Matching",
        description:
          "Automatic compatibility scoring between role requirements and accredited academic progress.",
      },
      {
        id: "singleApply",
        title: "Single-Track Applying",
        description:
          "Clear, spam-free hiring workflows for both applicants and talent acquisition teams.",
      },
    ],
  },
  roles: {
    eyebrow: "Step by Step",
    title: "How does UNEXT work?",
    subtitle:
      "Purpose-built workflows for the three key pillars of university employability.",
    profiles: [
      {
        id: "applicants",
        accent: "blue",
        badge: "Verified Talent",
        title: "For Applicants",
        audience: "University students and recent graduates",
        summary:
          "Turn your accredited academic record into your strongest career credential.",
        steps: [
          {
            number: "01",
            title: "Sign In With Campus SSO",
            description:
              "Authenticate with your official university email (@university.edu) via SSO to sync your academic standing immediately.",
          },
          {
            number: "02",
            title: "Build Your Accredited CV",
            description:
              "Your completed courses, current term, and top-tier academic honors are directly endorsed by your institution.",
          },
          {
            number: "03",
            title: "Apply in 1 Click",
            description:
              "Filter by term and work mode, view your AI fit score, and message recruiters directly through integrated chat.",
          },
        ],
        ctaLabel: "Create applicant account",
        ctaHref: "register",
      },
      {
        id: "companies",
        accent: "sky",
        badge: "Trusted Hiring",
        title: "For Companies",
        audience: "Recruiters and organizations hiring junior talent",
        summary:
          "Discover candidates with proven technical foundations faster and without screening noise.",
        steps: [
          {
            number: "01",
            title: "Register Your Company",
            description:
              "Verify your corporate account to recruit across all partner universities simultaneously from one dashboard.",
          },
          {
            number: "02",
            title: "Post Parametric Roles",
            description:
              "Set exact criteria such as minimum academic term, target majors, and internship type to auto-filter qualified applicants.",
          },
          {
            number: "03",
            title: "Evaluate With Certainty",
            description:
              "Review candidates carrying university verification seals, inspect AI compatibility scores, and schedule interviews inline.",
          },
        ],
        ctaLabel: "Register your company",
        ctaHref: "register",
      },
      {
        id: "institutions",
        accent: "emerald",
        badge: "Academic Governance",
        title: "For Institutions",
        audience: "Career services offices and academic directors",
        summary:
          "Accredit student skills, formalize employer agreements, and track placement outcomes live.",
        steps: [
          {
            number: "01",
            title: "Oversight Console",
            description:
              "Centralize external employer demand and student internship requirements within a single administrative workspace.",
          },
          {
            number: "02",
            title: "Validate Coursework",
            description:
              "Endorse approved subjects, academic honors, and required internship hours on each student's official profile in one click.",
          },
          {
            number: "03",
            title: "Monitor Agreements",
            description:
              "Formalize framework agreements with employers and track real-time graduate placement and employability metrics.",
          },
        ],
        ctaLabel: "Open institutional console",
        ctaHref: "login",
      },
    ],
  },
  testimonials: {
    eyebrow: "Ecosystem Impact",
    title: "Voices across the network",
    subtitle:
      "Workflows shaped around the real needs of students, recruiting teams, and university career offices.",
    items: [
      {
        id: "student",
        quote:
          "Applying with my engineering coursework and top-third ranking already verified by my faculty gave me immediate visibility with companies that never used to reply.",
        author: "Camila Mendoza",
        role: "8th-Term Student · Systems Engineering",
        organization: "Verified UNEXT Applicant",
        badge: "Applicant",
      },
      {
        id: "recruiter",
        quote:
          "We stopped sifting through dozens of padded resumes. Parametric job filters and academic verification cut our internship hiring turnaround in half.",
        author: "Rodrigo Paredes",
        role: "Talent Acquisition Lead",
        organization: "Partner Employer · Tech Sector",
        badge: "Company",
      },
      {
        id: "institution",
        quote:
          "For the first time we have real traceability into which competencies employers seek and how our students get placed, with zero scattered spreadsheets.",
        author: "Dr. Valeria Navarro",
        role: "Director of Employability & Partnerships",
        organization: "Higher Education Institution",
        badge: "Institution",
      },
    ],
  },
  cta: {
    badge: "Be part of the shift",
    title: "Ready to transform university employability?",
    subtitle:
      "Whether you are seeking an internship, hiring verified junior talent, or championing your students' career outcomes, UNEXT is built for you.",
    primaryCta: "Join UNEXT now",
    secondaryCta: "Already have an account · Sign in",
    ssoNote: "Secure access via institutional and corporate SSO authentication",
  },
  footer: {
    description:
      "Inter-university employability and talent matching platform with source-verified academic credentials.",
    platformTitle: "Platform",
    platformLinks: {
      vision: "Vision & Goals",
      benefits: "Benefits",
      roles: "How It Works",
      testimonials: "Testimonials",
    },
    portalsTitle: "Direct Access",
    portalLinks: {
      students: "Student Portal",
      companies: "Company Portal",
      institutions: "University Console",
      register: "Create Account",
    },
    securityTitle: "Trust & Governance",
    securityDescription:
      "Built under academic standards for data integrity, traceability, and privacy.",
    securityBadge: "Nextworks Ecosystem",
    copyright: "UNEXT · Nextworks. All rights reserved.",
    backToTop: "Back to top",
    accessApp: "Go to UNEXT App",
  },
};
