export const site = {
  name: "MetroReach Group",
  legalName: "MetroReach Group LLC",
  url: "https://metroreachgroup.com",
  email: "hello@metroreachgroup.com",
  supportEmail: "support@metroreachgroup.com",
  billingEmail: "billing@metroreachgroup.com",
  locality: "Port Orange, Florida",
  areaLine: "Nationwide for local service and B2B businesses",
  description:
    "Nationwide search and paid media for local service and B2B businesses. Written audits in 24 hours. You own the ad accounts.",
} as const;

export const navItems = [
  { href: "/#industries", label: "Industries" },
  { href: "/#system", label: "System" },
  { href: "/#planner", label: "Planner" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/blog", label: "Guides" },
  { href: "/#audit", label: "Audit" },
] as const;

export const industries = [
  {
    id: "local-home",
    name: "Local & Home Services",
    summary:
      "Service businesses that win work when a nearby customer asks for a quote, a visit, or a scheduled job.",
    examples: [
      "Home repair, cleaning, and installation",
      "Landscaping, pest, and property care",
      "Appointment-based local services",
    ],
    planning:
      "Local service demand depends on the cities you actually cover and the jobs the team can take this month. Name both before spend starts, and keep the landing page matched to that work.",
  },
  {
    id: "b2b-commercial",
    name: "B2B & Commercial Services",
    summary:
      "Companies that sell to other businesses and need inquiries from buyers who can approve a scope.",
    examples: [
      "Commercial maintenance and facilities",
      "Industrial supply and field service",
      "Agency, logistics, and operations support",
    ],
    planning:
      "B2B inquiries often involve more than one decision maker. Say who should receive the inquiry, which services you want more of, and the geography or account size the team can serve.",
  },
  {
    id: "professional",
    name: "Professional Services",
    summary:
      "Legal, medical, financial, and advisory practices where the first inquiry has to reach the right office.",
    examples: [
      "Legal and accounting practices",
      "Medical, dental, and specialty clinics",
      "Financial and advisory firms",
    ],
    planning:
      "Professional-service inquiries need a clear practice area and a market you are licensed or staffed to serve. Keep regulated claims out of the ads, and route each inquiry to the office that can answer it.",
  },
  {
    id: "auto-marine",
    name: "Automotive & Marine Services",
    summary:
      "Shops and mobile operators whose customers search when a vehicle, boat, or fleet needs work.",
    examples: [
      "Repair, detailing, and specialty shops",
      "Marine service and mobile boat care",
      "Fleet and commercial vehicle work",
    ],
    planning:
      "Automotive and marine work is tied to bays, slips, and travel time. List the services you want more of, the area the shop or crew can cover, and whether the customer comes to you or you go to them.",
  },
  {
    id: "multi-location",
    name: "Multi-Location / Regional Brand",
    summary:
      "Brands with more than one location that need inquiries routed to the office that can actually take the work.",
    examples: [
      "Regional service brands",
      "Franchise or multi-office operators",
      "Location-specific campaign routing",
    ],
    planning:
      "A regional brand needs one rule for which location receives each inquiry. Write the service area for every location, and keep ad accounts and reporting organized so spend is not mixed across markets.",
  },
  {
    id: "other",
    name: "Other Industry",
    summary:
      "Any other local or B2B business that wants qualified inbound inquiries sent only to that company.",
    examples: [
      "A business type not listed above",
      "A niche local or commercial offer",
      "A market you will describe in the audit request",
    ],
    planning:
      "If the business does not fit a listed category, describe the offer, the buyer, and the market in the audit request. The campaign should match work the company can actually take.",
  },
] as const;

export type IndustryId = (typeof industries)[number]["id"];

export function getIndustry(id: string) {
  return industries.find((industry) => industry.id === id);
}

export function isIndustryId(id: string): id is IndustryId {
  return industries.some((industry) => industry.id === id);
}

export const BUDGET_MIN = 500;
export const BUDGET_MAX = 20000;
export const BUDGET_STEP = 100;
export const BUDGET_DEFAULT = 2500;

export function formatUsd(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function clampBudget(amount: number) {
  if (!Number.isFinite(amount)) return BUDGET_DEFAULT;
  return Math.min(BUDGET_MAX, Math.max(BUDGET_MIN, 100 * Math.round(amount / 100)));
}

export function parseBudget(value: string | null) {
  if (!value) return null;
  const amount = Number(String(value).replace(/[$,\s]/g, ""));
  if (!Number.isFinite(amount) || amount < BUDGET_MIN || amount > BUDGET_MAX) {
    return null;
  }
  return clampBudget(amount);
}

export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
export const WEB3FORMS_ACCESS_KEY = "7677e8c7-a723-40c4-8e9a-01e76a34af5d";
export const FORM_TIMEOUT_MS = 15000;
