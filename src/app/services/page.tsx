import type { Metadata } from "next";
import Link from "next/link";
import HomeHeader from "../components/HomeHeader";
import HomeFooter from "../components/HomeFooter";
import AnimatedPage from "../components/AnimatedPage";
import BlogCta from "../components/BlogCta";
import { SERVICES } from "../lib/services";
import { priceHours } from "../lib/estimate/pricing";
import { formatRange } from "../lib/estimate/format";
import { pageAlternates, pageOpenGraph } from "../lib/seo";

export const metadata: Metadata = {
  title: "Web Development Services in Kolkata: WordPress, Shopify & Next.js",
  description:
    "WordPress, Shopify and Next.js development from a Kolkata-based consulting developer with 18+ years' experience, for businesses in India, the US, the UK, Canada and Australia.",
  alternates: pageAlternates("/services"),
  openGraph: pageOpenGraph("/services"),
};

export default function ServicesPage() {
  return (
    <>
      <HomeHeader />

      <AnimatedPage>
        {/* =====================================================
            HERO
        ====================================================== */}

        <section className="blog-hero">
          {/* The h1 says what's here, for search; the headline under it is display copy. */}
          <h1 data-reveal="fade-up" className="eyebrow normal-case">
            Web Development Services in Kolkata: WordPress, Shopify &amp; Next.js
          </h1>

          <p data-split="words" className="blog-hero-title">
            Three platforms, one way of working.
          </p>

          <div data-reveal="fade-up" className="blog-hero-meta">
            <p className="body-copy max-w-[560px]">
              I build on the platform that suits the job, not the one I happen to sell. Every project starts the same
              way: a conversation about what you&apos;re trying to achieve.
            </p>
            <span className="blog-hero-count">
              {SERVICES.length} platforms
            </span>
          </div>
        </section>

        {/* =====================================================
            PLATFORMS
        ====================================================== */}

        <ul data-reveal="stagger" className="resource-grid">
          {SERVICES.map((service) => (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}`} className="resource-card">
                <span className="resource-card-type">Services · {service.platform}</span>
                <h2 className="resource-card-title">
                  <span className="link-sweep">{service.platform} Developer</span>
                </h2>
                <p className="resource-card-copy">{service.standfirst}</p>
                <span className="resource-card-meta">
                  <span className="resource-card-format">
                    {service.typical.label}: {formatRange(priceHours(service.typical.hours, "INR"), "INR")}
                  </span>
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

        <BlogCta />
      </AnimatedPage>

      <HomeFooter />
    </>
  );
}
