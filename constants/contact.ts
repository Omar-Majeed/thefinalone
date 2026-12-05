export const PROJECT_TYPES = [
  "Web Development",
  "Mobile App Development",
  "Backend & API Development",
  "SEO",
  "Digital Marketing",
  "UI/UX Design",
  "AI Integration",
  "Web Scraping",
  "Other / Not sure yet",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

/**
 * Contact page settings. Change any of these here; the page, the form and
 * the server validation all read from this one place.
 */
export const ENQUIRY = {
  replyPromise: "one business day",
  /** Sydney business hours used for the "Available now" status (24h clock). */
  hours: { label: "Mon–Fri, 9am–5pm", days: [1, 2, 3, 4, 5], open: 9, close: 17, timeZone: "Australia/Sydney" },
  email: "contact@axenity.com",
  phoneDisplay: "0410 090 600",
  phoneHref: "tel:+61410090600",
  whatsappHref: "https://wa.me/61410090600",
  budgets: ["Under $5k", "$5k – $15k", "$15k – $50k", "$50k+", "Not sure yet"],
  timelines: ["As soon as possible", "Within 1–3 months", "3–6 months", "Flexible"],
  contactMethods: ["Email", "Phone call", "WhatsApp"],
} as const;

export const CONTACT_COPY = {
  eyebrow: "Get In Touch",
  heading: "Let's build something that performs",
  subheading:
    "Tell us about your project. We review every submission personally and respond within one business day.",
  bullets: [
    "No sales scripts — just a real conversation",
    "Free audit included with every first call",
    "Flexible engagement models, no lock-in",
  ],
  reply: "Typical reply within 4–8 business hours",
  ctaLabel: "Send Message",
  successMessage:
    "We've received your message and will get back to you within one business day.",
};
