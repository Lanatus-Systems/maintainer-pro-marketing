"use client";

import { type ReactNode, useEffect, useState } from "react";
import { usePricingCountry } from "@/components/PricingCountryContext";
import Link from "next/link";
import {
  ANNUAL_DISCOUNT_PERCENT,
  BILLING_MARKETS,
  BILLING_PLANS,
  type BillingInterval,
  checkoutPath,
  countryFromTimeZone,
  formatMoney,
  proTrafficFeature,
  quotePro,
} from "@/lib/pricing";
import { appUrl } from "@/lib/site";

export function PricingSection({
  standalone = false,
  intro,
}: { standalone?: boolean; intro?: ReactNode } = {}) {
  const Heading = standalone ? "h1" : "h2";
  const PlanHeading = standalone ? "h2" : "h3";
  const [interval, setInterval] = useState<BillingInterval>("month");
  // Inside a PricingCountryProvider (/pricing) the country is shared with the
  // summary, Preview traffic bullet and FAQ; otherwise keep local state.
  const shared = usePricingCountry();
  const [localCountry, setLocalCountry] = useState("US");
  const country = shared ? shared.country : localCountry;
  const setCountry = shared ? shared.setCountry : setLocalCountry;
  const quote = quotePro(country, interval);

  useEffect(() => {
    if (shared) return;
    const detected = countryFromTimeZone(
      Intl.DateTimeFormat().resolvedOptions().timeZone
    );
    setLocalCountry(detected);
    // Detect once on mount, as before.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="pricing" className="landing-section" aria-labelledby="pricing-heading">
      <div className="landing-prices-head">
        <div>
          <p className="landing-kicker">Pricing</p>
          <Heading id="pricing-heading">{standalone ? "Pricing" : "Start with your product team"}</Heading>
          <p className="landing-section-lead">
            Starter is free, with 100 MB of preview traffic a month. Pro is a
            workspace price each month, then preview traffic after the included GB.
          </p>
          {intro}
        </div>
        <div className="landing-price-controls">
          <label>
            Country
            <select value={country} onChange={(event) => setCountry(event.target.value)}>
              {BILLING_MARKETS.map((market) => (
                <option key={market.country} value={market.country}>
                  {market.label}
                </option>
              ))}
            </select>
          </label>
          <div className="landing-billing-toggle" role="group" aria-label="Billing interval">
            <button
              type="button"
              className={interval === "month" ? "is-active" : undefined}
              aria-pressed={interval === "month"}
              onClick={() => setInterval("month")}
            >
              Monthly
            </button>
            <button
              type="button"
              className={interval === "year" ? "is-active" : undefined}
              aria-pressed={interval === "year"}
              onClick={() => setInterval("year")}
            >
              Annual
              <span>Save {ANNUAL_DISCOUNT_PERCENT}%</span>
            </button>
          </div>
        </div>
      </div>

      <div className="landing-prices">
        {BILLING_PLANS.map((plan) => {
          const amount = plan.contact
            ? "Custom"
            : plan.priced
              ? formatMoney(quote.monthlyMinor, quote.currency)
              : "Free";
          const note = plan.contact
            ? "We set the traffic with you"
            : plan.priced
              ? interval === "year"
                ? `${formatMoney(quote.totalMinor, quote.currency)} billed annually`
                : "billed monthly"
              : "Starter is free.";
          const features =
            plan.id === "pro"
              ? plan.features.map((feature) =>
                  feature.includes("preview traffic")
                    ? proTrafficFeature(quote.currency)
                    : feature
                )
              : plan.features;
          return (
            <article
              key={plan.id}
              className={plan.highlighted ? "card landing-price is-highlight" : "card landing-price"}
            >
              <p className="landing-price-badge">{plan.badge}</p>
              <PlanHeading>{plan.name}</PlanHeading>
              <p className="landing-price-blurb">{plan.blurb}</p>
              <p className="landing-price-amount">
                {plan.priced && interval === "year" ? (
                  <s>{formatMoney(quote.unitMinor, quote.currency)}</s>
                ) : null}
                <strong>{amount}</strong>
                {plan.priced ? <span> / month</span> : null}
              </p>
              <p className="landing-price-note">{note}</p>
              <ul>
                {features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              {plan.contact ? (
                <Link className="landing-btn" href="/contact" data-ga-event="select_plan" data-ga-plan={plan.id} data-ga-location="pricing">
                  Contact us
                </Link>
              ) : plan.priced ? (
                <a
                  className={plan.highlighted ? "landing-btn primary" : "landing-btn"}
                  href={appUrl(checkoutPath(plan.id, interval, quote.country))}
                  data-ga-event="select_plan"
                  data-ga-plan={plan.id}
                  data-ga-interval={interval}
                  data-ga-location="pricing"
                >
                  Continue to checkout
                </a>
              ) : (
                <a className="landing-btn" href={appUrl("/signup")} data-ga-event="select_plan" data-ga-plan={plan.id} data-ga-location="pricing">
                  Create a free workspace
                </a>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
