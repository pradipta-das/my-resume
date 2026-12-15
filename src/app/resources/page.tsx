import type { Metadata } from "next";
import HomeHeader from "../components/HomeHeader";
import HomeFooter from "../components/HomeFooter";
import AnimatedPage from "../components/AnimatedPage";
import BlogCta from "../components/BlogCta";
import ResourceCard from "../components/ResourceCard";
import { RESOURCES } from "../lib/resources";
import { pageAlternates, pageOpenGraph, siteConfig } from "../lib/seo";

export const metadata: Metadata = {
  title: "Free WordPress, Shopify & Next.js Resources",
  description:
    "Free WordPress, Shopify and Next.js plugins, starters and checklists from 18+ years of web development, made for real projects and free to use.",
  alternates: pageAlternates("/resources"),
  openGraph: pageOpenGraph("/resources"),
};

// For search engines: a collection of free resources by one author.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Free Web Development Resources",
  url: `${siteConfig.url}/resources`,
  author: { "@type": "Person", name: siteConfig.name, url: `${siteConfig.url}/about` },
  hasPart: RESOURCES.map((resource) => ({
    "@type": resource.kind === "code" ? "SoftwareSourceCode" : "DigitalDocument",
    name: resource.title,
    description: resource.description,
    url: `${siteConfig.url}/resources/${resource.slug}`,
    isAccessibleForFree: true,
  })),
};

export default function ResourcesPage() {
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
            Free WordPress, Shopify &amp; Next.js Resources: Plugins, Starters and Checklists
          </h1>

          <p data-split="words" className="blog-hero-title">
            From my workbench, free to take.
          </p>

          <div data-reveal="fade-up" className="blog-hero-meta">
            <p className="body-copy max-w-[560px]">
              Everything here started as something I needed on a real project and kept reaching
              for afterwards. Use it, change it, ship something with it.
            </p>
            <span className="blog-hero-count">
              {RESOURCES.length} {RESOURCES.length === 1 ? "resource" : "resources"}
            </span>
          </div>
        </section>

        {/* =====================================================
            RESOURCES
        ====================================================== */}

        <ul data-reveal="stagger" className="resource-grid">
          {RESOURCES.map((resource) => (
            <li key={resource.slug}>
              <ResourceCard resource={resource} as="h2" />
            </li>
          ))}
        </ul>

        <BlogCta />
      </AnimatedPage>

      <HomeFooter />
    </>
  );
}
