const DEFAULT_APP_URL = "https://unext-app.netlify.app";

/**
 * Normalizes an application base URL by stripping trailing slashes and
 * rejecting empty or invalid values in favor of the production fallback.
 */
function normalizeAppUrl(rawUrl: string | undefined): string {
  const trimmed = rawUrl?.trim();
  if (!trimmed) {
    return DEFAULT_APP_URL;
  }

  try {
    const parsed = new URL(trimmed);
    return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, "");
  } catch {
    return DEFAULT_APP_URL;
  }
}

export const APP_URL = normalizeAppUrl(process.env.NEXT_PUBLIC_APP_URL);

export const APP_ROUTES = {
  home: APP_URL,
  login: `${APP_URL}/login`,
  register: `${APP_URL}/register`,
} as const;

export const SECTION_ANCHORS = {
  top: "#inicio",
  vision: "#vision",
  benefits: "#beneficios",
  roles: "#roles",
  testimonials: "#testimonios",
  cta: "#unirse",
} as const;
