export type ServiceContent = {
  title: string;
  description: string;
  heading: string;
  intro: string;
  planningTitle: string;
  planningIntro: string;
  questions: { question: string; answer: string }[];
  links: { href: string; label: string; detail: string }[];
};

export const SERVICE_CONTENT = {
  "web-development": {
    title: "Custom Web Development Services",
    description: "Custom website and web application development for businesses. Explore ecommerce, online ordering, booking systems and real projects built by Axenity.",
    heading: "Custom web development for your next stage of growth",
    intro: "We design and build business websites, ecommerce stores and custom web applications. From online ordering to booking workflows, we turn your requirements into a fast, dependable website.",
    planningTitle: "Plan your website development project",
    planningIntro: "A service business needs a clear route to an enquiry. An online store needs a dependable checkout. Start with what your customers need to do, then decide what to build.",
    questions: [
      { question: "How much does a custom website cost?", answer: "Cost depends on the number of page templates, content preparation, product catalogue, user accounts and integrations. A brochure website and a booking platform need different scopes. Share your existing site, required features and budget so we can define the build and identify ongoing hosting or third-party costs separately." },
      { question: "How long does website development take?", answer: "The delivery plan depends on design approval, content readiness and the complexity of payments, booking rules or external systems. We agree milestones for design, development, testing and launch after reviewing those dependencies. A focused first release can leave non-essential features for a later phase." },
      { question: "Can you redesign an existing website?", answer: "Yes. We review its content, enquiry or checkout flow, performance and integrations before proposing a redesign. The launch plan should account for existing URLs, redirects and analytics so the new design preserves useful content and can be measured against the old site." },
      { question: "What happens after launch?", answer: "Agree source-code and account ownership, hosting responsibilities, content editing and support scope before development starts. Maintenance can include dependency updates, backups, monitoring and fixes; ongoing fees and third-party subscriptions should be explicit in the proposal." },
    ],
    links: [
      { href: "/portfolio/ammoun-sweets", label: "Explore Ammoun's online ordering website", detail: "A menu, cart and event enquiry flow for a sweets business." },
      { href: "/portfolio/aladdin-shawarma", label: "See Aladdin's restaurant ordering experience", detail: "Dish selection, customisation and pickup or delivery ordering." },
      { href: "/portfolio/hohmanns", label: "See a service business website built for enquiries", detail: "Plumbing service pages with phone access and a job enquiry form." },
    ],
  },
  "mobile-app-development": {
    title: "Mobile App Development Services",
    description: "Mobile app development for iOS and Android, React Native apps and PWAs. Compare approaches, scope your first release and explore Axenity's work.",
    heading: "Mobile app development for the way your customers work",
    intro: "Build an iOS or Android app, share a codebase with React Native, or reach customers through a progressive web app. We help you choose the approach around your users, device features and first-release budget.",
    planningTitle: "Choose the right approach for your app",
    planningIntro: "Start with the customer journey and the device features it needs. An app store release, a shared mobile codebase and an installable web app solve different problems.",
    questions: [
      { question: "Should we choose a native app, React Native or a PWA?", answer: "Native development suits products that depend heavily on platform-specific features. React Native can share much of the application across iOS and Android. A progressive web app is worth considering when customers need browser access and an app-like experience without an app store installation. We assess required features before recommending a platform." },
      { question: "What affects mobile app development cost?", answer: "The main factors are user roles, screen flows, backend services, payments, offline behaviour, device integrations and testing across platforms. Define the smallest useful first release, then separate development from hosting, external services, store accounts and post-launch support in the budget." },
      { question: "Can you build a restaurant ordering app?", answer: "We can scope menus, item options, ordering and the integrations the restaurant needs. Philliez is an example of our mobile-first PWA work, not a native App Store release. The right choice depends on whether customers need a shareable link, device features or an app store presence." },
    ],
    links: [
      { href: "/portfolio/philliez", label: "Explore the Philliez progressive web app", detail: "A mobile-first menu and ordering experience that opens in the browser." },
      { href: "/blog/pwa-vs-native-app-for-restaurants", label: "Read our PWA vs native app decision guide", detail: "The tradeoffs behind our platform choice for Philliez." },
    ],
  },
  "backend-api-development": {
    title: "Backend & API Development Services",
    description: "Backend development and custom API integration services. Connect payments, CRMs and business systems with documented APIs and maintainable workflows.",
    heading: "Backend and API development that connects your business",
    intro: "Build custom APIs, connect payment and CRM systems, and support the business rules behind your product. Our backend development services cover architecture, integrations and the reliability of your day-to-day workflows.",
    planningTitle: "Scope your API development and integration",
    planningIntro: "An integration needs more than a working request. Define which system owns the data, what happens when a service is unavailable and how your team will support it.",
    questions: [
      { question: "Do we need a new API or an integration with an existing one?", answer: "API development exposes your own application's data and business rules. API integration connects services that already exist, such as a CRM, payment provider or booking system. We review available endpoints, authentication, rate limits and data ownership before choosing the approach." },
      { question: "What should we provide for an integration estimate?", answer: "List the systems involved, the records that must move between them, expected volume and how quickly updates must arrive. Documentation, test accounts and examples of failed or manual workflows help us scope mapping, retries, reconciliation and monitoring." },
    ],
    links: [
      { href: "/portfolio/tyre-express", label: "Explore the Tyre Express booking workflow", detail: "Booking requests, technician availability and job assignment in one project." },
      { href: "/blog/modular-monolith-vs-microservices", label: "Compare backend architecture approaches", detail: "Our decision framework for modular monoliths and microservices." },
    ],
  },
  "ui-ux-design": {
    title: "UI/UX Design Services for Websites & Apps",
    description: "UI/UX design for websites, mobile apps and digital products. Plan user journeys, prototype key flows and create interfaces ready for development.",
    heading: "UI/UX design built around your users",
    intro: "Make your website or app easier to understand and use. Our UI/UX design services turn user journeys into wireframes, interactive prototypes and interface designs your development team can build.",
    planningTitle: "Plan a design project around a real user problem",
    planningIntro: "Start with the flow that needs attention: finding a service, placing an order, completing onboarding or using a dashboard. That gives the design work a clear purpose.",
    questions: [
      { question: "What is included in a UI/UX design engagement?", answer: "The scope can include a review of existing journeys, information architecture, wireframes, visual interface design and a clickable prototype. Agree the required screens, responsive layouts, component states and developer handover before work starts." },
      { question: "Can you improve an existing website or app?", answer: "Yes. A UX audit can identify friction in navigation, forms and key tasks before a redesign is scoped. Existing analytics, customer feedback and usability observations help distinguish a visual preference from a problem that interrupts the journey." },
      { question: "How is UI/UX design priced?", answer: "Cost depends on the number and complexity of flows, research needs, design-system work and the level of prototype detail. Start with the most important journey and define review rounds and handover requirements. Development should be identified separately if it is part of the engagement." },
    ],
    links: [
      { href: "/portfolio/qazi", label: "Explore Qazi's ceremony enquiry journey", detail: "See service information and contact options in a delivered website." },
      { href: "/portfolio/philliez", label: "See the mobile interface built for Philliez", detail: "Menu, deals and ordering in a mobile-first web app." },
    ],
  },
  "ai-integration": {
    title: "AI Integration & Workflow Automation Services",
    description: "Connect AI to your business systems. Explore booking automation, support assistants and document workflows, with a real Tyre Express project from Axenity.",
    heading: "AI integration that takes repetitive work off your team",
    intro: "Connect AI to your existing systems to handle booking requests, support enquiries and document workflows. We scope the integrations, checks and human handoffs around the work your team actually does.",
    planningTitle: "Find the right workflow to automate",
    planningIntro: "Choose a recurring task with clear inputs and a useful outcome. Start with one workflow, test its failure cases and decide where a person should stay in control.",
    questions: [
      { question: "Can AI automate appointment booking?", answer: "A booking integration can interpret a request, check availability and apply scheduling rules before assigning work. Tyre Express is our example of an AI-assisted booking workflow. Calendar access, ambiguous requests and exceptions need explicit handling; the scope depends on how your business schedules jobs." },
      { question: "Should we buy an AI tool or commission a custom integration?", answer: "An existing tool may be sufficient for a standard task. Custom integration becomes useful when the workflow spans several systems, depends on your business rules or needs more control over data and approvals. We start by identifying what existing tools can already handle." },
      { question: "What affects AI integration cost?", answer: "Budget for workflow discovery, data preparation, system integrations, evaluation and monitoring as well as model usage. Request volume, document size and human review requirements affect ongoing costs. A bounded pilot helps test quality and cost before expanding the workflow." },
    ],
    links: [
      { href: "/portfolio/tyre-express", label: "See the Tyre Express AI booking project", detail: "From a workshop booking request to checking availability and assigning a technician." },
      { href: "/blog/ai-booking-agent-tyre-shop", label: "Read how we built the booking agent", detail: "Architecture, cost considerations and implementation lessons from the project." },
    ],
  },
  "web-scraping": {
    title: "Web Scraping & Data Extraction Services",
    description: "Custom web scraping and data extraction services. Scope product data, price monitoring and recurring datasets with validation and delivery to your systems.",
    heading: "Web scraping services for data you can use",
    intro: "Turn agreed web sources into structured product, pricing or research data. We build extraction pipelines around the fields you need, how often they change and where the finished data should go.",
    planningTitle: "Define your web data extraction project",
    planningIntro: "Useful data starts with a clear specification. Identify the sources, required fields, refresh frequency and delivery format before choosing how to collect it.",
    questions: [
      { question: "Can you collect ecommerce product and pricing data?", answer: "We can assess sources for fields such as product names, prices, availability and identifiers. Price monitoring also needs consistent product matching and timestamps. Feasibility depends on the source, access conditions and the intended use; share sample URLs and the fields you need first." },
      { question: "Do we need a one-time extraction or a recurring pipeline?", answer: "A one-time dataset may be enough for a research snapshot. Recurring collection needs scheduling, validation, change detection and maintenance when source layouts change. Agree who operates the pipeline and handles failures as part of the scope." },
      { question: "What affects the cost and delivery format?", answer: "Source complexity, record volume, refresh frequency and data cleaning determine the scope. Specify whether you need CSV or JSON files, an API, or delivery into a database. A sample extract can help establish the schema and acceptance checks before a larger collection." },
    ],
    links: [
      { href: "/services/backend-api-development", label: "Connect extracted data to your applications", detail: "Explore API development and integration for data delivery." },
    ],
  },
  seo: {
    title: "Technical SEO Services & Website Audits",
    description: "Technical SEO audits, content planning and website optimisation. Identify crawl, indexing and performance issues and prioritise practical fixes with Axenity.",
    heading: "Technical SEO services that help customers find you",
    intro: "Find and fix obstacles to search visibility, from crawl and indexing issues to slow pages and unclear content. We connect technical SEO, keyword research and content planning to the services your customers are looking for.",
    planningTitle: "Turn an SEO audit into a practical action plan",
    planningIntro: "Start with evidence from your website and Search Console. Prioritise issues that prevent useful pages from being discovered, understood or used, then measure what changes.",
    questions: [
      { question: "What does a technical SEO audit cover?", answer: "An audit can review crawlability, indexing, canonicals, redirects, sitemaps, rendered content, internal links and page performance. The deliverable should distinguish confirmed issues from hypotheses and explain the fix, priority and verification method for each item." },
      { question: "Can you help with ecommerce SEO or a website redesign?", answer: "For ecommerce, we review product and category structure, navigation and duplicate URL handling. For a redesign, we plan content preservation, URL mapping, redirects and post-launch checks. The scope depends on the platform and the pages that already attract relevant traffic." },
      { question: "How will we measure results, and can you guarantee rankings?", answer: "We cannot guarantee a position in Google. Establish a baseline for non-brand queries, relevant landing pages and countries, then track impressions, clicks and qualified enquiries. Changes need time to be crawled and evaluated; reporting should distinguish completed fixes from demonstrated search gains." },
    ],
    links: [
      { href: "/services/web-development", label: "Explore website development and redesign", detail: "For audits that identify changes to page templates, performance or site structure." },
      { href: "/portfolio/hohmanns", label: "See Hohmanns' service-page structure", detail: "A website example with distinct plumbing service pages, not a claim of ranking gains." },
    ],
  },
  "digital-marketing": {
    title: "Digital Marketing & Paid Advertising Services",
    description: "Google Ads, Meta campaigns and landing page optimisation for businesses. Plan paid advertising around your audience, budget and qualified enquiry tracking.",
    heading: "Turn ad spend into enquiries",
    intro: "Connect Google Ads, Meta campaigns and landing pages to a clear customer journey. Our digital marketing services start with your offer, audience and how you will measure a qualified enquiry or sale.",
    planningTitle: "Plan your paid advertising before spending",
    planningIntro: "Choose a defined offer and conversion goal. Campaign structure, landing pages and measurement should work together before the budget increases.",
    questions: [
      { question: "What does Google Ads management include?", answer: "An engagement can cover keyword and audience research, campaign structure, ads, landing-page recommendations, conversion tracking and ongoing optimisation. Agree the channels, reporting cadence and account access up front. Advertising spend and management fees should be identified separately." },
      { question: "Should we use Google Ads or Meta ads?", answer: "Google Search campaigns can reach people expressing a need in a query. Meta campaigns can introduce an offer to audiences who are not actively searching. The choice depends on the product, buying cycle, creative assets and budget; a focused test is more useful than spreading a small budget across every channel." },
      { question: "How do you measure lead generation quality?", answer: "Define what counts as a qualified enquiry, connect form and call events where appropriate, and compare campaign leads with actual sales follow-up. Clicks alone do not establish value. Landing-page optimisation should address message clarity, mobile usability and the steps needed to contact your business." },
    ],
    links: [
      { href: "/services/web-development", label: "Build landing pages for your campaigns", detail: "Explore website development for the experience after the ad click." },
      { href: "/services/seo", label: "Plan organic search alongside paid campaigns", detail: "Separate ongoing search visibility work from advertising spend." },
    ],
  },
} satisfies Record<string, ServiceContent>;

export type ServiceSlug = keyof typeof SERVICE_CONTENT;
