export type PricingOffer = {
  name: string;
  price: string;
  cadence?: string;
  summary: string;
  details: string[];
  checkoutLabel: string;
  href: string;
};

export const oneTimeServices: PricingOffer[] = [
  {
    name: "Customer Review Booster Kit",
    price: "$250",
    summary: "A written kit your team can use after a completed job or visit.",
    details: [
      "Review request templates for text and email",
      "Direct Google review link setup",
      "Follow-up sequence after a completed job or visit",
      "One-page instructions for your team",
    ],
    checkoutLabel: "Checkout $250",
    href: "https://buy.stripe.com/aFa14pfbD4Ic3In9Ai4ow03",
  },
  {
    name: "Local Directory & Citation Cleanup",
    price: "$300",
    summary: "A listing review for name, address, and phone mismatches.",
    details: [
      "Audit of major listings for name, address, and phone mismatches",
      "Corrections where listing access is available",
      "Duplicate listing flags",
      "Summary of listings that still need owner login",
    ],
    checkoutLabel: "Checkout $300",
    href: "https://buy.stripe.com/dRmaEZe7za2wceTh2K4ow04",
  },
  {
    name: "Google Business Profile Tune-Up",
    price: "$350",
    summary: "A cleanup of the profile customers see in local search.",
    details: [
      "Category, service area, hours, and description cleanup",
      "Photo, service, and Q&A checklist",
      "Review response templates",
      "Written punch list of remaining owner actions",
    ],
    checkoutLabel: "Checkout $350",
    href: "https://buy.stripe.com/8x26oJe7zcaE5QvdQy4ow02",
  },
  {
    name: "Social Media Profile Setup & Cleanup",
    price: "$350",
    summary: "Facebook and Instagram profiles brought in line with the business.",
    details: [
      "Facebook and Instagram profile completeness",
      "Consistent name, bio, contact, and service area",
      "Cover and profile image guidance",
      "Link to your website or lead form",
    ],
    checkoutLabel: "Checkout $350",
    href: "https://buy.stripe.com/bJeeVf4wZ7Uo6Uz6o64ow05",
  },
  {
    name: "Local Business Website + Lead Form Build",
    price: "$750",
    summary: "A mobile-ready site with a quote or inquiry form.",
    details: [
      "Mobile-ready local business website",
      "Quote or inquiry lead form",
      "Service, location, and offering pages",
      "Domain connection support; you keep the domain",
    ],
    checkoutLabel: "Checkout $750",
    href: "https://buy.stripe.com/4gMbJ3aVna2wen1h2K4ow01",
  },
];

export const monthlyPackages: PricingOffer[] = [
  {
    name: "Website Care & Updates",
    price: "$150",
    cadence: "/mo",
    summary: "Ongoing site edits and a monthly check for broken pages.",
    details: [
      "Content, photo, hours, and contact updates",
      "Small layout and lead-form fixes",
      "Monthly site check for broken pages",
    ],
    checkoutLabel: "Checkout $150/mo",
    href: "https://buy.stripe.com/fZuaEZ3sV0rWdiXh2K4ow06",
  },
  {
    name: "Local SEO Starter",
    price: "$500",
    cadence: "/mo",
    summary: "Profile, citation, and on-page upkeep with written notes.",
    details: [
      "Google Business Profile upkeep",
      "Local citation consistency checks",
      "On-page service and location updates",
      "Monthly written progress notes",
    ],
    checkoutLabel: "Checkout $500/mo",
    href: "https://buy.stripe.com/6oU9AV1kNdeI3IncMu4ow07",
  },
  {
    name: "Social Media Posting",
    price: "$500",
    cadence: "/mo",
    summary: "Regular posts written for local customers.",
    details: [
      "Regular posts on your connected channels",
      "Service, offer, and seasonal content",
      "Captions written for local customers",
      "Monthly posting recap",
    ],
    checkoutLabel: "Checkout $500/mo",
    href: "https://buy.stripe.com/5kQ3cx6F74Icfr5bIq4ow08",
  },
  {
    name: "Facebook & Instagram Local Ads",
    price: "$750",
    cadence: "/mo",
    summary: "Local ad management. You own the account; ad spend is separate.",
    details: [
      "Local audience targeting in your service area",
      "Ad creative and copy",
      "Lead form or website traffic campaigns",
      "You own the ad account; ad spend is separate",
    ],
    checkoutLabel: "Checkout $750/mo",
    href: "https://buy.stripe.com/9B65kFbZra2wfr5fYG4ow09",
  },
  {
    name: "Monthly Lead Generation Retainer",
    price: "$1,500",
    cadence: "/mo",
    summary: "Search and paid media with exclusive inquiry routing.",
    details: [
      "Search and paid media campaign management",
      "Local landing page and lead routing",
      "Inquiries from campaigns we run go to your company",
      "Monthly written reporting; ad spend is separate",
    ],
    checkoutLabel: "Checkout $1,500/mo",
    href: "https://buy.stripe.com/7sY3cxd3v0rW5Qv13M4ow00",
  },
  {
    name: "All-In Growth Partner",
    price: "$2,250",
    cadence: "/mo",
    summary: "Website care, local SEO, social posting, and local ads together.",
    details: [
      "Website care, local SEO, social posting, and local ads",
      "One team for ongoing growth work",
      "Monthly written recap",
      "You keep ownership of accounts and domain",
    ],
    checkoutLabel: "Checkout $2,250/mo",
    href: "https://buy.stripe.com/aFa14p7Jb1w0en15k24ow0a",
  },
];
