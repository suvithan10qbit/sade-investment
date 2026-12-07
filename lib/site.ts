/**
 * Public site URL, used for canonical links, the sitemap and social previews.
 * Set NEXT_PUBLIC_SITE_URL to the production domain once it is live; on Netlify
 * the build-time URL variable is used as a fallback.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  "http://localhost:3000"
).replace(/\/$/, "");

export const COMPANY = {
  legalName: "SADE INVESTMENTS HOLDING LIMITED",
  brand: "SADE INVESTMENT",
  registrationNumber: "34392",
  registrationAuthority: "ADGM Registration Authority",
  address: {
    streetAddress: "2409C, 24, Tamouh Tower, Al Reem Island",
    addressLocality: "Abu Dhabi",
    addressCountry: "AE",
  },
  tagline: "Building lasting value.",
  description:
    "SADE INVESTMENTS HOLDING LIMITED is an investment holding company registered in the Abu Dhabi Global Market (ADGM), focused on disciplined research, trusted partnerships and long-term value.",
} as const;

export const PUBLIC_ROUTES = [
  { path: "/", priority: 1.0 },
  { path: "/about", priority: 0.9 },
  { path: "/investment-focus", priority: 0.9 },
  { path: "/experience", priority: 0.7 },
  { path: "/governance", priority: 0.7 },
  { path: "/insights", priority: 0.6 },
  { path: "/offices", priority: 0.6 },
  { path: "/contact", priority: 0.8 },
  { path: "/legal/important-information", priority: 0.4 },
  { path: "/legal/terms", priority: 0.3 },
  { path: "/legal/privacy", priority: 0.3 },
  { path: "/legal/cookies", priority: 0.3 },
] as const;
