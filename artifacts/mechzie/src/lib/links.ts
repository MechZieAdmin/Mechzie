/**
 * Canonical outbound/anchor links for the MechZie landing page.
 * Single source of truth — every CTA imports from here.
 *
 * `playStore` is the destination for all "get the app" CTAs — update it here
 * once and every CTA will follow.
 */
export const LINKS = {
  /** Google Play listing for the MechZie customer Android app. */
  playStore: "https://play.google.com/store/apps/details?id=in.mechzie.customer",
  /** Google Play listing for the MechZie Pro mechanic Android app. */
  mechanicPlayStore: "https://play.google.com/store/apps/details?id=in.mechzie.mechanic",
  /** In-page anchors (must match section ids on the landing page). */
  anchors: {
    services: "#services",
    howItWorks: "#how-it-works",
    whyUs: "#why-us",
    app: "#app",
    partner: "#partner",
    team: "#team",
  },
  /** wouter routes (already registered in App.tsx). */
  routes: {
    privacy: "/privacy-policy",
    terms: "/terms-and-conditions",
  },
  /** Social profiles. TODO: confirm real handles with the team. */
  social: {
    twitter: "https://twitter.com/mechzie",
    instagram: "https://instagram.com/mechzie",
    linkedin: "https://linkedin.com/company/mechzie",
    facebook: "https://facebook.com/mechzie",
  },
} as const;

export function isLandingRoute(pathname: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const normalizedPath = pathname.replace(/\/$/, "") || "/";
  return normalizedPath === (base || "/");
}

/**
 * Smooth-scroll to an in-page anchor by id. These sections only exist on the
 * home page, so when the user is on another route (privacy/terms) we navigate
 * home first, then scroll once the section is present.
 */
export function scrollToAnchor(anchor: string) {
  const id = anchor.replace(/^#/, "");
  const el = document.getElementById(id);
  if (el) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    return;
  }
  // A missing local target (including an unknown hash) is a no-op. Only
  // privacy/terms/other routes need the home-navigation fallback.
  if (isLandingRoute(window.location.pathname)) return;

  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  window.location.assign(`${base}/${anchor}`);
}
