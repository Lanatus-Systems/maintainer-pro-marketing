"use client";

import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { countryFromTimeZone } from "@/lib/pricing";

type PricingCountry = {
  country: string;
  setCountry: (country: string) => void;
};

const PricingCountryContext = createContext<PricingCountry | null>(null);

/**
 * Shares the /pricing Country selection between the plan cards and the
 * summary, Preview traffic bullet and FAQ answers further down the page.
 * Starts on "US" (USD), like PricingSection, so the server render and the
 * FAQPage JSON-LD stay in USD.
 */
export function PricingCountryProvider({ children }: { children: ReactNode }) {
  const [country, setCountry] = useState("US");

  useEffect(() => {
    setCountry(
      countryFromTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone)
    );
  }, []);

  return (
    <PricingCountryContext.Provider value={{ country, setCountry }}>
      {children}
    </PricingCountryContext.Provider>
  );
}

/** The shared country, or null outside a PricingCountryProvider. */
export function usePricingCountry(): PricingCountry | null {
  return useContext(PricingCountryContext);
}
