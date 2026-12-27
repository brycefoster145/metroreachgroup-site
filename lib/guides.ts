export type Guide = {
  slug: string;
  title: string;
  description: string;
  tag: string;
  date: string;
  dateLabel: string;
  readMinutes: number;
  body: GuideBlock[];
};

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "note"; text: string };

export const guides: Guide[] = [
  {
    slug: "businesses-should-own-their-ad-accounts",
    title: "Why Businesses Should Always Own Their Own Ad Accounts",
    description:
      "If the Google or Meta account sits in an agency login, the campaign history, the pixel, and the billing relationship can leave with the agency. Ownership keeps those assets with the company that paid for them.",
    tag: "Ad accounts",
    date: "2026-12-27",
    dateLabel: "December 27, 2026",
    readMinutes: 2,
    body: [
      {
        type: "p",
        text: "A local service company or a B2B firm pays for ads so the right buyer can find that company. The ad account is the place those campaigns live: billing, conversion history, audiences, and the record of what ran. If the account is created under an agency login, the business is renting access to work it funded.",
      },
      {
        type: "p",
        text: "Ownership is a practical control, not a slogan. When the account is in the company’s name, the business can add or remove users, see invoices, and keep the history if the working relationship ends.",
      },
      { type: "h2", text: "What sits inside the account" },
      {
        type: "ul",
        items: [
          "Billing. Google and Meta charge the payment method on the account. The business should be able to see those charges without asking for a screenshot.",
          "Campaign history. Past ads, search terms, and spend records help the next month of work. That history is harder to use if it lives in someone else’s login.",
          "Tracking. Conversion actions, pixels, and form events belong with the business that receives the inquiries.",
          "Access. Employees, bookkeepers, and a future agency all need a clean way in. That is simpler when the company is the owner.",
        ],
      },
      { type: "h2", text: "What to confirm before campaigns start" },
      {
        type: "ol",
        items: [
          "The Google Ads and Meta ad accounts are created in the company’s business name, or already exist there.",
          "The owner or an authorized employee can sign in as an owner or admin, not only as a guest.",
          "Ad spend is billed by Google and Meta to the company. The management fee is a separate invoice.",
          "A written note lists who has access, and how access is removed if the engagement ends.",
        ],
      },
      { type: "h2", text: "How MetroReach Group handles this" },
      {
        type: "p",
        text: "MetroReach Group works in ad accounts the business owns. The management fee and the ad spend stay separate. Month-to-month terms mean the company is not locked into a long contract to keep using accounts it already owns.",
      },
      {
        type: "note",
        text: "This guide is general operating advice for local and B2B businesses. It is not a promise of rankings, lead volume, or a set cost per inquiry.",
      },
    ],
  },
  {
    slug: "exclusive-inquiries-vs-shared-lead-directories",
    title: "Exclusive Inbound Inquiries vs. Shared Lead Directories",
    description:
      "A shared directory can send the same inquiry to several businesses. An exclusive inquiry is routed to one company. The difference changes how the office follows up and how the work is priced.",
    tag: "Lead quality",
    date: "2026-12-24",
    dateLabel: "December 24, 2026",
    readMinutes: 2,
    body: [
      {
        type: "p",
        text: "Businesses buy attention in more than one way. Some pay a directory or lead seller for a prospect’s name and contact details. Others run ads that send the prospect to their own page. Those are different products, even when both are described as leads.",
      },
      {
        type: "p",
        text: "The useful question is simple: when this person raises a hand, how many other companies receive the same inquiry?",
      },
      { type: "h2", text: "How shared directories usually work" },
      {
        type: "p",
        text: "A shared directory collects a request and offers it to more than one business in the same market. The prospect may hear from several companies in a short window. The company that answers first, or that discounts first, often gets the conversation. The others still paid for the same contact.",
      },
      {
        type: "ul",
        items: [
          "The same inquiry can be sold more than once.",
          "The prospect did not necessarily ask for your company by name.",
          "Follow-up becomes a race, because other businesses received the same details.",
          "It is harder to tell whether the marketing is building your company or renting a list.",
        ],
      },
      { type: "h2", text: "What exclusive means here" },
      {
        type: "p",
        text: "An exclusive inquiry is sent to one company. It is not forwarded to competing businesses in that market. The prospect reached a page or form tied to that company’s campaign. The office can follow up as the company the prospect contacted.",
      },
      {
        type: "p",
        text: "Exclusive does not mean every inquiry becomes a signed job or a retained client. People still compare options, delay the decision, or fall outside the service area. Exclusive means the inquiry was not packaged and resold to the firm down the road.",
      },
      { type: "h2", text: "Questions worth asking any vendor" },
      {
        type: "ol",
        items: [
          "Is this inquiry sent only to my company?",
          "Does the prospect land on a page that names my company?",
          "Who owns the ad account and the form submissions?",
          "Are the management fee and the ad spend listed as separate numbers?",
        ],
      },
      {
        type: "p",
        text: "MetroReach Group routes inquiries from campaigns it runs to the business that engaged the work. Those inquiries are never shared with competing businesses. Rankings and a set number of inquiries are not promised.",
      },
      {
        type: "note",
        text: "Ask for the routing rule in writing before a campaign starts. A verbal description of exclusivity is not the same as a written term.",
      },
    ],
  },
  {
    slug: "async-email-reporting-vs-weekly-status-calls",
    title: "Why Async Email Reporting Beats Weekly Agency Status Calls",
    description:
      "Owners and operators spend the day with customers, on the road, or in the work itself. A written report can be read when the day allows. A standing call asks someone to be free at another person’s hour.",
    tag: "Reporting",
    date: "2026-12-22",
    dateLabel: "December 22, 2026",
    readMinutes: 2,
    body: [
      {
        type: "p",
        text: "A weekly status call sounds orderly. For a busy local or B2B business, it often lands in the middle of appointments, estimates, and staff questions. If the owner misses the call, the update waits another week, or it turns into phone tag.",
      },
      {
        type: "p",
        text: "Email reporting is slower to speak and faster to use. The owner can open it between appointments, forward it to a partner, and keep the numbers next to the invoices.",
      },
      { type: "h2", text: "What a useful written update includes" },
      {
        type: "ul",
        items: [
          "What ran, and in which ad account.",
          "What the company paid Google or Meta, separate from the management fee.",
          "Which inquiries arrived, and whether any fell outside the service area or the work the company wants.",
          "What will change next, and what the business needs to confirm in writing.",
        ],
      },
      { type: "h2", text: "Why a standing call is a poor fit for a full operating day" },
      {
        type: "p",
        text: "A call requires both sides to be free at the same time. Clinics, shops, and field teams are rarely free at a fixed hour. A written note does not expire when the meeting window closes. It also leaves a record the owner can reread without asking someone to repeat the same summary.",
      },
      {
        type: "p",
        text: "Async does not mean silence. It means the update arrives in a form the business can use without rearranging the day. Questions go back by email. Answers stay in the same thread.",
      },
      { type: "h2", text: "How MetroReach Group works" },
      {
        type: "p",
        text: "MetroReach Group keeps the work in writing. There are no sales calls and no phone tag. The market audit is written and sent within 24 hours. Ongoing reporting stays in writing so an owner can read it when the work allows.",
      },
      {
        type: "note",
        text: "No sales calls. No phone tag. Written audits in 24 hours. Contact is hello@metroreachgroup.com.",
      },
    ],
  },
  {
    slug: "prepare-market-and-capacity-before-paid-leads",
    title: "How to Prepare Your Market and Capacity Before Turning on Paid Leads",
    description:
      "Paid campaigns send inquiries to a company that has to answer, schedule, and do the work. A clear market and an honest capacity calendar keep those inquiries from arriving faster than the office can handle them.",
    tag: "Operations",
    date: "2026-12-20",
    dateLabel: "December 20, 2026",
    readMinutes: 2,
    body: [
      {
        type: "p",
        text: "Turning on ads before the operation is ready creates a different problem from having too few inquiries. The inbox fills with requests the team cannot reach, work outside the cities you serve, or services you do not want. The campaign then looks busy and still wastes the owner’s day.",
      },
      {
        type: "p",
        text: "Preparation is ordinary office work. It is also the part that decides whether a paid inquiry is useful.",
      },
      { type: "h2", text: "Write the market down" },
      {
        type: "ol",
        items: [
          "List the cities, counties, regions, or account types the business will actually serve this month.",
          "Mark the places or buyers you will not take, even if someone asks.",
          "Note practical limits: travel time, licensing, location coverage, or a maximum distance from the office.",
          "Keep the same list on the website, the ad targeting, and the person who answers inquiries.",
        ],
      },
      { type: "h2", text: "Match the offer to current capacity" },
      {
        type: "p",
        text: "A home-service company that wants replacement work should say so. A clinic that is booked on existing patients should not advertise a service it cannot staff. A B2B firm should name the accounts it wants and the ones it will decline. A multi-location brand should say which office can take the inquiry.",
      },
      {
        type: "ul",
        items: [
          "Who answers a new inquiry, and how quickly on a workday.",
          "How consultations or estimates are scheduled, and who handles them.",
          "How many new jobs, patients, or accounts the team can start in a typical week.",
          "What happens when the calendar is full: pause ads, narrow the area, or keep a waitlist.",
        ],
      },
      { type: "h2", text: "Have the follow-up ready" },
      {
        type: "p",
        text: "A person who asked for a quote, a consult, or a proposal expects a reply. Decide who replies, what the first message says, and where the inquiry is logged. If two people might answer, agree on one record so the prospect is not contacted twice with different times.",
      },
      {
        type: "p",
        text: "Photos of finished work, credentials you already publish, and a clear service list help the prospect understand the company. They do not replace a team that can take the work.",
      },
      { type: "h2", text: "What to send with an audit request" },
      {
        type: "p",
        text: "When you request a MetroReach Group market audit, include the business type, the market, the work you want more of, and a monthly ad budget if you already have one in mind. The audit is written and emailed within 24 hours. Management stays month to month, and ad spend stays separate from the management fee.",
      },
      {
        type: "note",
        text: "Prepare the market and the capacity before spend starts. A campaign cannot schedule the work for you.",
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
