/**
 * Portfolio — six real client projects, all live and shippable.
 *
 * Every entry below is a verifiable production build for a real Australian
 * business (five NSW, one QLD). No fabricated companies, no invented metrics.
 * Categories are multi-tag so a single project can populate more than one
 * capability filter — e.g. Tyre Express is both a Web Development build and
 * an AI & Automation engagement.
 */

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Web Development",
  "Mobile Web Apps",
  "AI & Automation",
  "SEO & Marketing",
  "UI/UX Design",
  "E-Commerce",
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export type PortfolioProject = {
  /** URL slug — becomes /portfolio/<slug>. */
  slug: string;
  /** Real client business name. */
  clientName: string;
  /** How the project is named on the portfolio card. */
  productName: string;
  /** Human-readable industry label. */
  industry: string;
  /** City + state code. */
  location: string;
  /**
   * All categories this project satisfies. First entry is the primary
   * ("headline") category shown on the card. Every entry participates in
   * the /portfolio filter so one project can surface under multiple tabs.
   */
  categories: PortfolioCategory[];
  /** Broad service type — one of the four labels shown on the card. */
  serviceType: "Website" | "Mobile Web App" | "E-commerce" | "Landing Page";
  /** Year we shipped it. */
  year: string;
  /** One-sentence teaser used on the portfolio grid card. */
  shortDescription: string;
  /** What the business needed, in one sentence. */
  need: string;
  /** What we delivered, in one sentence. */
  built: string;
  /** Three steps a customer or the business goes through. */
  howItWorks: { title: string; detail: string }[];
  /** Three-to-five real, buildable features that shipped. */
  keyFeatures: string[];
  /** Three shipped features, shown on project cards and in Client Success. */
  highlights: { title: string; detail: string }[];
  /** Stack we used to ship it. */
  techStack: string[];
  /** Single hero screenshot per project. */
  screenshot: {
    src: string;
    alt: string;
    orientation: "desktop" | "mobile";
  };
  /**
   * Live deployment URL — stored for internal reference and Service schema
   * only. Never rendered as a clickable link to keep visitors on Axenity's
   * portfolio.
   */
  liveUrl: string;
  /** True for the single featured hero card on the portfolio grid. */
  featured: boolean;
  /** Tailwind text-color class used as the project's accent. */
  accent: string;
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "ammoun-sweets",
    clientName: "Ammoun Sweets",
    productName: "Ammoun Sweets — Bass Hill",
    industry: "Restaurant & Dessert",
    location: "Bass Hill, NSW",
    categories: ["Web Development", "E-Commerce", "UI/UX Design", "SEO & Marketing"],
    serviceType: "E-commerce",
    year: "2025",
    shortDescription:
      "A warm, elegant website for a Lebanese sweets shop, with online ordering and an enquiry form for large orders.",
    need:
      "Show off the sweets properly online, and give people an easy way to order or ask about catering.",
    built:
      "A green and gold website with a full menu, online ordering, and an enquiry form for catering and events.",
    howItWorks: [
      { title: "Browse the menu", detail: "Customers see each sweet with its photo, size and price." },
      { title: "Order or enquire", detail: "Everyday orders go through online. Larger ones start with a short enquiry." },
      { title: "Find the shop", detail: "Directions, opening hours and the phone number are always easy to reach." },
    ],
    keyFeatures: [
      "Green and gold design inspired by the shop's sweets",
      "Online ordering with product photos",
      "Catering and events enquiry with date and guest count",
      "Photo gallery",
      "Directions and opening hours",
    ],
    highlights: [
      { title: "Online ordering", detail: "menu browsing with a cart" },
      { title: "Event enquiries", detail: "occasion, date and guest count" },
      { title: "Local search setup", detail: "shop details and opening hours for Google" },
    ],
    techStack: ["Next.js", "Tailwind CSS"],
    screenshot: {
      src: "/portfolio/ammoun-sweets/cover.webp",
      alt: "Ammoun Sweets — editorial Lebanese dessert brand, hero with arched pistachio pastry photograph",
      orientation: "desktop",
    },
    liveUrl: "https://ammoun-sweets.vercel.app/",
    featured: true,
    accent: "text-emerald-500",
  },
  {
    slug: "tyre-express",
    clientName: "Tyre Express",
    productName: "Tyre Express + AI Booking Agent",
    industry: "Auto Service",
    location: "South Granville, NSW",
    categories: ["AI & Automation", "Web Development", "E-Commerce", "UI/UX Design"],
    serviceType: "Website",
    year: "2025",
    shortDescription:
      "An online tyre store with search by size, plus an AI agent that assigns bookings to available technicians.",
    need:
      "Help customers find the right tyres and book a workshop visit, with less manual coordination behind the counter.",
    built:
      "A search-by-size storefront and an AI booking workflow that checks technician availability and assigns appointments.",
    howItWorks: [
      { title: "Booking request", detail: "A customer picks a workshop service and asks for a time." },
      { title: "Check availability", detail: "The AI agent looks at which technicians are free." },
      { title: "Assign technician", detail: "The job goes to the next available technician, without front-desk routing." },
    ],
    keyFeatures: [
      "Tyre search by size, with a full catalogue",
      "AI booking agent that checks availability and assigns jobs",
      "Quote requests that capture vehicle details",
      "Call button that stays in reach on every screen",
      "Google reviews shown on the site",
    ],
    highlights: [
      { title: "Tyre finder", detail: "search by size, then cart and checkout" },
      { title: "Online booking", detail: "appointments for workshop services" },
      { title: "AI booking agent", detail: "assigns jobs to free technicians" },
    ],
    techStack: ["Next.js", "Tailwind CSS", "LLM Agent", "PostgreSQL"],
    screenshot: {
      src: "/portfolio/tyre-express/cover.webp",
      alt: "Tyre Express — South Granville tyre workshop, hero with 'Premium Tyres. Properly Fitted.' headline",
      orientation: "desktop",
    },
    liveUrl: "https://tyreexpress-work.vercel.app/",
    featured: false,
    accent: "text-orange-500",
  },
  {
    slug: "qazi",
    clientName: "Qazi Marriage Celebrant",
    productName: "Qazi Marriage Celebrant",
    industry: "Religious & Legal Services",
    location: "Sydney, NSW",
    categories: ["Web Development", "UI/UX Design", "SEO & Marketing"],
    serviceType: "Website",
    year: "2025",
    shortDescription:
      "An elegant website for a Sydney celebrant who conducts Islamic Nikah and legal marriage ceremonies.",
    need:
      "Help couples understand the religious and legal steps, and feel confident getting in touch.",
    built:
      "A warm cream and gold website with a page for each ceremony and paperwork need, and a simple way to enquire.",
    howItWorks: [
      { title: "Find the right page", detail: "Each ceremony or paperwork need has its own clear page." },
      { title: "Understand the steps", detail: "The page explains what is involved before and on the day." },
      { title: "Get in touch", detail: "Couples enquire with their date and venue, or use WhatsApp or phone." },
    ],
    keyFeatures: [
      "Cream and gold design with classic lettering",
      "Content written around what couples search for",
      "Enquiry form with ceremony type, date and venue",
      "Celebrant credentials shown clearly",
      "Comfortable to read on a phone",
    ],
    highlights: [
      { title: "5 landing pages", detail: "one for each ceremony and paperwork need" },
      { title: "Ceremony enquiries", detail: "type, preferred date and venue" },
      { title: "Direct contact", detail: "WhatsApp and phone from the site" },
    ],
    techStack: ["Next.js", "Tailwind CSS"],
    screenshot: {
      src: "/portfolio/qazi/cover.webp",
      alt: "Qazi Marriage Celebrant — Sydney Islamic Nikah celebrant hero with mosque silhouette",
      orientation: "desktop",
    },
    liveUrl: "https://www.qazi.com.au/",
    featured: false,
    accent: "text-amber-500",
  },
  {
    slug: "philliez",
    clientName: "Philliez",
    productName: "Philliez — Mobile-First PWA",
    industry: "Restaurant / American Comfort Food",
    location: "Chester Hill, NSW",
    categories: ["Mobile Web Apps", "Web Development", "E-Commerce", "UI/UX Design"],
    serviceType: "Mobile Web App",
    year: "2025",
    shortDescription:
      "A mobile-first web app for a Chester Hill cheesesteak spot, with app-style ordering in the browser.",
    need:
      "Give customers the feel of an ordering app without asking them to download one.",
    built:
      "A bold, dark web app with the menu, deals and ordering within thumb's reach, which can be added to the home screen.",
    howItWorks: [
      { title: "Open it", detail: "One link opens the app in the browser. There is no app store step." },
      { title: "Choose", detail: "Customers browse menu boards, deals and signature sauces." },
      { title: "Order", detail: "Favourites go into an order that stays one tap away." },
    ],
    keyFeatures: [
      "Menu, directions and order buttons always on screen",
      "Dark design that matches the brand's voice",
      "Ordering by menu category",
      "Directions and Google reviews",
      "Can be added to the phone's home screen",
    ],
    highlights: [
      { title: "Installable", detail: "home-screen web app, no app store" },
      { title: "Order flow", detail: "menu, deals and ordering" },
      { title: "App-style navigation", detail: "menu, directions and order in reach" },
    ],
    techStack: ["Next.js", "Tailwind CSS", "PWA"],
    screenshot: {
      src: "/portfolio/philliez/cover.webp",
      alt: "Philliez — Chester Hill Philly cheesesteak PWA, mobile hero with 'Home of the Philly Cheesesteak' headline",
      orientation: "mobile",
    },
    liveUrl: "https://philliez.vercel.app/",
    featured: false,
    accent: "text-red-500",
  },
  {
    slug: "aladdin-shawarma",
    clientName: "Aladdin Shawarma",
    productName: "Aladdin Shawarma — Blacktown",
    industry: "Restaurant / Quick-Service",
    location: "Blacktown, NSW",
    categories: ["E-Commerce", "Web Development", "Mobile Web Apps", "UI/UX Design"],
    serviceType: "E-commerce",
    year: "2025",
    shortDescription:
      "A playful ordering website for a Blacktown Middle Eastern kitchen, designed for phones first.",
    need:
      "Bring the personality of the shop online and make it easy to order for pickup or delivery.",
    built:
      "A dark and gold website with a priced menu, online ordering, and a planner for catering.",
    howItWorks: [
      { title: "Pick favourites", detail: "Customers browse signature dishes with prices." },
      { title: "Make it theirs", detail: "They choose the base, meat and sauce before adding it." },
      { title: "Pickup or delivery", detail: "The order continues online for pickup or delivery." },
    ],
    keyFeatures: [
      "'Home of the Magic Carpet' theme throughout",
      "Menu with prices for each item",
      "Online ordering with pickup or delivery",
      "Catering planner by guest count",
      "Google rating and opening hours",
    ],
    highlights: [
      { title: "Online ordering", detail: "pickup and delivery" },
      { title: "Feast planner", detail: "serving estimate by occasion and guests" },
      { title: "Priced menu", detail: "favourites and family meals" },
    ],
    techStack: ["Next.js", "Tailwind CSS"],
    screenshot: {
      src: "/portfolio/aladdin-shawarma/cover.webp",
      alt: "Aladdin Shawarma — Blacktown Middle-Eastern kitchen hero with menu carousel and 'Home of the Magic Carpet' headline",
      orientation: "desktop",
    },
    liveUrl: "https://aladdinshawarma.vercel.app/",
    featured: false,
    accent: "text-amber-400",
  },
  {
    slug: "hohmanns",
    clientName: "Hohmanns Plumbing Services",
    productName: "Hohmanns Plumbing — Rockhampton",
    industry: "Trade Services (Plumbing & Gasfitting)",
    location: "Rockhampton, QLD",
    categories: ["Web Development", "UI/UX Design", "SEO & Marketing"],
    serviceType: "Website",
    year: "2025",
    shortDescription:
      "A website for a Rockhampton plumber and gasfitter that makes calling the first and easiest step.",
    need:
      "Help people with a plumbing problem reach the business quickly, without filling in a long form.",
    built:
      "A clear website with six service pages, a phone number that is always visible, and a short enquiry form.",
    howItWorks: [
      { title: "Find the job", detail: "Six service pages cover everything from blocked drains to gas fitting." },
      { title: "Call or enquire", detail: "The phone number is always in view, with a short form as a backup." },
      { title: "Share the details", detail: "The form asks for the service, the suburb and a preferred time." },
    ],
    keyFeatures: [
      "Phone number that stays visible while scrolling",
      "Easy to use with one hand",
      "Short enquiry form",
      "Set up for local searches around Rockhampton",
      "Business address and directions",
    ],
    highlights: [
      { title: "6 service pages", detail: "from blocked drains to gas fitting" },
      { title: "Call first", detail: "phone number always within reach" },
      { title: "Job enquiries", detail: "service, suburb and preferred time" },
    ],
    techStack: ["Next.js", "Tailwind CSS"],
    screenshot: {
      src: "/portfolio/hohmanns/cover.webp",
      alt: "Hohmanns Plumbing Services — Rockhampton plumber & gasfitter hero with sticky call CTA",
      orientation: "desktop",
    },
    liveUrl: "https://plumberwork-nine.vercel.app/",
    featured: false,
    accent: "text-teal-500",
  },
];

const FEATURED_PROJECT =
  PORTFOLIO_PROJECTS.find((p) => p.featured) ?? PORTFOLIO_PROJECTS[0];

/** Homepage selection, featured first. Case Studies and Client Success both read this. */
export const HOME_PROJECTS: PortfolioProject[] = [
  FEATURED_PROJECT,
  ...PORTFOLIO_PROJECTS.filter((p) => p.slug !== FEATURED_PROJECT.slug).slice(0, 3),
];

/**
 * Legacy export names — some existing components import these. Kept as
 * aliases so the migration to PORTFOLIO_PROJECTS can happen incrementally.
 * New code should reference PORTFOLIO_PROJECTS directly.
 */
export const PORTFOLIO_ITEMS = PORTFOLIO_PROJECTS;
export type PortfolioItem = PortfolioProject;
