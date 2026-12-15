import type { Metadata } from "next";
import Link from "next/link";
import HomeHeader from "../components/HomeHeader";
import HomeFooter from "../components/HomeFooter";
import AnimatedPage from "../components/AnimatedPage";
import { PUBLISHED_COST_GUIDES, guideRange } from "../lib/cost-guides";
import { formatRange } from "../lib/estimate/format";
import { pageAlternates, pageOpenGraph, siteConfig } from "../lib/seo";

export const metadata: Metadata = {
  title: "Website Cost Guides: WordPress, Shopify & Next.js Prices in India",
  description:
    "What websites, Shopify stores, headless WordPress builds and SaaS MVPs cost in 2026, in ₹ and $: prices by scope, running costs and real projects.",
  alternates: pageAlternates("/cost"),
  openGraph: pageOpenGraph("/cost"),
};

// For search engines: the guides as a list, and where the page sits.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      name: "Website cost guides",
      itemListElement: PUBLISHED_COST_GUIDES.map((guide, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: guide.title,
        url: `${siteConfig.url}/cost/${guide.slug}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Cost Guides", item: `${siteConfig.url}/cost` },
      ],
    },
  ],
};

export default function CostGuidesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <HomeHeader />

      <AnimatedPage>
        {/* =====================================================
            HERO
        ====================================================== */}

        <section className="blog-hero">
          {/* The h1 says what's here, for search; the headline under it is display copy. */}
          <h1 data-reveal="fade-up" className="eyebrow normal-case">
            Website Cost Guides: WordPress, Shopify, Next.js &amp; SaaS Prices in India
          </h1>

          <p data-split="words" className="blog-hero-title">
            What it really costs, before you ask for a quote.
          </p>

          <div data-reveal="fade-up" className="blog-hero-meta">
            <p className="body-copy max-w-[560px]">
              Prices by scope in rupees and dollars, the running costs nobody mentions, and a worked example in each
              guide. For a figure for your own project, use the{" "}
              <Link href="/cost-estimator" className="underline underline-offset-4">
                free cost calculator
              </Link>
              .
            </p>
            <span className="blog-hero-count">
              {PUBLISHED_COST_GUIDES.length} {PUBLISHED_COST_GUIDES.length === 1 ? "guide" : "guides"}
            </span>
          </div>
        </section>

        {/* =====================================================
            GUIDES
        ====================================================== */}

        <ul
          data-reveal="stagger"
          className={PUBLISHED_COST_GUIDES.length === 2 ? "resource-grid is-pair" : "resource-grid"}
        >
          {PUBLISHED_COST_GUIDES.map((guide) => (
            <li key={guide.slug}>
              <Link href={`/cost/${guide.slug}`} className="resource-card">
                <span className="resource-card-type">{guide.type}</span>
                <h2 className="resource-card-title">
                  <span className="link-sweep">{guide.title}</span>
                </h2>
                <p className="resource-card-copy">{guide.description}</p>
                <span className="resource-card-meta">
                  <span className="resource-card-format">{formatRange(guideRange(guide), guide.currencies[0])}</span>
                  <span className="resource-card-status">
                    Read
                    <span aria-hidden="true" className="resource-card-arrow">
                      →
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* =====================================================
            CTA
        ====================================================== */}

        <section className="blog-cta">
          <div className="blog-cta-title">
            <h2 data-split="words" className="display-title">
              What would yours cost?
            </h2>
          </div>

          <div data-reveal="fade-up" className="blog-cta-body">
            <p className="body-copy max-w-[440px]">
              Answer a few questions about your project and get a price range, a timeline and what drives the cost,
              in a couple of minutes.
            </p>

            <div className="blog-cta-links">
              <Link href="/cost-estimator" data-magnetic className="display-link link-redraw">
                Estimate your project
              </Link>
              <Link href="/free-consultation" data-magnetic className="display-link link-sweep">
                Book a free consultation
              </Link>
            </div>
          </div>
        </section>
      </AnimatedPage>

      <HomeFooter />
    </>
  );
}
