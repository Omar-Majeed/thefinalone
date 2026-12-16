/**
 * Copy for /services/digital-marketing.
 *
 * Every claim here is one Axenity can stand behind: no results figures, no
 * guarantees. The pilot terms (PILOT, PILOT_TERMS) are commitments the
 * business has to confirm before they are relied on.
 */

export const DM_HERO = {
  eyebrow: "Digital Marketing",
  /** H1 reads "Turn ad spend into" with these words cycling on the line below. The first is rendered on the server. */
  words: ["enquiries", "bookings", "calls", "orders"],
  intro:
    "Google Ads, Meta campaigns and the landing pages they lead to. Built, tracked and reported by one team, so you see what every dollar brings in.",
  assurances: ["Free audit", "You own the accounts", "No lock-in"],
  sources: [
    { id: "google", label: "Google Search", status: "Ad running" },
    { id: "meta", label: "Facebook", status: "Ad running" },
    { id: "video", label: "Instagram", status: "Ad running" },
  ],
  /** Example enquiries shown in the hero animation. Not real people. */
  enquiries: [
    { source: "Google Search", what: "Quote request" },
    { source: "Instagram", what: "Booking" },
    { source: "Facebook", what: "Call back" },
    { source: "Google Search", what: "Phone call" },
    { source: "Facebook", what: "Quote request" },
  ],
} as const;

/** Where ad money is usually lost between the click and the customer. */
export const DM_LEAKS = {
  title: "Where your ad money leaks",
  intro: "Most campaigns don't fail at the ad. They lose people in the four places after it.",
  stages: ["Ad click", "Landing page", "Enquiry", "Follow-up", "Customer"],
  leaks: [
    { title: "The ad sends people to your home page", cost: "Visitors land on a general page, can't find the offer they clicked on, and leave." },
    { title: "The page is slow or clumsy on a phone", cost: "Most ad clicks happen on mobile. Every extra second and every fiddly form loses people." },
    { title: "Nobody knows which ad brought the enquiry", cost: "Without tracking, budget keeps flowing to ads that don't work, and the ones that do never get more." },
    { title: "Enquiries wait too long for a reply", cost: "By the time someone calls back, the customer has already booked with whoever answered first." },
  ],
};

/** The scroll story: one fix per leak, in the same order. */
export const DM_FIXES = {
  title: "How we plug every leak",
  intro: "One team handles the ad, the page, the tracking and the report, so nothing falls between agencies.",
  steps: [
    { stage: "Ad", title: "Ads written for one offer and one audience", detail: "Each campaign promises one thing to the people most likely to want it." },
    { stage: "Landing page", title: "A page that keeps the ad's promise", detail: "Our developers build a fast, focused page for that offer, with nothing to distract from the enquiry." },
    { stage: "Enquiry", title: "Every form, call and booking tracked", detail: "Each enquiry is tied to the ad that brought it, and sent to you the moment it arrives." },
    { stage: "Report", title: "A report on what each dollar brought in", detail: "Cost per enquiry by channel, what we changed, and where the budget should go next." },
  ],
};

export type Channel = {
  id: string;
  name: string;
  summary: string;
  bestFor: string;
  includes: string[];
  measure: string[];
};

/** Everything sold under Digital Marketing. Order here is the order on the page. */
export const DM_CHANNELS: Channel[] = [
  {
    id: "google",
    name: "Google Ads",
    summary: "Reach people at the moment they search for what you sell.",
    bestFor: "Services people already search for: trades, clinics, local businesses, B2B.",
    includes: [
      "Keyword and competitor research",
      "Search and Performance Max campaigns",
      "Ad copy and extensions",
      "Negative keywords and bid management",
    ],
    measure: ["Cost per enquiry", "Calls and form submissions", "Search terms that convert"],
  },
  {
    id: "meta",
    name: "Social ads",
    summary: "Facebook, Instagram and LinkedIn campaigns that reach people before they start searching.",
    bestFor: "Visual offers, launches and events, and B2B buyers on LinkedIn.",
    includes: [
      "Audience and creative strategy",
      "Facebook and Instagram campaigns",
      "LinkedIn campaigns for B2B lead generation",
      "Retargeting and lookalike audiences",
    ],
    measure: ["Cost per lead or sale", "Creative performance", "Retargeting return"],
  },
  {
    id: "social",
    name: "Social media",
    summary: "A steady, on-brand presence that keeps you front of mind between campaigns.",
    bestFor: "Brands where trust and familiarity drive the buying decision.",
    includes: [
      "Content strategy and calendar",
      "Posts and short-video briefs",
      "Community management and DM replies",
      "Influencer shortlists and outreach",
    ],
    measure: ["Reach and engagement", "Profile visits", "Enquiries from social"],
  },
  {
    id: "email",
    name: "Email marketing",
    summary: "Follow up every lead and bring past customers back, automatically.",
    bestFor: "Businesses with a customer list, online orders or a longer sales cycle.",
    includes: [
      "Welcome and follow-up sequences",
      "Abandoned cart and win-back flows",
      "Newsletter strategy and copywriting",
      "A/B tests and deliverability checks",
    ],
    measure: ["Replies and bookings", "Revenue from email", "Unsubscribes"],
  },
  {
    id: "content",
    name: "Content marketing",
    summary: "Articles and pages that rank in search and answer your buyers' questions.",
    bestFor: "Businesses that want enquiries from search without paying for every click.",
    includes: [
      "Topic research mapped to what buyers ask",
      "SEO-led articles and guides",
      "Pillar pages and content clusters",
      "Thought-leadership ghostwriting",
    ],
    measure: ["Organic traffic", "Rankings for target searches", "Enquiries from content"],
  },
  {
    id: "landing",
    name: "Landing pages",
    summary: "One page, one offer, one action. Built by our developers, not a page builder.",
    bestFor: "Any campaign. A dedicated page usually converts better than a general site page.",
    includes: [
      "Copy and design for a single offer",
      "Fast, mobile-first build",
      "Forms, click-to-call and booking",
      "A/B tests on headlines and offers",
    ],
    measure: ["Conversion rate", "Page speed", "Drop-off points"],
  },
  {
    id: "tracking",
    name: "Analytics & tracking",
    summary: "Know which channel brought each enquiry, what it cost, and where budget is wasted.",
    bestFor: "Anyone spending on marketing without knowing what actually works.",
    includes: [
      "GA4 and Google Tag Manager setup",
      "Conversion tracking for forms and calls",
      "Live Looker Studio dashboard",
      "Marketing audit and budget reallocation",
    ],
    measure: ["Enquiries by channel", "Cost per enquiry", "Spend versus results"],
  },
  {
    id: "brand",
    name: "Brand strategy",
    summary: "Clear positioning and messaging, so every campaign says the right thing to the right people.",
    bestFor: "New businesses, rebrands, and campaigns that get clicks but not enquiries.",
    includes: [
      "Audience and competitor research",
      "Messaging framework and tone of voice",
      "Value proposition",
      "Campaign concepts and creative direction",
    ],
    measure: ["Headline and offer tests", "Cost per enquiry across campaigns", "Consistency across channels"],
  },
];

/** The "which channel fits you" picker. */
export const DM_FIT = {
  goals: [
    { id: "calls", label: "More calls and enquiries" },
    { id: "sales", label: "More online sales" },
    { id: "launch", label: "Launch something new" },
    { id: "repeat", label: "More repeat customers" },
  ],
  searching: [
    { id: "yes", label: "Yes, people search for it" },
    { id: "no", label: "Not really, it's new or niche" },
  ],
  /** goal:searching -> recommended channel ids, first is the lead channel. */
  plans: {
    "calls:yes": { channels: ["google", "landing", "tracking"], why: "People already search for what you offer, so search ads on a focused landing page are the fastest route to enquiries." },
    "calls:no": { channels: ["meta", "landing", "tracking"], why: "Few people search for it yet, so you need to reach them first. Social ads build demand; a landing page turns it into enquiries." },
    "sales:yes": { channels: ["google", "tracking", "email"], why: "Shopping and search campaigns catch buyers who are ready, and email recovers the carts they leave behind." },
    "sales:no": { channels: ["meta", "email", "tracking"], why: "Visual social ads create the interest, retargeting brings people back, and email turns first orders into repeat ones." },
    "launch:yes": { channels: ["google", "meta", "landing"], why: "Search ads capture existing demand while social ads tell new people about the launch, both pointing to one launch page." },
    "launch:no": { channels: ["brand", "meta", "landing"], why: "A launch nobody searches for yet needs a clear message first, then reach: social ads driving people to a page that explains it well." },
    "repeat:yes": { channels: ["email", "google", "tracking"], why: "Automated email does the heavy lifting for repeat business, with branded search ads protecting your name." },
    "repeat:no": { channels: ["email", "social", "content"], why: "Your best customers are the ones you already have. Email, social and useful content keep you front of mind." },
  } as Record<string, { channels: string[]; why: string }>,
};

/** The first 90 days. Confirm before relying on it. */
export const PILOT = {
  title: "Prove it in 90 days",
  intro: "A focused pilot with targets agreed up front, before any long commitment.",
  steps: [
    { title: "Audit and tracking", when: "Weeks 1–2", detail: "We review your current marketing and set up conversion tracking, so results are measured from day one." },
    { title: "Build and launch", when: "Weeks 3–4", detail: "Landing page, campaigns and creative go live, each tied to one offer and one goal." },
    { title: "Optimise", when: "Month 2", detail: "We cut what is not working and put the budget behind what is, with weekly updates." },
    { title: "Review and decide", when: "Month 3", detail: "A clear report on cost per enquiry and what to scale. You decide whether to continue." },
  ],
};

export const PILOT_TERMS = [
  { title: "You own the accounts", detail: "Ad accounts, tracking and data stay in your name." },
  { title: "Ad spend goes direct", detail: "You pay Google and Meta directly. Our fee is separate and fixed." },
  { title: "No lock-in", detail: "Month to month after the pilot." },
  { title: "Weekly updates", detail: "A short update every week and a full report every month." },
];

/** Illustrative figures for the sample report. Never presented as client data. */
export const SAMPLE_REPORT = {
  ranges: {
    week: {
      label: "This week",
      enquiries: 18,
      costPer: 42,
      spend: 756,
      channels: [
        { name: "Google Search", enquiries: 11, cost: 38 },
        { name: "Meta", enquiries: 5, cost: 49 },
        { name: "Email", enquiries: 2, cost: 0 },
      ],
      bars: [2, 3, 2, 4, 3, 2, 2],
    },
    month: {
      label: "This month",
      enquiries: 71,
      costPer: 39,
      spend: 2769,
      channels: [
        { name: "Google Search", enquiries: 43, cost: 35 },
        { name: "Meta", enquiries: 19, cost: 47 },
        { name: "Email", enquiries: 9, cost: 0 },
      ],
      bars: [12, 15, 14, 16, 14],
    },
  },
};

/** What the free audit includes. Confirm before relying on it. */
export const DM_AUDIT = {
  title: "Your free audit covers",
  items: [
    "Your current ads, and where they send people",
    "Your landing page on a phone: speed and ease of enquiring",
    "Whether your enquiries are being tracked",
    "What your competitors are advertising",
    "A one-page plan showing where we would start",
  ],
  cta: "Get my free audit",
};

export const DM_FAQ_EXTRA = [
  {
    question: "How much does it cost?",
    answer:
      "There are two parts: your ad spend, paid directly to Google or Meta, and our fixed monthly management fee. We recommend a budget after the audit, based on your goals and what competitors are doing, rather than quoting before we understand the business.",
  },
  {
    question: "How soon will we see results?",
    answer:
      "Search campaigns can bring enquiries within the first weeks of launch. Social campaigns and content usually take longer to find the right audience and message. The pilot is designed to show what works within 90 days.",
  },
  {
    question: "Do we keep the accounts if we stop working together?",
    answer:
      "Yes. Ad accounts, tracking and data are set up in your name from the start, so nothing is lost if you leave.",
  },
];
