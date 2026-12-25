"use client";

import { usePricingCountry } from "@/components/PricingCountryContext";
import {
  type BillingCurrency,
  BILLING_MARKETS,
  pricingDefinition,
  pricingFaqs,
  proTrafficFeature,
} from "@/lib/pricing";

/** Currency of the selected /pricing country; USD before hydration or outside the provider. */
function useSelectedCurrency(): BillingCurrency {
  const shared = usePricingCountry();
  const country = shared?.country ?? "US";
  return (
    BILLING_MARKETS.find((market) => market.country === country) ??
    BILLING_MARKETS[0]
  ).currency;
}

/** "Butterneck pricing, in short" summary, in the selected currency. */
export function PricingDefinition() {
  const currency = useSelectedCurrency();
  return (
    <p className="landing-quiet landing-definition">
      {pricingDefinition(currency)}
    </p>
  );
}

/** Preview traffic bullet for Pro, in the selected currency. */
export function PreviewTrafficBullet() {
  const currency = useSelectedCurrency();
  return <li>Pro includes {proTrafficFeature(currency)}.</li>;
}

/** Visible pricing FAQ, in the selected currency. The FAQPage JSON-LD stays on the USD default. */
export function PricingFaqList() {
  const currency = useSelectedCurrency();
  return (
    <div className="landing-faq">
      {pricingFaqs(currency).map((item) => (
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
  );
}
