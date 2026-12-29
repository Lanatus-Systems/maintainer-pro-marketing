/**
 * Display prices for the marketing site.
 * Keep in step with maintainer-pro-admin/server/src/lib/pricing.ts.
 * These are fixed prices, not converted from USD.
 */

export const ANNUAL_DISCOUNT_PERCENT = 20;

export type BillingInterval = "month" | "year";
export type PlanId = "starter" | "pro" | "custom";

export const PRO_MONTHLY_PRICE = {
  USD: 9,
  INR: 599,
  AUD: 14,
  EUR: 9,
  GBP: 7,
  CAD: 12,
  SGD: 12,
  AED: 35,
} as const;

/** Included preview traffic on Starter, sized for a trial. */
export const STARTER_INCLUDED_MB = 100;

/** Included preview traffic on Pro, then PRO_GB_PRICE per extra GB. */
export const PRO_INCLUDED_GB = 5;

export const PRO_GB_PRICE = {
  USD: 2,
  INR: 149,
  AUD: 3,
  EUR: 2,
  GBP: 2,
  CAD: 3,
  SGD: 3,
  AED: 7,
} as const;

export type BillingCurrency = keyof typeof PRO_MONTHLY_PRICE;

export const BILLING_MARKETS = [
  { country: "US", currency: "USD", label: "United States" },
  { country: "IN", currency: "INR", label: "India" },
  { country: "AU", currency: "AUD", label: "Australia" },
  { country: "EU", currency: "EUR", label: "Eurozone" },
  { country: "GB", currency: "GBP", label: "United Kingdom" },
  { country: "CA", currency: "CAD", label: "Canada" },
  { country: "SG", currency: "SGD", label: "Singapore" },
  { country: "AE", currency: "AED", label: "UAE" },
] as const;

export type BillingPlan = {
  id: PlanId;
  name: string;
  blurb: string;
  priced: boolean;
  contact: boolean;
  badge: string;
  features: string[];
  highlighted: boolean;
};

export const BILLING_PLANS: BillingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    blurb: "Try Butterneck with a small monthly traffic allowance.",
    priced: false,
    contact: false,
    badge: "",
    highlighted: false,
    features: [
      "100 MB of preview traffic a month",
      "A live preview and chat on that copy",
      "The AI only edits the project you connect",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    blurb: "For a team that uses Butterneck through the month.",
    priced: true,
    contact: false,
    badge: "Most teams",
    highlighted: true,
    features: [
      "One workspace price. Developers and people who request changes are included.",
      "5 GB of preview traffic a month, then $2 per GB",
      "Everything in Starter",
    ],
  },
  {
    id: "custom",
    name: "Custom",
    blurb: "More than Pro. We agree the traffic with you.",
    priced: false,
    contact: true,
    badge: "Enterprise",
    highlighted: false,
    features: [
      "Traffic limits agreed with you",
      "Everything in Pro",
      "A conversation about how your team will use it",
    ],
  },
];

const MONEY_PREFIX: Record<string, string> = {
  USD: "$",
  INR: "₹",
  AUD: "A$",
  EUR: "€",
  GBP: "£",
  CAD: "C$",
  SGD: "S$",
  AED: "AED ",
};

const TIMEZONE_COUNTRY: Record<string, string> = {
  "Asia/Kolkata": "IN",
  "Asia/Calcutta": "IN",
  "Asia/Singapore": "SG",
  "Asia/Dubai": "AE",
  "Europe/London": "GB",
  "Europe/Belfast": "GB",
  "Australia/Sydney": "AU",
  "Australia/Melbourne": "AU",
  "Australia/Brisbane": "AU",
  "Australia/Perth": "AU",
  "Australia/Adelaide": "AU",
  "Australia/Hobart": "AU",
  "Australia/Darwin": "AU",
  "Australia/Lord_Howe": "AU",
  "Australia/Broken_Hill": "AU",
  "Australia/Lindeman": "AU",
  "Australia/Eucla": "AU",
  "America/Toronto": "CA",
  "America/Vancouver": "CA",
  "America/Edmonton": "CA",
  "America/Winnipeg": "CA",
  "America/Halifax": "CA",
  "America/St_Johns": "CA",
  "America/Regina": "CA",
  "America/Whitehorse": "CA",
  "America/Moncton": "CA",
  "America/Goose_Bay": "CA",
  "America/Glace_Bay": "CA",
  "America/Iqaluit": "CA",
  "America/Yellowknife": "CA",
  "America/Thunder_Bay": "CA",
  "Europe/Paris": "EU",
  "Europe/Berlin": "EU",
  "Europe/Madrid": "EU",
  "Europe/Rome": "EU",
  "Europe/Amsterdam": "EU",
  "Europe/Brussels": "EU",
  "Europe/Vienna": "EU",
  "Europe/Dublin": "EU",
  "Europe/Lisbon": "EU",
  "Europe/Helsinki": "EU",
  "Europe/Athens": "EU",
  "Europe/Luxembourg": "EU",
  "Europe/Bratislava": "EU",
  "Europe/Ljubljana": "EU",
  "Europe/Tallinn": "EU",
  "Europe/Riga": "EU",
  "Europe/Vilnius": "EU",
  "Europe/Malta": "EU",
  "Europe/Nicosia": "EU",
  "Europe/Zagreb": "EU",
};

export function countryFromTimeZone(timeZone: string): string {
  return TIMEZONE_COUNTRY[timeZone] ?? "US";
}

export function formatMoney(minor: number, currency: string): string {
  const prefix = MONEY_PREFIX[currency] ?? `${currency} `;
  const amount = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(minor / 100);
  return `${prefix}${amount}`;
}

export function quotePro(country: string, interval: BillingInterval) {
  const market =
    BILLING_MARKETS.find((item) => item.country === country) ?? BILLING_MARKETS[0];
  const currency = market.currency;
  const unitMajor = PRO_MONTHLY_PRICE[currency];
  const monthlyMajor =
    interval === "month"
      ? unitMajor
      : Math.round((unitMajor * (100 - ANNUAL_DISCOUNT_PERCENT)) / 100);
  const unitMinor = unitMajor * 100;
  const monthlyMinor = monthlyMajor * 100;
  const months = interval === "year" ? 12 : 1;
  return {
    country: market.country,
    currency,
    unitMinor,
    monthlyMinor,
    perUserMonthlyMinor: monthlyMinor,
    gbMinor: PRO_GB_PRICE[currency] * 100,
    totalMinor: monthlyMinor * months,
  };
}

export function proTrafficFeature(currency: BillingCurrency): string {
  return `${PRO_INCLUDED_GB} GB of preview traffic a month, then ${formatMoney(PRO_GB_PRICE[currency] * 100, currency)} per GB`;
}

/** "Butterneck pricing, in short" summary on /pricing, in the given currency. */
export function pricingDefinition(currency: BillingCurrency): string {
  const monthly = formatMoney(PRO_MONTHLY_PRICE[currency] * 100, currency);
  const gb = formatMoney(PRO_GB_PRICE[currency] * 100, currency);
  return `Butterneck pricing, in short: Starter is free, with ${STARTER_INCLUDED_MB} MB of preview traffic a month. Pro is ${monthly} a month for the workspace (${ANNUAL_DISCOUNT_PERCENT}% off with annual billing), includes ${PRO_INCLUDED_GB} GB of preview traffic, then ${gb} per GB, and a workspace owner on Starter can try Pro for one month. AI usage isn't included: Butterneck runs on the developer's computer with the coding agent they already use (Claude Code, Grok Build or Antigravity), on your team's own plan.`;
}

/** Visible /pricing FAQ in the given currency. With USD this is also the FAQPage JSON-LD source. */
export function pricingFaqs(currency: BillingCurrency) {
  const monthly = formatMoney(PRO_MONTHLY_PRICE[currency] * 100, currency);
  const gb = formatMoney(PRO_GB_PRICE[currency] * 100, currency);
  return [
    {
      q: "Is Butterneck free?",
      lines: [
        `Yes, on Starter. It is free, with ${STARTER_INCLUDED_MB} MB of preview traffic a month.`,
        "The Elm & Fern sample shop that a new workspace opens with doesn't count toward that traffic.",
      ],
    },
    {
      q: "How much does Butterneck Pro cost?",
      lines: [
        `${monthly} a month for the workspace, billed monthly. Annual billing saves ${ANNUAL_DISCOUNT_PERCENT}%.`,
        `Pro includes ${PRO_INCLUDED_GB} GB of preview traffic a month, then ${gb} per GB.`,
        "Prices are set per currency, not converted from US dollars.",
      ],
    },
    {
      q: "How does preview traffic pricing work?",
      lines: [
        `Pro includes ${PRO_INCLUDED_GB} GB of preview traffic a month.`,
        `After that, extra preview traffic is ${gb} per GB.`,
        `Starter includes ${STARTER_INCLUDED_MB} MB of preview traffic a month.`,
      ],
    },
    {
      q: "Is the Jira integration included?",
      lines: [
        "Yes, on every plan, including Starter.",
        "Each labeled ticket opens its own private copy. Preview traffic from those copies counts toward your plan.",
        "You can try Pro for a month first.",
      ],
    },
    {
      q: "Is AI usage included in the price?",
      lines: [
        "No. Butterneck runs on your team’s Claude Code, Grok Build or Antigravity plan, on the developer’s computer. Team, enterprise or API plans are recommended.",
        "Butterneck doesn’t run its own model or resell AI usage, so there’s no markup on your AI plan.",
      ],
    },
    {
      q: "Does the connected computer have to stay on?",
      lines: [
        "The connected computer has to be on for the preview to load and for work to start.",
        "Want it to stay on when your laptop is closed? Connect a cloud machine you keep online as your connected computer, and SSH into your own server when you need to debug.",
      ],
    },
    {
      q: "Can I try Pro before paying?",
      lines: [
        "Yes. A workspace owner on Starter can start a one-month Pro trial from the Billing page, once per workspace.",
        "When the month ends, the workspace goes back to Starter limits unless you subscribe to Pro.",
      ],
    },
  ];
}

export function checkoutPath(
  planId: PlanId,
  interval: BillingInterval,
  country: string
): string {
  const params = new URLSearchParams({
    plan: planId,
    interval,
    seats: "1",
    country,
  });
  return `/checkout?${params.toString()}`;
}
