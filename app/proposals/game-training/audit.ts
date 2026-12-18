export const assessment = {
  approvedEvidence: [] as { date: string; url: string; finding: string }[],
  opportunities: [
    [
      "Brand clarity",
      "Review the homepage hierarchy, mission and calls to action. Give shoppers and business buyers distinct ways to proceed.",
    ],
    [
      "Mobile experience",
      "Test agreed layouts on small screens. Check keyboard access, contrast, touch targets, images, scripts and layout stability.",
    ],
    [
      "Product discovery",
      "Check sizes, variants, stock, images and descriptions. Make shipping, returns and sizing information easy to find.",
    ],
    [
      "Shopify journey",
      "Follow a product from collection to checkout. Review domain changes, cart behavior, policy links and a controlled test purchase.",
    ],
    [
      "Measurement",
      "Review Shopify reports, GA4, consent and advertising pixels. Check for duplicate events and establish a consistent baseline.",
    ],
    [
      "Future integration readiness",
      "Map suppliers, product identifiers, production, dispatch and returns. Identify where a small pilot could reduce manual work.",
    ],
  ],
};
