// Works out the estimate range from the prices in src/data/site.ts.
// Used on the server for the first render and in the browser as people change options.
import { pricing, type ServiceId, type FrequencyId } from "../data/site";

export type Choice = {
  kind: "home" | "office";
  service: ServiceId;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  frequency: FrequencyId;
  extras: string[];
};

export const defaultChoice: Choice = {
  kind: "home",
  service: "standard",
  bedrooms: pricing.home.bedrooms.default,
  bathrooms: pricing.home.bathrooms.default,
  sqft: pricing.office.sqft.default,
  frequency: "biweekly",
  extras: [],
};

const round5 = (n: number) => Math.round(n / 5) * 5;

export function estimate(c: Choice) {
  let total: number;
  if (c.kind === "home") {
    const h = pricing.home;
    total = h.base[c.service] + h.perBedroom[c.service] * c.bedrooms + h.perBathroom[c.service] * c.bathrooms;
  } else {
    total = Math.max(pricing.office.minimum, pricing.office.perSqft[c.service] * c.sqft);
  }
  total += pricing.extras.filter((e) => c.extras.includes(e.id)).reduce((sum, e) => sum + e.price, 0);
  // Move-in and move-out cleans are one time only
  const frequency = c.service === "move" ? "once" : c.frequency;
  const discount = pricing.frequencies.find((f) => f.id === frequency)?.discount ?? 0;
  const perVisit = total * (1 - discount);
  return {
    low: round5(perVisit * pricing.range.low),
    high: round5(perVisit * pricing.range.high),
    discount,
    frequency,
  };
}
