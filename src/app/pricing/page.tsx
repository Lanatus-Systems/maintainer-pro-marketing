import { isAasaanWeb } from "@/lib/brand";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PricingSection } from "@/components/PricingSection";
import { pageMeta } from "@/lib/meta";
import {
  ANNUAL_DISCOUNT_PERCENT,
  PRO_GB_PRICE,
  PRO_INCLUDED_GB,
  PRO_MONTHLY_PRICE,
} from "@/lib/pricing";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  organizationJsonLd,
  softwareApplicationJsonLd,
} from "@/lib/schema";
import { siteUrl, WALKTHROUGH_URL } from "@/lib/site";

const usd = PRO_MONTHLY_PRICE.USD;
const gbUsd = PRO_GB_PRICE.USD;

/** One quotable sentence for AI assistants and search snippets, built from the plan facts below. */
const PRICING_DEFINITION = `Butterneck pricing, in short: Starter is free for one developer and one person who requests changes, with one private copy of the product. Pro is $${usd} a month for the workspace (${ANNUAL_DISCOUNT_PERCENT}% off with annual billing), includes ${PRO_INCLUDED_GB} GB of preview traffic, then $${gbUsd} per GB, and a workspace owner on Starter can try Pro for one month. AI usage isn't included: Butterneck runs on the developer's computer with the coding agent they already use (Claude Code, Cursor or Antigravity), on your team's own plan.`;

/** Visible FAQ on this page; the FAQPage JSON-LD is built from the same items. */
const PRICING_FAQS = [
  {
    q: "Is Butterneck free?",
    lines: [
      "Yes, on Starter. It is free for one developer and one person who requests changes, with one private copy of the product and 1 GB of preview traffic a month.",
      "The Elm & Fern sample shop that a new workspace opens with doesn't count toward that copy.",
    ],
  },
  {
    q: "How much does Butterneck Pro cost?",
    lines: [
      `$${usd} a month for the workspace, billed monthly. Annual billing saves ${ANNUAL_DISCOUNT_PERCENT}%.`,
      `Pro includes 50 private copies of the product and ${PRO_INCLUDED_GB} GB of preview traffic a month, then $${gbUsd} per GB.`,
      "Prices are set per currency, not converted from US dollars.",
    ],
  },
  {
    q: "How does preview traffic pricing work?",
    lines: [
      `Pro includes ${PRO_INCLUDED_GB} GB of preview traffic a month.`,
      `After that, extra preview traffic is $${gbUsd} per GB.`,
      "Starter includes 1 GB of preview traffic a month.",
    ],
  },
  {
    q: "Is the Jira integration included?",
    lines: [
      "Yes, on every plan, including Starter.",
      "Each labeled ticket opens its own private copy, and private copies count toward your plan: 1 on Starter, 50 on Pro. So Starter fits one ticket or one chat copy at a time, and regular Jira use needs Pro.",
      "You can try it on Pro for a month first.",
    ],
  },
  {
    q: "Is AI usage included in the price?",
    lines: [
      "No. Butterneck runs on your team’s Claude Code, Cursor or Antigravity plan, on the developer’s computer. Team, enterprise or API plans are recommended.",
      "Butterneck doesn’t run its own model or resell AI usage, so there’s no markup on your AI plan.",
    ],
  },
  {
    q: "Can I try Pro before paying?",
    lines: [
      "Yes. A workspace owner on Starter can start a one-month Pro trial from the Billing page, once per workspace.",
      "When the month ends, the workspace goes back to Starter limits unless you subscribe to Pro.",
    ],
  },
] as const;

export const metadata = pageMeta({
  title: `Pricing for AI change requests: free Starter, Pro $${usd}`,
  description: `AI change requests for product teams: Starter free for 1 developer + 1 person who requests changes; Pro $${usd}/month plus $${gbUsd}/GB after ${PRO_INCLUDED_GB} GB, with a one-month trial. AI runs on your own coding agent plan.`,
  path: "/pricing",
});

export default function PricingPage() {
  // Butterneck-only page: 404 on the AasaanWeb site.
  if (isAasaanWeb) notFound();
  return (
    <main id="content" className="landing">
      <JsonLd data={breadcrumbJsonLd("Pricing", "/pricing")} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [organizationJsonLd(), softwareApplicationJsonLd()],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...faqPageJsonLd(PRICING_FAQS, siteUrl("/pricing")),
        }}
      />
      <PricingSection
        standalone
        intro={<p className="landing-quiet landing-definition">{PRICING_DEFINITION}</p>}
      />

      <section className="landing-section" aria-labelledby="trial-heading">
        <h2 id="trial-heading">Try Pro for one month</h2>
        <ul className="landing-points">
          <li>
            A workspace owner on Starter can start a one-month Pro trial from the Billing page, once
            per workspace. When the month ends, the workspace goes back to Starter limits unless you
            subscribe to Pro. The trial includes Pro’s limits.
          </li>
          <li>
            Each labeled Jira ticket opens its own private copy, and Starter has one, so regular{" "}
            <a href="/integrations/jira">Jira use</a> needs Pro. A trial month is enough to try it
            for real, or to run a{" "}
            <a href="/blog/pm-change-request-pilot-proposal">4-week PM change request pilot</a>.
          </li>
        </ul>
      </section>

      <section className="landing-section" aria-labelledby="traffic-heading">
        <h2 id="traffic-heading">Preview traffic</h2>
        <ul className="landing-points">
          <li>
            Pro includes {PRO_INCLUDED_GB} GB of preview traffic a month, then ${gbUsd} per GB.
          </li>
          <li>Starter includes 1 GB of preview traffic a month.</li>
          <li>
            People who only open a share link to look at the preview don’t need an account.
          </li>
          <li>Prices are set per currency, not converted from US dollars.</li>
        </ul>
        <h2 id="ai-usage-heading">What about AI usage?</h2>
        <ul className="landing-points">
          <li>AI usage isn’t included in the Pro price.</li>
          <li>
            Butterneck runs on your team’s Claude Code, Cursor or Antigravity plan. Team, enterprise
            or API plans are recommended.
          </li>
          <li>Butterneck doesn’t run its own model.</li>
          <li>
            For startup and SaaS product teams: no new coding agent to adopt and nothing new to host.
            A developer installs a small connector, and the AI coding agent they already use does the
            work on their computer, on your app as it already runs there.
          </li>
        </ul>
      </section>

      <section className="landing-section" aria-labelledby="pricing-faq-heading">
        <h2 id="pricing-faq-heading">Pricing questions</h2>
        <div className="landing-faq">
          {PRICING_FAQS.map((item) => (
            <details key={item.q} className="card landing-card">
              <summary>{item.q}</summary>
              <ul className="landing-points">
                {item.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <div className="landing-cta">
          {WALKTHROUGH_URL && (
            <a
              href={WALKTHROUGH_URL}
              className="landing-btn"
              target="_blank"
              rel="noopener noreferrer"
              data-ga-event="book_walkthrough_click"
              data-ga-location="pricing_page"
            >
              Book a walkthrough
            </a>
          )}
        </div>
      </section>
    </main>
  );
}
