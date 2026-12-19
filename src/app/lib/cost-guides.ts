import { ADDITION_HOURS, PROJECT_HOURS, freelancePrice, priceHours, type Currency, type Hours } from "./estimate/pricing";
import { formatRange } from "./estimate/format";

/*
 * Cost guides at /cost/[slug]: one page per search people make before hiring
 * ("website development cost in india", "saas mvp development cost", ...).
 *
 * Prices aren't typed in. Each option gives the hours it takes, and the page
 * prices them at my rates from lib/estimate/pricing.ts, so a guide always
 * quotes what the estimator would. Running costs, comparisons, examples and
 * FAQs are text to edit here.
 *
 * DRAFTS: a guide with `draft: true` can be opened at its address to check it,
 * but is kept out of search (noindex), the sitemap and every link on the site,
 * and shows a "draft" note. Set `draft: false` to publish it.
 *
 * The worked examples are real projects (each links its case study), except
 * the migration guide's, which is labelled as an illustration. Their hours
 * and weeks are estimates from each project's scope. Running costs are public
 * prices as of December 2026 (Shopify India, Razorpay, Stripe); recheck them
 * when the guide's `updated` date changes.
 */

export type CostOption = {
  name: string;
  includes: string;
  hours: Hours;
  // Build time, in weeks.
  weeks: Hours;
};

export type CostGuide = {
  slug: string;
  draft: boolean;
  // ISO date, shown as "Updated" and given to search engines.
  updated: string;
  // The label above the title, and on the share image.
  type: string;
  title: string;
  // The page's title in search results (the site name is added after it).
  seoTitle: string;
  // Meta description (keep it under ~160 characters).
  description: string;
  // The answer, in the first lines of the page. {range} is the full price
  // range; {1}, {2}, {3} are the options' ranges, in the first currency.
  answer: string;
  // Prices are shown in each, the first being the guide's main market.
  currencies: Currency[];
  options: CostOption[];
  // Optional: how other ways of getting the same thing compare. The title
  // defaults to "Freelancer, agency or DIY".
  comparison?: { title?: string; intro: string; rows: { option: string; price: string; suits: string }[] };
  runningCosts: { item: string; cost: string; note: string }[];
  drivers: { title: string; text: string }[];
  example: { title: string; brief: string; scope: string[]; hours: Hours; weeks: Hours; outcome: string; caseStudy?: string };
  faqs: { question: string; answer: string }[];
  // Answers the estimator starts with when opened from this guide. Values
  // must match the form's options exactly (see CostEstimatorForm).
  estimator: Partial<Record<"project_type" | "project_action" | "technology" | "country", string>>;
  related: string[];
};

// Adds two sets of hours (a project type plus an addition).
const plus = (a: Hours, b: Hours): Hours => [a[0] + b[0], a[1] + b[1]];

// Metro Gold, the worked example in both the WordPress and the Kolkata guides.
const METRO_GOLD_EXAMPLE: CostGuide["example"] = {
  title: "A brand website: Metro Gold",
  brief:
    "One of Kolkata's best-known bakery brands, baking since 2004, needed a site that shows its whole range, tells its story of hygiene and quality, and makes getting in touch easy.",
  scope: [
    "A custom WordPress theme with GSAP animation",
    "Products as their own content type, so every bread and bun has a page and the range grows without code",
    "About, gallery, CSR, media and events, careers and blog sections",
    "reCAPTCHA-protected forms, WhatsApp on every page, Mailjet email and Cloudflare in front",
  ],
  hours: [80, 95],
  weeks: [6, 7],
  outcome: "The team adds products and news themselves, and mobile load time fell from 5.1s to 2.0s.",
  caseStudy: "metro-gold",
};

const ALL_COST_GUIDES: CostGuide[] = [
  /* =========================================================
     WEBSITE DEVELOPMENT COST IN INDIA
  ========================================================= */
  {
    slug: "website-india",
    draft: false,
    updated: "2026-12-15",
    type: "Websites · India",
    title: "Website Development Cost in India",
    seoTitle: "Website Development Cost in India (2026 Price Guide)",
    description:
      "What a website costs in India in 2026: prices in ₹ for portfolio, business and custom-designed sites, running costs, and freelancer vs agency vs DIY.",
    answer:
      "A business website in India costs {2} built from a quality template, or {3} with a custom design. A small portfolio site costs {1}. On top of that, plan for about ₹5,000–₹15,000 a year in domain, hosting and email.",
    currencies: ["INR"],
    options: [
      {
        name: "Portfolio or small site",
        includes: "1–5 pages, a template design, a contact form and basic SEO",
        hours: PROJECT_HOURS.portfolio.hours,
        weeks: [1, 2],
      },
      {
        name: "Business website",
        includes: "6–15 pages on WordPress, starting from a template, with forms, a blog and analytics",
        hours: PROJECT_HOURS.businessTemplate.hours,
        weeks: [2, 4],
      },
      {
        name: "Custom-designed business website",
        includes: "6–15 pages designed around your brand, with custom layouts and light animation",
        hours: PROJECT_HOURS.businessCustom.hours,
        weeks: [4, 7],
      },
    ],
    comparison: {
      intro:
        "The same business website, built four ways. Agency and DIY figures are typical market ranges, not quotes.",
      rows: [
        {
          option: "DIY website builder",
          price: "₹3,000–₹12,000 a year",
          suits: "A simple page while you test an idea, if you have the time to build it",
        },
        {
          option: "Working with me",
          price: formatRange(priceHours(PROJECT_HOURS.businessTemplate.hours, "INR"), "INR"),
          suits: "Most small businesses: one person who designs, builds and supports the site",
        },
        {
          option: "Typical experienced freelancer",
          price: formatRange(freelancePrice(PROJECT_HOURS.businessTemplate.hours, "INR"), "INR"),
          suits: "The same work at common freelance rates in India",
        },
        {
          option: "Agency",
          price: "₹60,000–₹3,00,000",
          suits: "Larger teams that need account management, strategy and a bigger crew",
        },
      ],
    },
    runningCosts: [
      { item: "Domain (.com or .in)", cost: "₹800–₹1,500 a year", note: "Renewal prices are often higher than the first year" },
      { item: "Hosting", cost: "₹3,000–₹12,000 a year", note: "Shared or managed WordPress hosting with daily backups" },
      { item: "Business email", cost: "₹0–₹3,000 a year per mailbox", note: "Free tiers exist; paid plans add storage and support" },
      { item: "SSL certificate", cost: "Free", note: "Included with almost every host" },
      { item: "Updates and support", cost: "₹1,500–₹5,000 a month", note: "Optional: updates, backups checks and small edits" },
    ],
    drivers: [
      { title: "Design", text: "A template is the quickest start; a custom design takes longer but fits your brand exactly." },
      { title: "Number of layouts", text: "Ten pages that share three layouts cost far less than ten different ones." },
      { title: "Features", text: "Booking, payments, multi-language and integrations each add a few hours to a few days." },
      { title: "Content", text: "Having your text and photos ready keeps the project moving; writing them for you adds time." },
      { title: "Timeline", text: "An urgent launch adds 20%, because other work has to move." },
    ],
    example: {
      title: "A school website: The Future Scholars' Academy",
      brief:
        "A CBSE school in Baduria, West Bengal, needed one site for parents choosing a school and for the board's mandatory disclosures, with notices and events kept up to date by the school itself.",
      scope: [
        "A custom WordPress theme in the school's colours, without a page builder",
        "Pages for the school, staff, facilities, curriculum and admissions, with a downloadable brochure",
        "Mandatory disclosure and document pages for CBSE",
        "A notice board, events and careers, with call and enquiry buttons on every page",
      ],
      hours: [60, 70],
      weeks: [4, 5],
      outcome:
        "The school publishes its own notices, events and disclosures, and parents reach admissions in a tap from any page.",
      caseStudy: "the-future-scholars-academy",
    },
    faqs: [
      {
        question: "How much does a basic website cost in India?",
        answer:
          "A basic 1–5 page website costs about {1} with me, plus roughly ₹5,000 a year for a domain and hosting. Website builders are cheaper to start but cost more each year.",
      },
      {
        question: "Why do website prices in India vary so much?",
        answer:
          "Quotes range from ₹5,000 to several lakh because they describe different work: a template with your logo, a custom design, or an agency team with strategy and account management. Compare what's included, not just the price.",
      },
      {
        question: "Are there yearly charges after the website is built?",
        answer:
          "Yes: domain, hosting and email, usually ₹5,000–₹15,000 a year in total. Updates and support are optional and billed monthly.",
      },
      {
        question: "Is putting the site live included?",
        answer:
          "Yes. Every build includes moving the finished site from development to your live hosting or store, with checks after launch, at no extra cost.",
      },
      {
        question: "Is a freelancer cheaper than an agency?",
        answer:
          "Usually, because there's no account manager or team overhead. The trade-off is capacity: one person can take on fewer projects at a time.",
      },
    ],
    estimator: { project_type: "Business Website", technology: "WordPress", country: "India" },
    related: ["website-kolkata", "wordpress-website", "shopify-store"],
  },

  /* =========================================================
     WEBSITE DEVELOPMENT COST IN KOLKATA
  ========================================================= */
  {
    slug: "website-kolkata",
    draft: false,
    updated: "2026-12-17",
    type: "Websites · Kolkata",
    title: "Website Development Cost in Kolkata",
    seoTitle: "Website Development Cost in Kolkata (2026 ₹ Price Guide)",
    description:
      "What a website costs in Kolkata in 2026: prices in ₹ for portfolio, business and custom-designed sites, yearly costs, and freelancer vs agency vs DIY, from a Kolkata developer.",
    answer:
      "A business website in Kolkata costs {2} built from a quality template, or {3} with a custom design. A small portfolio site costs {1}. Domain, hosting and email add about ₹5,000–₹15,000 a year.",
    currencies: ["INR"],
    options: [
      {
        name: "Portfolio or small site",
        includes: "1–5 pages, a template design, a contact form, WhatsApp and Google Maps",
        hours: PROJECT_HOURS.portfolio.hours,
        weeks: [1, 2],
      },
      {
        name: "Business website",
        includes: "6–15 pages on WordPress, starting from a template, with forms, a blog and analytics",
        hours: PROJECT_HOURS.businessTemplate.hours,
        weeks: [2, 4],
      },
      {
        name: "Custom-designed business website",
        includes: "6–15 pages designed around your brand, with custom layouts and light animation",
        hours: PROJECT_HOURS.businessCustom.hours,
        weeks: [4, 7],
      },
    ],
    comparison: {
      title: "Freelancer, agency or DIY in Kolkata",
      intro:
        "The same business website, built four ways. The agency range is from Kolkata agencies' published 2026 rate cards, and the DIY figure is a typical builder plan; neither is a quote.",
      rows: [
        {
          option: "DIY website builder",
          price: "₹3,000–₹12,000 a year",
          suits: "A simple page while you test an idea, if you have the time to build it",
        },
        {
          option: "Working with me",
          price: formatRange(priceHours(PROJECT_HOURS.businessTemplate.hours, "INR"), "INR"),
          suits: "Most small businesses: one person who plans, builds and looks after the site",
        },
        {
          option: "Typical experienced freelancer",
          price: formatRange(freelancePrice(PROJECT_HOURS.businessTemplate.hours, "INR"), "INR"),
          suits: "The same work at common freelance rates in India",
        },
        {
          option: "Kolkata agency",
          price: "₹25,000–₹1,00,000+",
          suits: "Businesses that want a team, account management and marketing under one roof",
        },
      ],
    },
    runningCosts: [
      { item: "Domain (.com or .in)", cost: "₹800–₹1,500 a year", note: "Renewal prices are often higher than the first year" },
      { item: "Hosting", cost: "₹3,000–₹12,000 a year", note: "Shared or managed WordPress hosting with daily backups" },
      { item: "Business email", cost: "₹0–₹3,000 a year per mailbox", note: "Free tiers exist; paid plans add storage and support" },
      { item: "SSL certificate", cost: "Free", note: "Included with almost every host" },
      { item: "Updates and support", cost: "₹1,500–₹5,000 a month", note: "Optional: updates, backups checks and small edits" },
    ],
    drivers: [
      { title: "Design", text: "A template is the quickest start; a custom design takes longer but fits your brand exactly." },
      { title: "Number of layouts", text: "Ten pages that share three layouts cost far less than ten different ones." },
      {
        title: "English and Bengali",
        text: "A site in both languages needs every page twice, a language switch and search tags for each version.",
      },
      { title: "Features", text: "Online orders, booking, payments and integrations each add a few hours to a few days." },
      { title: "Content", text: "Having your text and photos ready keeps the project moving; writing them for you adds time." },
    ],
    example: METRO_GOLD_EXAMPLE,
    faqs: [
      {
        question: "How much does a website cost in Kolkata?",
        answer:
          "A business website costs {2} from a template or {3} with a custom design, and a small portfolio site {1}. Add about ₹5,000–₹15,000 a year for domain, hosting and email.",
      },
      {
        question: "Have you built websites for Kolkata businesses?",
        answer:
          "Yes. I'm based in Kolkata, and two recent West Bengal projects are Metro Gold, one of the city's best-known bakery brands, and The Future Scholars' Academy, a CBSE school in Baduria. Both have case studies on this site.",
      },
      {
        question: "Can my website be in Bengali as well as English?",
        answer: `Yes. A second language usually adds ${formatRange(priceHours(ADDITION_HOURS.multiLanguage.hours, "INR"), "INR")}, for the language switch, the search tags and checking every page in both. You provide or approve the Bengali text.`,
      },
      {
        question: "Is putting the site live included?",
        answer:
          "Yes. Every build includes moving the finished site from development to your live hosting or store, with checks after launch, at no extra cost.",
      },
      {
        question: "Should I hire a freelancer or an agency in Kolkata?",
        answer:
          "For most small business sites, one experienced developer costs less and you talk to the person doing the work. An agency makes sense when you also need ongoing marketing, a large team or several projects at once.",
      },
    ],
    estimator: { project_type: "Business Website", technology: "WordPress", country: "India" },
    related: ["website-india", "wordpress-website", "website-redesign"],
  },

  /* =========================================================
     SHOPIFY STORE COST IN INDIA
  ========================================================= */
  {
    slug: "shopify-store",
    draft: false,
    updated: "2026-12-15",
    type: "E-commerce · Shopify",
    title: "Shopify Store Development Cost in India",
    seoTitle: "Shopify Website Development Cost in India (₹ Price Guide)",
    description:
      "What a Shopify store costs in India: setup and custom build prices in ₹ and $, monthly Shopify, app and payment costs, and what changes the price.",
    answer:
      "Setting up a Shopify store in India costs {1} on a ready-made theme, or {2} for a full store with customised sections and integrations. Add Shopify's monthly plan, apps and payment gateway fees.",
    currencies: ["INR", "USD"],
    options: [
      {
        name: "Store setup",
        includes: "A premium or free theme set up with your brand, up to 50 products, payments and shipping",
        hours: [25, 45],
        weeks: [1, 3],
      },
      {
        name: "Custom store",
        includes: "Customised theme sections, product filters, reviews, WhatsApp and email marketing integrations",
        hours: PROJECT_HOURS.ecommerce.hours,
        weeks: [3, 6],
      },
      {
        name: "Store with custom features",
        includes: "Custom sections or a small app, subscriptions or B2B pricing, and data moved from your old store",
        hours: plus(PROJECT_HOURS.ecommerce.hours, ADDITION_HOURS.contentMigration.hours),
        weeks: [5, 9],
      },
    ],
    runningCosts: [
      { item: "Shopify plan", cost: "₹1,499–₹5,599 a month, plus GST", note: "Basic to Grow, billed yearly (₹1,994–₹7,447 billed monthly). Check Shopify's India pricing for today's rates" },
      { item: "Payment gateway", cost: "About 2% per order, plus GST", note: "Razorpay's standard rate; PayU and others are similar" },
      { item: "Shopify's gateway fee", cost: "2% on Basic, 1% on Grow", note: "Shopify Payments isn't available in India, so Shopify adds this on top. Cash on delivery is exempt" },
      { item: "Apps", cost: "₹0–₹5,000 a month", note: "Reviews, WhatsApp, subscriptions; many have free plans" },
      { item: "Premium theme", cost: "$0–$400 once", note: "Free themes work well for many stores" },
      { item: "Domain", cost: "₹800–₹1,500 a year", note: "Bought through Shopify or any registrar" },
    ],
    drivers: [
      { title: "Theme or custom sections", text: "A configured theme is fastest; custom sections let you design pages Shopify's themes can't." },
      { title: "Catalogue size", text: "Ten products are quick to add; hundreds need an import, variants and clean collections." },
      { title: "Integrations", text: "Shipping (Shiprocket, Delhivery), WhatsApp, accounting and marketing tools each add time." },
      { title: "Moving from another platform", text: "Products, customers and orders from WooCommerce or another store need importing and checking." },
    ],
    example: {
      title: "A store with a B2B side: Nivshakti Bioenergy",
      brief:
        "A maker of bio-organic farm inputs since 2003 needed one store for two buyers: farmers ordering for their crops, and dealers and brands asking for bulk prices and manufacturing.",
      scope: [
        "A custom Liquid theme with scroll animation",
        "Product pages that answer a farmer's questions: what it is, what it does, when and on which crops",
        "Bulk-price enquiries on every product, plus B2B and careers pages with their own forms",
        "Cash on delivery, and a wishlist built into the theme instead of a paid app",
      ],
      hours: [100, 130],
      weeks: [6, 8],
      outcome: "Farmers order online, dealers and partners enquire separately, and mobile load time fell from 3.9s to 1.8s.",
      caseStudy: "nivshakti",
    },
    faqs: [
      {
        question: "How much does it cost to start a Shopify store in India?",
        answer:
          "A professionally set up store costs {1} with me, plus Shopify's monthly plan and a payment gateway. Doing it yourself costs only the plan, but takes time to get right.",
      },
      {
        question: "Does Shopify charge extra transaction fees in India?",
        answer:
          "Yes. Shopify Payments isn't available in India, so you use a gateway such as Razorpay, and Shopify adds its own fee on top: 2% of each order on Basic, 1% on Grow and 0.6% on Advanced at the time of writing. Cash on delivery orders don't attract it.",
      },
      {
        question: "How much does Shopify theme customisation cost?",
        answer:
          "Small changes such as colours, fonts and section order take a few hours. A new custom section usually takes 4–12 hours, depending on how interactive it is.",
      },
      {
        question: "Is putting the site live included?",
        answer:
          "Yes. Every build includes moving the finished site from development to your live hosting or store, with checks after launch, at no extra cost.",
      },
      {
        question: "Shopify or WooCommerce: which is cheaper?",
        answer:
          "WooCommerce has no monthly platform fee but needs hosting, updates and more upkeep. Shopify costs more each month and less in maintenance.",
      },
    ],
    estimator: { project_type: "E-commerce", technology: "Shopify", country: "India" },
    related: ["ecommerce-website-india", "wordpress-to-shopify-migration", "website-india"],
  },

  /* =========================================================
     WORDPRESS WEBSITE COST IN INDIA
  ========================================================= */
  {
    slug: "wordpress-website",
    draft: false,
    updated: "2026-12-15",
    type: "Websites · WordPress",
    title: "WordPress Website Cost in India",
    seoTitle: "WordPress Website Cost in India: Theme, Custom & Headless",
    description:
      "What a WordPress website costs in India: theme, custom block theme and headless builds compared in ₹ and $, with hosting and maintenance costs.",
    answer:
      "A WordPress website in India costs {1} on a ready-made theme, {2} with a custom block theme, or {3} as a headless site with a Next.js front end. Hosting adds ₹3,000–₹12,000 a year.",
    currencies: ["INR", "USD"],
    options: [
      {
        name: "Ready-made theme",
        includes: "A quality theme set up with your brand and content, 6–15 pages, forms and SEO",
        hours: PROJECT_HOURS.businessTemplate.hours,
        weeks: [2, 4],
      },
      {
        name: "Custom block theme",
        includes: "A theme designed for your brand, with custom blocks your team can edit safely",
        hours: PROJECT_HOURS.businessCustom.hours,
        weeks: [4, 7],
      },
      {
        name: "Headless WordPress",
        includes: "WordPress for editing, a Next.js front end for speed, SEO and instant updates",
        hours: [90, 160],
        weeks: [6, 10],
      },
    ],
    runningCosts: [
      { item: "WordPress hosting", cost: "₹3,000–₹12,000 a year", note: "Managed hosting handles updates and backups" },
      { item: "Premium plugins", cost: "₹0–₹15,000 a year", note: "Forms, SEO or backups; free versions are often enough" },
      { item: "Premium theme", cost: "₹0–₹5,000 once", note: "Not needed for a custom theme" },
      { item: "Front-end hosting (headless only)", cost: "₹0–₹1,800 a month", note: "Netlify or Vercel; free tiers suit most small sites" },
      { item: "Updates and support", cost: "₹1,500–₹5,000 a month", note: "Optional: core, theme and plugin updates and checks" },
    ],
    drivers: [
      { title: "Theme approach", text: "A ready-made theme is quickest; a custom block theme is faster and easier to edit in the long run." },
      { title: "Plugins vs custom code", text: "A good plugin often saves days; custom code makes sense when no plugin fits cleanly." },
      { title: "Content editing", text: "Custom blocks and fields let your team edit without breaking the design." },
      { title: "Headless", text: "A separate front end costs more to build but loads faster and is harder to break." },
    ],
    example: METRO_GOLD_EXAMPLE,
    faqs: [
      {
        question: "Is WordPress free?",
        answer:
          "The software is free. You pay for hosting, a domain, any premium theme or plugins, and the time to build and look after the site.",
      },
      {
        question: "How much does WordPress maintenance cost in India?",
        answer:
          "Typically ₹1,500–₹5,000 a month for updates, backups checks and small edits. Managed hosting covers part of this.",
      },
      {
        question: "What is headless WordPress, and is it worth it?",
        answer:
          "WordPress stays as the editor, and a separate Next.js site shows the pages. It's worth it when speed, security or a custom front end matter more than plugin-based features.",
      },
      {
        question: "Is putting the site live included?",
        answer:
          "Yes. Every build includes moving the finished site from development to your live hosting or store, with checks after launch, at no extra cost.",
      },
      {
        question: "How long does it take to build a WordPress website?",
        answer: "Two to four weeks on a theme, four to seven for a custom design, mostly depending on how quickly content is ready.",
      },
    ],
    estimator: { project_type: "Business Website", technology: "WordPress", country: "India" },
    related: ["headless-wordpress", "membership-website", "website-india"],
  },

  /* =========================================================
     SAAS MVP DEVELOPMENT COST
  ========================================================= */
  {
    slug: "saas-mvp",
    draft: false,
    updated: "2026-12-15",
    type: "Web apps · Next.js",
    title: "SaaS MVP Development Cost",
    seoTitle: "SaaS MVP Development Cost: Next.js Build Prices & Timeline",
    description:
      "What a SaaS MVP costs to build with Next.js: prices by scope, timelines, monthly service costs and how to keep the first version lean.",
    answer:
      "A SaaS MVP built with Next.js costs {2} for a core product with accounts, billing and a dashboard, or {1} for a lean first version to test the idea. AI features take it to {3}.",
    currencies: ["USD", "INR"],
    options: [
      {
        name: "Lean first version",
        includes: "One core workflow, sign-in, a simple dashboard and payments through Stripe Checkout",
        hours: [70, 140],
        weeks: [3, 6],
      },
      {
        name: "Core MVP",
        includes: "Accounts and teams, billing, an admin area, emails and the main product features",
        hours: PROJECT_HOURS.saas.hours,
        weeks: [6, 14],
      },
      {
        name: "MVP with AI features",
        includes: "The core MVP plus AI features such as summaries, search or assistants built on an LLM API",
        hours: plus(PROJECT_HOURS.saas.hours, ADDITION_HOURS.ai.hours),
        weeks: [7, 16],
      },
    ],
    runningCosts: [
      { item: "Hosting", cost: "$0–$20 a month", note: "Vercel or Netlify; free tiers cover early users" },
      { item: "Database", cost: "$0–$25 a month", note: "Managed Postgres or MySQL, such as Neon or Supabase" },
      { item: "Sign-in", cost: "$0–$25 a month", note: "Built in, or a service such as Clerk" },
      { item: "Email", cost: "$0–$20 a month", note: "Transactional email for sign-ups and receipts" },
      { item: "Payments", cost: "2.9% + 30¢ per card payment", note: "Stripe's standard US rate; international cards and currency conversion cost more" },
      { item: "AI API usage", cost: "Varies with use", note: "Often a few cents per user per day; cache and cap it" },
    ],
    drivers: [
      { title: "Number of workflows", text: "Each distinct thing a user can do adds screens, logic and tests. Start with the one that proves the idea." },
      { title: "Roles and permissions", text: "Teams, invitations and admin roles add a lot; single-user accounts are much simpler." },
      { title: "Billing", text: "Stripe Checkout is quick; usage-based or seat-based billing takes longer." },
      { title: "Integrations", text: "Each external API adds 4–15 hours, more when it has to sync both ways." },
      { title: "AI features", text: "Calling an LLM is quick; making the results reliable, safe and affordable is the work." },
    ],
    example: {
      title: "A website audit tool: StudioLNC",
      brief:
        "The first product of the studio I founded: paste a URL and get a report on a website's performance, accessibility, SEO, security, and UX and conversion, in a few minutes.",
      scope: [
        "A crawler that checks any site, whether it runs on WordPress, Shopify, Next.js or a custom CMS",
        "Reports with a health score, the top issues and how to fix each one",
        "Shareable reports that can be re-scanned to track progress",
        "The StudioLNC website, in Next.js on Netlify",
      ],
      hours: [200, 260],
      weeks: [10, 12],
      outcome: "Live and free to use at studiolnc.dev, with more tools being built on the same base.",
      caseStudy: "studiolnc",
    },
    faqs: [
      {
        question: "How much does it cost to build a SaaS MVP?",
        answer:
          "With me, {2} for a core MVP, or {1} for a leaner first version. Agencies typically quote several times more for the same scope, mostly for team overhead.",
      },
      {
        question: "How long does an MVP take to build?",
        answer: "Three to six weeks for a lean first version and six to fourteen for a core MVP, depending on scope and how quickly decisions are made.",
      },
      {
        question: "Why Next.js for a SaaS MVP?",
        answer:
          "One codebase covers the marketing site, the app and the API, it deploys easily, and it's widely known, so you can hire for it later.",
      },
      {
        question: "Do I own the code?",
        answer: "Yes. The code lives in your repository and accounts are set up in your name from the start.",
      },
    ],
    estimator: { project_type: "SaaS / Web Application", technology: "Next.js / React" },
    related: ["marketplace-mvp", "nextjs-website", "headless-wordpress"],
  },

  /* =========================================================
     HEADLESS WORDPRESS DEVELOPMENT COST
  ========================================================= */
  {
    slug: "headless-wordpress",
    draft: false,
    updated: "2026-12-15",
    type: "WordPress · Next.js",
    title: "Headless WordPress Development Cost",
    seoTitle: "Headless WordPress Development Cost (Next.js) in 2026",
    description:
      "What a headless WordPress site with a Next.js front end costs: prices by scope, hosting, and when headless is worth it over a regular theme.",
    answer:
      "A headless WordPress site with a Next.js front end costs {2} for a typical business site, from {1} for a blog on your existing WordPress, and {3} for a large or multilingual site.",
    currencies: ["USD", "INR"],
    options: [
      {
        name: "Headless blog",
        includes: "A Next.js front end for an existing WordPress blog: posts, categories, search and SEO",
        hours: [50, 90],
        weeks: [3, 5],
      },
      {
        name: "Headless business site",
        includes: "Custom design, custom post types, forms, instant updates on publish and structured data",
        hours: [90, 160],
        weeks: [6, 10],
      },
      {
        name: "Large or multilingual site",
        includes: "A headless business site plus multiple languages, many content types and a content move",
        hours: plus(plus([90, 160], ADDITION_HOURS.multiLanguage.hours), ADDITION_HOURS.contentMigration.hours),
        weeks: [8, 14],
      },
    ],
    runningCosts: [
      { item: "WordPress hosting", cost: "$5–$30 a month", note: "WordPress only serves the editor and API, so small plans work" },
      { item: "Front-end hosting", cost: "$0–$20 a month", note: "Netlify or Vercel" },
      { item: "Forms and email", cost: "$0–$15 a month", note: "Transactional email for form notifications" },
      { item: "Updates and support", cost: "Optional, monthly", note: "WordPress and Next.js updates, and checks after each" },
    ],
    drivers: [
      { title: "Content model", text: "Each custom post type and field group needs an API shape and a template." },
      { title: "Preview and editing", text: "Live previews and instant updates on publish add time but keep editors happy." },
      { title: "Plugins that output HTML", text: "Plugins built for themes (sliders, page builders) need replacing in a headless site." },
      { title: "Languages", text: "Multilingual content adds routing, translations and SEO tags for every language." },
    ],
    example: {
      title: "pradipta.online (this website)",
      brief: "A headless WordPress site with a Next.js front end, built from my free Headless WordPress Starter.",
      scope: ["WordPress for posts, case studies, comics and form records", "A Next.js 16 front end on Netlify", "Pages that refresh themselves after each edit", "An AI cost estimator and consultation booking"],
      hours: [120, 160],
      weeks: [6, 8],
      outcome:
        "Everything is edited in WordPress and appears on the site within minutes, while WordPress itself stays private behind a locked REST API.",
    },
    faqs: [
      {
        question: "Is headless WordPress more expensive?",
        answer:
          "It costs more to build, usually 50–100% more than a theme, because there are two parts. Running costs are similar, and security and speed are better.",
      },
      {
        question: "When is headless WordPress worth it?",
        answer:
          "When speed, search performance or a custom front end matter, or when the content also feeds an app. For a simple brochure site, a good block theme is usually enough.",
      },
      {
        question: "Can my team still use the WordPress editor?",
        answer: "Yes. Editors keep using WordPress exactly as before; only the public website changes.",
      },
      {
        question: "Do you have a starter for headless WordPress?",
        answer: "Yes, my free Headless WordPress Starter is the foundation I build these sites on.",
      },
    ],
    estimator: { project_type: "Business Website", technology: "Next.js / React" },
    related: ["wordpress-website", "nextjs-website", "saas-mvp"],
  },

  /* =========================================================
     WORDPRESS TO SHOPIFY MIGRATION COST
  ========================================================= */
  {
    slug: "wordpress-to-shopify-migration",
    draft: false,
    updated: "2026-12-15",
    type: "E-commerce · Migration",
    title: "WordPress to Shopify Migration Cost",
    seoTitle: "WordPress (WooCommerce) to Shopify Migration Cost",
    description:
      "What it costs to move a WooCommerce store to Shopify: prices by store size in ₹ and $, what gets moved, and how to keep your search rankings.",
    answer:
      "Moving a WooCommerce store to Shopify costs {1} for a small catalogue on a ready-made theme, {2} for a typical store, and {3} for large catalogues with customers, orders and a custom theme.",
    currencies: ["INR", "USD"],
    options: [
      {
        name: "Small store",
        includes: "Up to 100 products and pages moved, a theme set up, redirects and payments",
        hours: [30, 50],
        weeks: [2, 3],
      },
      {
        name: "Typical store",
        includes: "Up to 1,000 products with variants, customers, a customised theme and integrations",
        hours: plus([45, 80], ADDITION_HOURS.contentMigration.hours),
        weeks: [3, 6],
      },
      {
        name: "Large store",
        includes: "Thousands of products, order history, custom sections and careful SEO checks",
        hours: plus(PROJECT_HOURS.ecommerce.hours, [30, 60]),
        weeks: [6, 10],
      },
    ],
    runningCosts: [
      { item: "Shopify plan", cost: "₹1,499–₹5,599 a month, plus GST", note: "Basic to Grow, billed yearly; replaces your WordPress hosting" },
      { item: "Apps", cost: "₹0–₹5,000 a month", note: "Often replacing WooCommerce plugins you paid for yearly" },
      { item: "Migration app (optional)", cost: "$0–$200 once", note: "For large catalogues and order history" },
      { item: "Payment gateway", cost: "About 2% per order, plus GST", note: "As before, plus Shopify's 2% (Basic) or 1% (Grow) fee on outside gateways; cash on delivery is exempt" },
    ],
    drivers: [
      { title: "Catalogue size and variants", text: "Clean data moves quickly; messy variants and attributes need tidying first." },
      { title: "Customer accounts and orders", text: "Moving history is optional; customers also have to reset their passwords." },
      { title: "SEO and redirects", text: "Every old product and category URL needs a redirect to keep rankings and links." },
      { title: "Custom WooCommerce features", text: "Anything built in custom code needs a Shopify app or a custom section." },
    ],
    example: {
      title: "A typical mid-sized migration (illustration)",
      brief:
        "Not a past project: this is the scope most mid-sized WooCommerce stores bring, and what it costs to move one.",
      scope: ["About 400 products with variants", "About 2,000 customers", "500+ old URLs redirected", "A Shopify theme customised to match the old design"],
      hours: [70, 90],
      weeks: [4, 5],
      outcome: "What you'd get: the same catalogue and customers on Shopify, with every old address redirected so search rankings carry over.",
    },
    faqs: [
      {
        question: "Will I lose my Google rankings when moving to Shopify?",
        answer:
          "Not if every old URL is redirected to its new address and titles and descriptions are carried over. A short dip while Google recrawls is normal.",
      },
      {
        question: "Can I move customers and orders?",
        answer: "Yes. Customers move with their details, but have to set a new password. Order history can be moved with a migration app.",
      },
      {
        question: "Is Shopify cheaper to run than WooCommerce?",
        answer:
          "Often similar in total: Shopify costs more each month, but replaces hosting, many paid plugins and much of the maintenance.",
      },
      {
        question: "How long does a migration take?",
        answer: "Two to three weeks for a small store, and up to ten for large catalogues with custom features.",
      },
    ],
    estimator: { project_type: "E-commerce", project_action: "Moving from another platform", technology: "Shopify" },
    related: ["shopify-store", "ecommerce-website-india", "wordpress-website"],
  },
  /* =========================================================
     E-COMMERCE WEBSITE COST IN INDIA
  ========================================================= */
  {
    slug: "ecommerce-website-india",
    draft: false,
    updated: "2026-12-15",
    type: "E-commerce · India",
    title: "E-commerce Website Cost in India",
    seoTitle: "E-commerce Website Cost in India: Shopify vs WooCommerce (₹)",
    description:
      "What an online store costs in India in 2026: Shopify and WooCommerce build prices in ₹ and $, monthly fees, payment gateway charges and what changes the price.",
    answer:
      "An online store in India costs {1} to set up on Shopify with a ready-made theme, {2} for a full store on Shopify or WooCommerce, and {3} with custom features such as B2B pricing or subscriptions. Then add the platform, gateway and app fees.",
    currencies: ["INR", "USD"],
    options: [
      {
        name: "Shopify store setup",
        includes: "A ready-made theme set up with your brand, up to 50 products, payments and shipping",
        hours: [25, 45],
        weeks: [1, 3],
      },
      {
        name: "Full store, Shopify or WooCommerce",
        includes: "Customised theme, product filters, reviews, shipping and marketing integrations",
        hours: PROJECT_HOURS.ecommerce.hours,
        weeks: [3, 6],
      },
      {
        name: "Store with custom features",
        includes: "B2B or bulk pricing, subscriptions, custom sections and data moved from an old store",
        hours: plus(PROJECT_HOURS.ecommerce.hours, ADDITION_HOURS.contentMigration.hours),
        weeks: [5, 9],
      },
    ],
    comparison: {
      title: "Shopify or WooCommerce",
      intro: "The two platforms most Indian stores choose between, side by side.",
      rows: [
        {
          option: "Shopify",
          price: "₹1,499–₹5,599 a month, plus GST, and gateway fees",
          suits: "Stores that want reliable checkout and no server to look after",
        },
        {
          option: "WooCommerce (WordPress)",
          price: "₹3,000–₹12,000 a year in hosting, plus paid extensions",
          suits: "Stores that need WordPress's flexibility or already run their content there",
        },
      ],
    },
    runningCosts: [
      { item: "Shopify plan (Shopify only)", cost: "₹1,499–₹5,599 a month, plus GST", note: "Basic to Grow, billed yearly; check Shopify's India pricing for today's rates" },
      { item: "Hosting (WooCommerce only)", cost: "₹3,000–₹12,000 a year", note: "A store needs better hosting than a brochure site" },
      { item: "Payment gateway", cost: "About 2% per order, plus GST", note: "Razorpay's standard rate. On Shopify, add Shopify's 2% (Basic) or 1% (Grow) fee; cash on delivery is exempt" },
      { item: "Apps or extensions", cost: "₹0–₹5,000 a month", note: "Reviews, WhatsApp, subscriptions; many have free plans" },
      { item: "Domain", cost: "₹800–₹1,500 a year", note: "Any registrar" },
    ],
    drivers: [
      { title: "Platform", text: "Shopify costs more each month and less to look after; WooCommerce is the reverse." },
      { title: "Catalogue", text: "Ten products are quick to add; hundreds need an import, variants and clean collections." },
      { title: "Buyers", text: "Selling to businesses as well as shoppers adds bulk pricing, enquiry forms or a separate B2B area." },
      { title: "Integrations", text: "Shipping (Shiprocket, Delhivery), WhatsApp, accounting and marketing tools each add time." },
      { title: "Timeline", text: "An urgent launch adds 20%, because other work has to move." },
    ],
    example: {
      title: "A store for farmers and dealers: Nivshakti Bioenergy",
      brief:
        "A maker of bio-organic farm inputs needed to sell to farmers online and take bulk and manufacturing enquiries from dealers and brands, from the same store.",
      scope: [
        "Shopify with a custom Liquid theme",
        "Product pages written around a farmer's questions",
        "Bulk-price enquiries on every product, and B2B and careers pages",
        "Cash on delivery, and a wishlist without a paid app",
      ],
      hours: [100, 130],
      weeks: [6, 8],
      outcome: "Retail orders and B2B enquiries arrive separately, and mobile load time fell from 3.9s to 1.8s.",
      caseStudy: "nivshakti",
    },
    faqs: [
      {
        question: "How much does an e-commerce website cost in India?",
        answer:
          "With me, {2} for a full store on Shopify or WooCommerce, or {1} for a Shopify store on a ready-made theme. Add the platform's monthly fee (Shopify) or hosting (WooCommerce), and your payment gateway's charges.",
      },
      {
        question: "Shopify or WooCommerce for a store in India?",
        answer:
          "Shopify if you want to sell without looking after a server; WooCommerce if you need WordPress's flexibility or already have a WordPress site. Shopify adds its own fee on outside payment gateways in India, which matters at high volumes.",
      },
      {
        question: "Can I take cash on delivery?",
        answer: "Yes, on both. On Shopify, cash on delivery orders don't attract Shopify's extra gateway fee.",
      },
      {
        question: "Is putting the site live included?",
        answer:
          "Yes. Every build includes moving the finished store from development to your live store or hosting, with checks after launch, at no extra cost.",
      },
    ],
    estimator: { project_type: "E-commerce", country: "India" },
    related: ["shopify-store", "wordpress-to-shopify-migration"],
  },

  /* =========================================================
     NEXT.JS WEBSITE DEVELOPMENT COST
  ========================================================= */
  {
    slug: "nextjs-website",
    draft: false,
    updated: "2026-12-15",
    type: "Websites · Next.js",
    title: "Next.js Website Development Cost",
    seoTitle: "Next.js Website Development Cost: Prices, Hosting & Timeline",
    description:
      "What a Next.js website costs to build in 2026: prices by scope in $ and ₹, hosting and CMS costs, and when Next.js is worth it over WordPress.",
    answer:
      "A Next.js website costs {1} for a small site or landing pages, {2} for a company website with content your team can edit, and {3} when it also needs app features such as accounts or a dashboard.",
    currencies: ["USD", "INR"],
    options: [
      {
        name: "Small site or landing pages",
        includes: "Up to 5 pages, a custom design, forms, SEO and fast hosting",
        hours: [30, 60],
        weeks: [2, 4],
      },
      {
        name: "Company website with a CMS",
        includes: "6–15 pages, content edited in WordPress or another CMS, structured data and share images",
        hours: [80, 140],
        weeks: [5, 9],
      },
      {
        name: "Website with app features",
        includes: "A company website plus sign-in, a dashboard or tools your visitors use",
        hours: plus([80, 140], [60, 120]),
        weeks: [8, 14],
      },
    ],
    runningCosts: [
      { item: "Hosting", cost: "$0–$20 a month", note: "Netlify or Vercel; free tiers suit most small sites" },
      { item: "CMS", cost: "$0–$30 a month", note: "WordPress hosting for a headless setup, or a hosted CMS's free tier" },
      { item: "Forms and email", cost: "$0–$15 a month", note: "Transactional email for form notifications" },
      { item: "Domain", cost: "$10–$20 a year", note: "Any registrar" },
    ],
    drivers: [
      { title: "Content editing", text: "A site you edit in code is cheapest; one your team edits in a CMS needs the CMS wired in." },
      { title: "Number of layouts", text: "Pages that share a few layouts cost far less than pages that are each different." },
      { title: "App features", text: "Sign-in, dashboards and tools are application work, priced more like a web app than a website." },
      { title: "Animation", text: "Scroll effects and transitions add polish and hours; keep them where they help." },
    ],
    example: {
      title: "A studio website and tool: StudioLNC",
      brief:
        "The web development studio I founded needed a website and its first product, a free website audit that anyone can run on their own site.",
      scope: [
        "The StudioLNC website, in Next.js on Netlify",
        "A website audit covering performance, accessibility, SEO, security, and UX",
        "Reports with a health score, the top issues and how to fix each one",
        "Shareable reports that can be re-scanned",
      ],
      hours: [200, 260],
      weeks: [10, 12],
      outcome: "Live and free to use at studiolnc.dev, with more tools being built on the same base.",
      caseStudy: "studiolnc",
    },
    faqs: [
      {
        question: "How much does a Next.js website cost?",
        answer:
          "With me, {2} for a company website your team can edit, or {1} for a small site. Hosting is often free at first on Netlify or Vercel.",
      },
      {
        question: "Is Next.js more expensive than WordPress?",
        answer:
          "Usually a little, because the front end is built from scratch. It pays off when speed, search performance or app-like features matter; for a simple brochure site, WordPress is often enough.",
      },
      {
        question: "Can my team edit a Next.js website?",
        answer:
          "Yes, when it's connected to a CMS. Headless WordPress is a common choice: your team edits in WordPress, and the Next.js site shows the pages.",
      },
      {
        question: "Is putting the site live included?",
        answer:
          "Yes. Every build includes moving the finished site from development to your live hosting, with checks after launch, at no extra cost.",
      },
    ],
    estimator: { project_type: "Business Website", technology: "Next.js / React" },
    related: ["headless-wordpress", "saas-mvp"],
  },

  /* =========================================================
     MEMBERSHIP WEBSITE COST
  ========================================================= */
  {
    slug: "membership-website",
    draft: false,
    updated: "2026-12-15",
    type: "Websites · Membership",
    title: "Membership Website Cost",
    seoTitle: "Membership Website Cost: WordPress Prices in ₹ and $",
    description:
      "What a membership website costs to build on WordPress: members-only content, registration and approvals, paid plans and communities, with running costs.",
    answer:
      "A membership website on WordPress costs {1} for members-only content, {2} with registration, approvals and paid plans, and {3} for a community with profiles and discussions.",
    currencies: ["INR", "USD"],
    options: [
      {
        name: "Members-only content",
        includes: "Sign-up and login, pages and posts locked to members, and a simple account page",
        hours: [40, 70],
        weeks: [2, 4],
      },
      {
        name: "Registration, approvals and plans",
        includes: "Application or approval steps, membership levels, payments and member emails",
        hours: PROJECT_HOURS.membership.hours,
        weeks: [4, 8],
      },
      {
        name: "Community",
        includes: "Everything above, plus member profiles, a directory and discussions",
        hours: plus(PROJECT_HOURS.membership.hours, [30, 60]),
        weeks: [6, 11],
      },
    ],
    runningCosts: [
      { item: "Hosting", cost: "₹6,000–₹18,000 a year", note: "Logged-in members can't be served from a simple cache, so better hosting pays off" },
      { item: "Membership plugins", cost: "₹0–₹20,000 a year", note: "Registration, membership and community plugins; free versions cover simple sites" },
      { item: "Payment gateway", cost: "About 2% per payment, plus GST", note: "Razorpay's standard rate in India; Stripe abroad" },
      { item: "Email", cost: "₹0–₹2,000 a month", note: "Sign-up, approval and renewal emails at volume" },
    ],
    drivers: [
      { title: "Who gets in", text: "Open sign-up is simplest; applications, reviews and approvals add steps and emails." },
      { title: "Paid plans", text: "Free membership is quick; levels, renewals and payment failures take longer." },
      { title: "Community features", text: "Profiles, directories and discussions need moderation tools as well as pages." },
      { title: "Privacy", text: "Member data and members-only files must stay private; that shapes hosting and setup." },
    ],
    example: {
      title: "An application-only community: Novus Formulata",
      brief:
        "A private wellness ecosystem where visitors don't simply sign up: they learn about it, verify it, and then apply for access, which the team reviews.",
      scope: [
        "WordPress with an Elementor Pro build",
        "Member registration with an access review before approval",
        "Verification and transparency pages that come before the application",
        "A route through the site that leads every visitor to learn, verify and then apply",
      ],
      hours: [70, 90],
      weeks: [5, 6],
      outcome: "Every applicant arrives having read what Novus is and how to verify it, and the team approves each one.",
      caseStudy: "novus-formulata",
    },
    faqs: [
      {
        question: "How much does a membership website cost?",
        answer:
          "With me, {2} for a site with registration, approvals and paid plans, or {1} for simple members-only content. Add better hosting and any paid membership plugins.",
      },
      {
        question: "Can members pay for their membership?",
        answer:
          "Yes: one-off or recurring, through Razorpay in India or Stripe abroad. Renewals, failed payments and cancellations are part of the setup.",
      },
      {
        question: "Can I approve members before they get access?",
        answer: "Yes. Registrations can wait for your review, with an email to the member when you approve or decline them.",
      },
      {
        question: "Is putting the site live included?",
        answer:
          "Yes. Every build includes moving the finished site from development to your live hosting, with checks after launch, at no extra cost.",
      },
    ],
    estimator: { project_type: "Membership / Community", technology: "WordPress" },
    related: ["wordpress-website", "website-india"],
  },

  /* =========================================================
     WEBSITE REDESIGN COST IN INDIA
  ========================================================= */
  {
    slug: "website-redesign",
    draft: false,
    updated: "2026-12-15",
    type: "Websites · Redesign",
    title: "Website Redesign Cost in India",
    seoTitle: "Website Redesign Cost in India (2026): Refresh vs Rebuild",
    description:
      "What a website redesign costs in India: a refresh, a full redesign or a redesign on a new platform, in ₹ and $, and how to keep your search rankings.",
    answer:
      "Redesigning a website in India costs {1} for a refresh on your current platform, {2} for a full redesign with your content moved across, and {3} when it also moves to a new platform.",
    currencies: ["INR", "USD"],
    options: [
      {
        name: "Refresh",
        includes: "A new look on your current platform and theme, with your existing pages and content",
        hours: PROJECT_HOURS.businessTemplate.hours,
        weeks: [2, 4],
      },
      {
        name: "Full redesign",
        includes: "A custom design, a better page structure and your content moved and tidied",
        hours: plus(PROJECT_HOURS.businessCustom.hours, ADDITION_HOURS.contentMigration.hours),
        weeks: [5, 9],
      },
      {
        name: "Redesign on a new platform",
        includes: "A full redesign moved to WordPress, Shopify or Next.js, with every old URL redirected",
        hours: plus(plus(PROJECT_HOURS.businessCustom.hours, ADDITION_HOURS.contentMigration.hours), [10, 20]),
        weeks: [6, 10],
      },
    ],
    runningCosts: [
      { item: "Domain", cost: "No change", note: "You keep your domain" },
      { item: "Hosting", cost: "₹3,000–₹12,000 a year", note: "Often the same host; a redesign is a good time to check it's fast enough" },
      { item: "Premium theme or plugins", cost: "₹0–₹15,000 a year", note: "Only if the new design needs them" },
      { item: "Business email", cost: "No change", note: "Email isn't affected by a redesign" },
    ],
    drivers: [
      { title: "Refresh or rebuild", text: "A new look on the same structure is quick; rethinking pages and navigation takes longer and does more." },
      { title: "Content", text: "Moving pages as they are is quick; rewriting or merging them adds time." },
      { title: "Platform change", text: "Moving platform adds a content move and a redirect for every old address." },
      { title: "Search rankings", text: "Keeping URLs, titles and redirects right protects the traffic you already have." },
    ],
    example: {
      title: "A typical business website redesign (illustration)",
      brief:
        "Not a past project: the scope most small businesses bring when an old site no longer reflects the business.",
      scope: [
        "A custom design for 12 pages, with a simpler menu",
        "Content moved across and tidied, with old pages merged",
        "Every old URL redirected to its new address",
        "Speed and SEO checks before and after launch",
      ],
      hours: [70, 90],
      weeks: [5, 7],
      outcome: "What you'd get: a site that matches the business today, without losing the search rankings the old one earned.",
    },
    faqs: [
      {
        question: "How much does a website redesign cost in India?",
        answer:
          "With me, {2} for a full redesign with your content moved across, or {1} for a refresh on your current platform.",
      },
      {
        question: "Will a redesign hurt my Google rankings?",
        answer:
          "Not if every old URL is kept or redirected, and titles and descriptions carry over. A short dip while Google recrawls is normal.",
      },
      {
        question: "Should I redesign or rebuild?",
        answer:
          "If the site is slow, hard to edit or on a platform you've outgrown, rebuild. If it works but looks dated, a refresh is often enough. I'll tell you which on a free call.",
      },
      {
        question: "Is putting the site live included?",
        answer:
          "Yes. Every build includes moving the finished site from development to your live hosting, with checks after launch, at no extra cost.",
      },
    ],
    estimator: { project_type: "Business Website", project_action: "Redesigning an existing website", country: "India" },
    related: ["website-india", "wordpress-website"],
  },

  /* =========================================================
     MARKETPLACE MVP DEVELOPMENT COST
  ========================================================= */
  {
    slug: "marketplace-mvp",
    draft: false,
    updated: "2026-12-15",
    type: "Web apps · Marketplace",
    title: "Marketplace MVP Development Cost",
    seoTitle: "Marketplace MVP Development Cost: Prices & Timeline (Next.js)",
    description:
      "What a two-sided marketplace MVP costs to build with Next.js: prices by scope in $ and ₹, payments to sellers, running costs and how to keep it lean.",
    answer:
      "A marketplace MVP costs {1} for a lean version that connects buyers and sellers, {2} with payments, payouts and reviews, and {3} with AI matching or search.",
    currencies: ["USD", "INR"],
    options: [
      {
        name: "Lean marketplace",
        includes: "Seller listings, buyer search and enquiries, accounts for both sides, and an admin area",
        hours: [150, 260],
        weeks: [6, 10],
      },
      {
        name: "Marketplace with payments",
        includes: "Checkout, payouts to sellers, commissions, reviews and email notifications",
        hours: PROJECT_HOURS.marketplace.hours,
        weeks: [9, 16],
      },
      {
        name: "Marketplace with AI features",
        includes: "Everything above, plus AI matching, search or listing help built on an LLM API",
        hours: plus(PROJECT_HOURS.marketplace.hours, ADDITION_HOURS.ai.hours),
        weeks: [10, 18],
      },
    ],
    runningCosts: [
      { item: "Hosting", cost: "$0–$20 a month", note: "Vercel or Netlify; free tiers cover early users" },
      { item: "Database", cost: "$0–$25 a month", note: "Managed Postgres or MySQL" },
      { item: "Payments", cost: "Card fee plus a payout fee", note: "Paying sellers needs Stripe Connect or Razorpay Route; check their current pricing" },
      { item: "Email", cost: "$0–$20 a month", note: "Notifications to buyers and sellers" },
      { item: "AI API usage", cost: "Varies with use", note: "Only with AI features; cache and cap it" },
    ],
    drivers: [
      { title: "Two sides", text: "Every feature needs a buyer's view and a seller's view, which is why marketplaces cost more than single-user apps." },
      { title: "Money flow", text: "Enquiries only is simplest; taking payments and paying sellers adds onboarding, payouts and refunds." },
      { title: "Trust", text: "Reviews, verification and moderation make a marketplace usable, and each takes time." },
      { title: "Search", text: "Simple filters are quick; location, availability or AI matching take longer." },
    ],
    example: {
      title: "A typical services marketplace (illustration)",
      brief:
        "Not a past project: the scope most founders bring for a first marketplace connecting customers with local service providers.",
      scope: [
        "Next.js with Postgres",
        "Provider profiles and listings, with an approval step",
        "Customer search by service and location, and booking requests",
        "Payments with a commission, payouts to providers, and reviews",
      ],
      hours: [260, 340],
      weeks: [11, 14],
      outcome: "What you'd get: a working marketplace that real customers and providers can use, ready to learn from.",
    },
    faqs: [
      {
        question: "How much does it cost to build a marketplace?",
        answer:
          "With me, {2} for a marketplace with payments and payouts, or {1} for a lean version that connects buyers and sellers by enquiry. Agencies typically quote several times more for the same scope.",
      },
      {
        question: "How long does a marketplace MVP take?",
        answer: "Six to ten weeks for a lean version and nine to sixteen with payments, depending on scope and how quickly decisions are made.",
      },
      {
        question: "Should the first version take payments?",
        answer:
          "Often not. Starting with enquiries proves people want what's on offer before you build payouts, refunds and disputes.",
      },
      {
        question: "Do I own the code?",
        answer: "Yes. The code lives in your repository and accounts are set up in your name from the start.",
      },
    ],
    estimator: { project_type: "Marketplace", technology: "Next.js / React" },
    related: ["saas-mvp", "nextjs-website"],
  },

  /* =========================================================
     PORTFOLIO WEBSITE COST
  ========================================================= */
  {
    slug: "portfolio-website",
    draft: false,
    updated: "2026-12-15",
    type: "Websites · Portfolio",
    title: "Portfolio Website Cost",
    seoTitle: "Portfolio Website Cost in India: Personal & Professional Sites",
    description:
      "What a personal or portfolio website costs in India in 2026: one-page, multi-page and custom-designed sites in ₹ and $, with running costs.",
    answer:
      "A portfolio website costs {1} for a one-page site, {2} for a few pages on a template, and {3} with a custom design that's entirely yours.",
    currencies: ["INR", "USD"],
    options: [
      {
        name: "One-page site",
        includes: "A single page with your story, work, and a contact form",
        hours: [8, 15],
        weeks: [1, 1],
      },
      {
        name: "Portfolio site",
        includes: "1–5 pages on a template, with a project gallery, a contact form and basic SEO",
        hours: PROJECT_HOURS.portfolio.hours,
        weeks: [1, 2],
      },
      {
        name: "Custom-designed portfolio",
        includes: "A design built around your work, with case study pages and light animation",
        hours: [35, 60],
        weeks: [3, 5],
      },
    ],
    runningCosts: [
      { item: "Domain", cost: "₹800–₹1,500 a year", note: "Your name as a .com or .in" },
      { item: "Hosting", cost: "₹0–₹6,000 a year", note: "A simple site can run on a free Netlify plan; WordPress needs a host" },
      { item: "Email", cost: "₹0–₹3,000 a year", note: "An address at your own domain" },
    ],
    drivers: [
      { title: "Template or custom", text: "A template is quick; a custom design makes your work look like nobody else's." },
      { title: "Projects", text: "Each case study page with its own images and text adds a little time." },
      { title: "Writing", text: "Having your bio and project text ready keeps it quick; help writing it adds time." },
      { title: "Animation", text: "Subtle movement is cheap; showpiece effects take longer." },
    ],
    example: {
      title: "A typical professional portfolio (illustration)",
      brief:
        "Not a past project: the scope most consultants, designers and freelancers bring for a personal site.",
      scope: [
        "Home, about, work and contact pages",
        "Six project pages with images and a short write-up each",
        "A contact form and links to your profiles",
        "Basic SEO, so your name finds your site",
      ],
      hours: [25, 35],
      weeks: [2, 2],
      outcome: "What you'd get: one link that shows your work properly, ready for your CV, email signature and LinkedIn.",
    },
    faqs: [
      {
        question: "How much does a portfolio website cost?",
        answer:
          "With me, {2} for a few pages on a template, or {1} for a one-page site. Add about ₹1,000 a year for a domain; hosting can be free.",
      },
      {
        question: "Do I need a portfolio website if I'm on LinkedIn?",
        answer:
          "LinkedIn shows your history; a portfolio shows your work, on your own terms. It's the link you control, and it comes up when people search your name.",
      },
      {
        question: "Can I update it myself?",
        answer: "Yes. On WordPress you edit it like a document; on a lighter setup, I'll show you how to add new projects.",
      },
      {
        question: "Is putting the site live included?",
        answer:
          "Yes. Every build includes putting the finished site live on your domain, with checks after launch, at no extra cost.",
      },
    ],
    estimator: { project_type: "Portfolio / Personal Website", country: "India" },
    related: ["website-india", "wordpress-website"],
  },

];

export const COST_GUIDES = ALL_COST_GUIDES;

// The guides that are public: listed, linked and in the sitemap.
export const PUBLISHED_COST_GUIDES = ALL_COST_GUIDES.filter((guide) => !guide.draft);

export const getCostGuide = (slug: string) => ALL_COST_GUIDES.find((guide) => guide.slug === slug);

// The full range across a guide's options, and each option's, in a currency.
export const optionPrice = (option: CostOption, currency: Currency) => priceHours(option.hours, currency);

export function guideRange(guide: CostGuide, currency: Currency = guide.currencies[0]) {
  const prices = guide.options.map((option) => optionPrice(option, currency));
  return { low: Math.min(...prices.map((p) => p.low)), high: Math.max(...prices.map((p) => p.high)) };
}

// Fills {range}, {1}, {2}... with prices in the guide's main currency.
export function fillPrices(text: string, guide: CostGuide): string {
  const currency = guide.currencies[0];
  return text
    .replace("{range}", formatRange(guideRange(guide), currency))
    .replace(/\{(\d)\}/g, (token, n: string) => {
      const option = guide.options[Number(n) - 1];
      return option ? formatRange(optionPrice(option, currency), currency) : token;
    });
}

// The estimator, opened with this guide's answers already chosen.
export const estimatorLink = (guide: CostGuide) =>
  `/cost-estimator?${new URLSearchParams(guide.estimator).toString()}#estimateForm`;

// A link only to guides that are public, unless the page itself is a draft
// (so drafts can be checked together).
export const relatedGuides = (guide: CostGuide) =>
  guide.related
    .map(getCostGuide)
    .filter((related): related is CostGuide => Boolean(related) && (guide.draft || !related!.draft));
