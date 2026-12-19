import { PROJECT_HOURS, type Hours } from "./estimate/pricing";

/*
 * Platform pages at /services/[slug]: one page per search people make when
 * they're looking to hire ("wordpress developer kolkata", "shopify developer
 * india", "next.js developer"). Each says what I build on that platform, shows
 * the projects that prove it, and leads to a call or the cost calculator.
 *
 * Every claim here is backed by a case study, a resource or the site itself;
 * keep it that way when editing. Prices aren't typed in: they come from the
 * estimator's hours (lib/estimate/pricing.ts), so they always match it.
 */

export type ServiceOffer = { title: string; text: string };
export type ServiceFaq = { question: string; answer: string };

export type Service = {
  slug: string;
  // The platform, as it's written in menus and labels.
  platform: string;
  // The page's h1, written for search.
  heading: string;
  // The big display line under it.
  headline: string;
  seoTitle: string;
  description: string;
  standfirst: string;
  // For the "Typical project" fact and the price answer: what it is, and its hours.
  typical: { label: string; hours: Hours };
  offers: ServiceOffer[];
  // Case study slugs (WordPress), best first.
  caseStudies: string[];
  // Resource slugs (lib/resources.ts).
  resources: string[];
  // Cost guide slugs; linked only once they're published.
  costGuides: string[];
  // The estimator, opened with these answers chosen.
  estimator: Record<string, string>;
  // Platform questions; the shared ones (SHARED_FAQS) follow them. "{price}"
  // is replaced with the typical project's price range.
  faqs: ServiceFaq[];
};

// The same five steps on every platform.
export const HOW_I_WORK: ServiceOffer[] = [
  {
    title: "A conversation",
    text: "A free call about what you're trying to achieve, before anyone talks about pages or plugins.",
  },
  {
    title: "A plan and a price",
    text: "What I'd build, why, what it costs and how long it takes, in writing, before any work starts.",
  },
  {
    title: "The build",
    text: "Built with something you can see and click early on, rather than a big reveal at the end.",
  },
  {
    title: "Launch",
    text: "Moving the site from development to your live hosting or store is included, and it's checked against my launch checklist: speed, search, forms, redirects and analytics.",
  },
  {
    title: "After launch",
    text: "You talk to me, not an account manager. Many clients have stayed for years, through redesigns and new projects.",
  },
];

export const SHARED_FAQS: ServiceFaq[] = [
  {
    question: "Do you work with clients outside Kolkata?",
    answer:
      "Yes. I work from Kolkata with clients across India and in the US, the UK, Canada and Australia, over calls and shared documents. Either way, you talk to me directly.",
  },
  {
    question: "Do you work with agencies?",
    answer:
      "Yes, quietly. I work alongside agencies as part of their team, under their name. I've worked that way as a consultant and contract developer for Granicus since 2012.",
  },
];

const SERVICES: Service[] = [
  {
    slug: "wordpress-developer",
    platform: "WordPress",
    heading: "WordPress Developer in Kolkata: Custom Themes, Speed & Headless WordPress",
    headline: "WordPress, built to be fast, findable and easy to run.",
    seoTitle: "WordPress Developer in Kolkata for Custom Themes & Speed",
    description:
      "Kolkata-based WordPress developer and consultant with 18+ years' experience: custom themes, Elementor builds, speed fixes and headless WordPress, for clients in India and abroad.",
    standfirst:
      "I build custom WordPress themes, tidy up page-builder sites and fix the slow pages that cost you enquiries, for businesses in Kolkata, across India and abroad.",
    typical: {
      label: "Business website, 6–15 pages",
      hours: [PROJECT_HOURS.businessTemplate.hours[0], PROJECT_HOURS.businessCustom.hours[1]],
    },
    offers: [
      {
        title: "Custom themes",
        text: "Built from your design with only the code your site needs: no bloated multipurpose theme, no pile of plugins. Metro Gold and The Future Scholars' Academy run on themes like this.",
      },
      {
        title: "Elementor and page-builder sites",
        text: "When you want to change layouts yourself, a careful Elementor Pro build that stays consistent as it grows, like the one for Novus Formulata.",
      },
      {
        title: "Speed and Core Web Vitals",
        text: "A slow WordPress site usually has a handful of causes. I find them and fix them first: Metro Gold's mobile load time fell from 5.1s to 2.0s.",
      },
      {
        title: "Headless WordPress",
        text: "WordPress for editing, Next.js for the pages your visitors see. This website is built that way, and my Headless WordPress Starter is free to use.",
      },
      {
        title: "Security",
        text: "Locked-down logins, forms that keep spam out, and a REST API that doesn't hand your data to anyone who asks. My REST API Lock plugin does that last part, and it's free.",
      },
      {
        title: "Moving to WordPress",
        text: "From Wix, Squarespace or an old custom site, with every old address redirected so your search rankings come along.",
      },
    ],
    caseStudies: ["metro-gold", "the-future-scholars-academy", "novus-formulata"],
    resources: ["wordpress-rest-api-lock", "headless-wordpress-starter", "tailwind-wordpress-block-theme"],
    costGuides: ["wordpress-website", "website-kolkata", "website-india","website-redesign", "membership-website", "headless-wordpress"],
    estimator: { project_type: "Business Website", technology: "WordPress" },
    faqs: [
      {
        question: "How much does a WordPress website cost?",
        answer:
          "A business website of 6–15 pages usually comes to {price} with me. Where it lands depends mostly on whether it starts from a template or a custom design. The free cost calculator gives a range for your own project in a couple of minutes.",
      },
      {
        question: "Custom theme or page builder?",
        answer:
          "A custom theme is faster and needs less looking after; a page builder like Elementor lets you change layouts yourself. I build both, and I'll recommend one once I know how you'll use the site.",
      },
      {
        question: "Can you fix my existing WordPress site instead of rebuilding it?",
        answer:
          "Often, yes. I start by finding what's actually slow or broken and fix that first. A rebuild only makes sense when the fixes would cost more than starting again, and I'll tell you if that's the case.",
      },
    ],
  },
  {
    slug: "shopify-developer",
    platform: "Shopify",
    heading: "Shopify Developer in Kolkata: Custom Liquid Themes, Store Speed & Migrations",
    headline: "Shopify stores that load fast and sell without an app for everything.",
    seoTitle: "Shopify Developer in Kolkata for Custom Themes & Speed",
    description:
      "Kolkata-based Shopify developer and consultant with 18+ years' experience: custom Liquid themes, theme customisation, store speed and WooCommerce to Shopify migrations.",
    standfirst:
      "I build and customise Shopify stores with hand-written Liquid themes, so your store looks like your brand, loads quickly on phones and doesn't need a monthly app for every small feature.",
    typical: { label: "Shopify store with standard features", hours: PROJECT_HOURS.ecommerce.hours },
    offers: [
      {
        title: "Custom Liquid themes",
        text: "A theme written for your products and your brand, editable from the theme editor like any other. Nivshakti's store runs on one.",
      },
      {
        title: "Theme customisation",
        text: "Already on a theme you like? New sections, product page layouts and features, added without breaking the theme editor or future updates.",
      },
      {
        title: "Store speed",
        text: "Leftover app code, heavy images and scripts nobody remembers adding. Nivshakti's mobile load time went from 3.9s to 1.8s.",
      },
      {
        title: "B2B and dealer enquiries",
        text: "Not every buyer checks out. Dealer, distributor and bulk enquiries alongside the shop, as on Nivshakti's store.",
      },
      {
        title: "Features without apps",
        text: "Wishlists, free-shipping bars and the like, built into the theme so they don't add a monthly fee or slow the store down. My Free Shipping Progress Bar is free.",
      },
      {
        title: "Moving from WooCommerce",
        text: "Products, customers, orders and URLs moved across, with redirects so your search rankings come along.",
      },
    ],
    caseStudies: ["nivshakti"],
    resources: ["shopify-free-shipping-bar", "website-launch-checklist"],
    costGuides: ["shopify-store", "ecommerce-website-india", "wordpress-to-shopify-migration"],
    estimator: { project_type: "E-commerce", technology: "Shopify" },
    faqs: [
      {
        question: "How much does a Shopify store cost?",
        answer:
          "A Shopify store with standard features usually comes to {price} with me, plus Shopify's own monthly plan. A custom theme, a large catalogue or a migration moves it up. The free cost calculator gives a range for your own store in a couple of minutes.",
      },
      {
        question: "Do I need a custom theme?",
        answer:
          "Not always. A good theme, customised well, suits many stores. A custom theme pays off when your brand, your product pages or the way people buy from you doesn't fit a theme's mould.",
      },
      {
        question: "Shopify or WooCommerce?",
        answer:
          "Shopify if you want to run a shop without looking after a server; WooCommerce if you need WordPress's flexibility or already run your content there. I build on both, and I'll tell you which suits you.",
      },
    ],
  },
  {
    slug: "nextjs-developer",
    platform: "Next.js",
    heading: "Next.js Developer in Kolkata: Web Applications, SaaS MVPs & Headless Websites",
    headline: "Fast React websites and web apps, built to grow.",
    seoTitle: "Next.js Developer in Kolkata for Web Apps & SaaS MVPs",
    description:
      "Kolkata-based Next.js and React developer and consultant with 18+ years' experience: web applications, SaaS MVPs, headless WordPress front ends and technical SEO.",
    standfirst:
      "I build Next.js websites and web applications: SaaS MVPs, tools like StudioLNC's free website audit, and fast front ends for WordPress. Findable by search engines, and easy for the next developer to pick up.",
    typical: { label: "SaaS or web app MVP", hours: PROJECT_HOURS.saas.hours },
    offers: [
      {
        title: "SaaS and web app MVPs",
        text: "The smallest version of your product that real users can sign up for and use, built so it can grow. StudioLNC's website audit tool started this way.",
      },
      {
        title: "Headless WordPress",
        text: "Your team keeps editing in WordPress; visitors get a fast Next.js site. This website works that way, and my Headless WordPress Starter is free.",
      },
      {
        title: "Company websites",
        text: "Marketing sites that stay fast as they grow, with content your team can still edit without a developer.",
      },
      {
        title: "Technical SEO built in",
        text: "Metadata, structured data, sitemaps and share images generated from your content, so every new page is ready for search the day it goes live.",
      },
      {
        title: "Forms, integrations and AI features",
        text: "Email, CRMs, spam protection and AI features wired in properly. The cost calculator on this site is one example.",
      },
      {
        title: "Taking over a React project",
        text: "I read the code first and tell you plainly what's solid, what's risky and what to fix first.",
      },
    ],
    caseStudies: ["studiolnc"],
    resources: ["headless-wordpress-starter", "website-launch-checklist"],
    costGuides: ["nextjs-website", "saas-mvp", "marketplace-mvp", "headless-wordpress"],
    estimator: { project_type: "SaaS / Web Application", technology: "Next.js / React" },
    faqs: [
      {
        question: "How much does a Next.js web app cost?",
        answer:
          "A SaaS or web app MVP usually comes to {price} with me. The number of user roles, integrations and screens moves it most. The free cost calculator gives a range for your own project in a couple of minutes.",
      },
      {
        question: "Next.js or WordPress?",
        answer:
          "WordPress is often the better choice for a content site your team edits every day. Next.js suits sites that must be very fast, behave like an app, or pull content from several places. Headless WordPress gives you both. I build all three, so I don't need to sell you one.",
      },
      {
        question: "Can you take over an existing Next.js or React project?",
        answer:
          "Yes. I start by reading the code and telling you plainly what's solid and what needs work, then we decide together what to fix first.",
      },
    ],
  },
];

export { SERVICES };
export const getService = (slug: string) => SERVICES.find((service) => service.slug === slug);

// The estimator, opened with this platform's answers chosen.
export const serviceEstimatorLink = (service: Service) =>
  `/cost-estimator?${new URLSearchParams(service.estimator).toString()}#estimateForm`;
