import { isAasaanWeb } from "@/lib/brand";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PricingCountryProvider } from "@/components/PricingCountryContext";
import {
  PreviewTrafficBullet,
  PricingDefinition,
  PricingFaqList,
} from "@/components/PricingDetails";
import { PricingSection } from "@/components/PricingSection";
import { pageMeta } from "@/lib/meta";
import {
  PRO_GB_PRICE,
  PRO_INCLUDED_GB,
  PRO_MONTHLY_PRICE,
  STARTER_INCLUDED_MB,
  pricingFaqs,
} from "@/lib/pricing";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  organizationJsonLd,
  softwareApplicationJsonLd,
  webPageJsonLd,
} from "@/lib/schema";
import { siteUrl, WALKTHROUGH_URL } from "@/lib/site";

const usd = PRO_MONTHLY_PRICE.USD;
const gbUsd = PRO_GB_PRICE.USD;

/** Visible FAQ on this page in the default currency (USD); the FAQPage JSON-LD is built from these items. */
const PRICING_FAQS = pricingFaqs("USD");

export const metadata = pageMeta({
  title: `Pricing for AI change requests: free Starter, Pro $${usd}`,
  description: `AI change requests for product teams. Starter is free with ${STARTER_INCLUDED_MB} MB of preview traffic; Pro is $${usd}/month plus $${gbUsd}/GB after ${PRO_INCLUDED_GB} GB. Uses your own coding agent plan.`,
  path: "/pricing",
});

export default function PricingPage() {
  // Butterneck-only page: 404 on the AasaanWeb site.
  if (isAasaanWeb) notFound();
  return (
    <PricingCountryProvider>
    <main id="content" className="landing">
      <JsonLd data={breadcrumbJsonLd("Pricing", "/pricing")} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            organizationJsonLd(),
            softwareApplicationJsonLd(),
            webPageJsonLd({
              name: `Pricing for AI change requests: free Starter, Pro $${usd}`,
              description: `AI change requests for product teams. Starter is free with ${STARTER_INCLUDED_MB} MB of preview traffic; Pro is $${usd}/month plus $${gbUsd}/GB after ${PRO_INCLUDED_GB} GB. Uses your own coding agent plan.`,
              path: "/pricing",
              datePublished: "2026-10-27",
              dateModified: "2026-12-31",
            }),
          ],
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
        intro={<PricingDefinition />}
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
            Each labeled Jira ticket opens its own private copy. Regular{" "}
            <a href="/integrations/jira">Jira use</a> is included, and preview traffic counts toward
            the plan. A trial month is enough to try it for real, or to run a{" "}
            <a href="/blog/pm-change-request-pilot-proposal">4-week PM change request pilot</a>.
          </li>
        </ul>
      </section>

      <section className="landing-section" aria-labelledby="traffic-heading">
        <h2 id="traffic-heading">Preview traffic</h2>
        <ul className="landing-points">
          <PreviewTrafficBullet />
          <li>Starter includes {STARTER_INCLUDED_MB} MB of preview traffic a month.</li>
          <li>
            People who only open a share link to look at the preview don’t need an account.
          </li>
          <li>Prices are set per currency, not converted from US dollars.</li>
        </ul>
        <h2 id="ai-usage-heading">What about AI usage?</h2>
        <ul className="landing-points">
          <li>AI usage isn’t included in the Pro price.</li>
          <li>
            Butterneck runs on your team’s Claude Code, Grok Build or Antigravity plan. Team, enterprise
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
        <PricingFaqList />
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
    </PricingCountryProvider>
  );
}
