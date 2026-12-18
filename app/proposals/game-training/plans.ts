export type Package = {
  id: string;
  name: string;
  monthlyCents: number;
  units: number;
  posts: number;
  reels: number;
  stories: number;
  platforms: number;
  campaigns: number;
  hours: number;
};
export type Pricing = { websiteFeeCents: number; depositPercent: number; packages: Package[] };
export type Timing = "together" | "later";
export function calculate(pricing: Pricing, id: string, timing: Timing, months: number) {
  const plan = pricing.packages.find((item) => item.id === id);
  if (
    !plan ||
    !["together", "later"].includes(timing) ||
    !Number.isInteger(months) ||
    months < 1 ||
    months > 12
  )
    throw new RangeError("Invalid selection");
  const website = pricing.websiteFeeCents,
    monthly = plan.monthlyCents,
    deposit = Math.round((website * pricing.depositPercent) / 100);
  return {
    website,
    monthly,
    deposit,
    balance: website - deposit,
    dueNow: deposit + (timing === "together" ? monthly : 0),
    threeMonths: website + monthly * 3,
    total: website + monthly * months,
  };
}
const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
export function money(cents: number) {
  return dollars.format(cents / 100);
}
