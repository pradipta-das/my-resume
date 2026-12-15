import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import HomeHeader from "../../components/HomeHeader";
import HomeFooter from "../../components/HomeFooter";
import AnimatedPage from "../../components/AnimatedPage";
import CaseStudyCard from "../../components/CaseStudyCard";
import ResourceCard from "../../components/ResourceCard";
import { HOW_I_WORK, SERVICES, SHARED_FAQS, getService, serviceEstimatorLink, type Service } from "../../lib/services";
import { getCaseStudies } from "../../lib/case-studies";
import { PUBLISHED_COST_GUIDES } from "../../lib/cost-guides";
import { getResource, type Resource } from "../../lib/resources";
import { priceHours } from "../../lib/estimate/pricing";
import { formatRange } from "../../lib/estimate/format";
import { withBuildFallback } from "../../lib/build-fallback";
import { pageAlternates, pageOpenGraph, siteConfig } from "../../lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Every platform is listed in lib/services.ts; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.description,
    alternates: pageAlternates(`/services/${service.slug}`),
    openGraph: pageOpenGraph(`/services/${service.slug}`),
  };
}

const price = (service: Service) => formatRange(priceHours(service.typical.hours, "INR"), "INR");

const faqsFor = (service: Service) =>
  [...service.faqs, ...SHARED_FAQS].map((faq) => ({ ...faq, answer: faq.answer.replace("{price}", price(service)) }));

// For search engines: the service, offered by the site's Person from Kolkata,
// its questions, and where it sits in the site.
function structuredData(service: Service) {
  const url = `${siteConfig.url}/services/${service.slug}`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${service.platform} development`,
      serviceType: `${service.platform} development`,
      description: service.description,
      url,
      provider: { "@id": `${siteConfig.url}/#person` },
      areaServed: [
        { "@type": "City", name: "Kolkata" },
        ...["India", "United States", "United Kingdom", "Canada", "Australia"].map((name) => ({ "@type": "Country", name })),
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${service.platform} services`,
        itemListElement: service.offers.map((offer) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: offer.title, description: offer.text },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqsFor(service).map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
        { "@type": "ListItem", position: 3, name: `${service.platform} Developer`, item: url },
      ],
    },
  ];
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  // The platform's projects, in the order the service lists them.
  const allStudies = await withBuildFallback("Case studies", getCaseStudies, []);
  const studies = service.caseStudies.flatMap((slug) => allStudies.filter((study) => study.slug === slug));
  const resources = service.resources.map(getResource).filter((resource): resource is Resource => Boolean(resource));
  const guides = PUBLISHED_COST_GUIDES.filter((guide) => service.costGuides.includes(guide.slug));
  const faqs = faqsFor(service);
  const estimator = serviceEstimatorLink(service);

  const sections = [
    { id: "what-i-build", title: `What I build in ${service.platform}` },
    { id: "how-i-work", title: "How I work" },
    { id: "questions", title: "Questions" },
  ];

  const facts = [
    ["Experience", "18+ years"],
    [service.typical.label, price(service)],
    ["Based in", "Kolkata, India"],
    ["Clients in", "India, US, UK, Canada, Australia"],
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(service)).replace(/</g, "\\u003c") }}
      />

      <HomeHeader />

      <AnimatedPage>
        {/* =====================================================
            HERO
        ====================================================== */}

        <header className="post-hero">
          <Link href="/services" className="post-back">
            <span className="link-sweep">← All services</span>
          </Link>

          {/* The h1 says what this is, for search; the headline under it is display copy. */}
          <h1 data-reveal="fade-up" className="eyebrow normal-case">
            {service.heading}
          </h1>

          <p data-split="words" className="post-title">
            {service.headline}
          </p>

          <p data-reveal="fade-up" className="post-standfirst">
            {service.standfirst}
          </p>

          <div data-reveal="fade-up" className="blog-cta-links">
            <Link href="/free-consultation" data-magnetic className="display-link link-redraw">
              Book a free consultation
            </Link>
            <Link href={estimator} data-magnetic className="display-link link-sweep">
              Estimate your project
            </Link>
          </div>
        </header>

        <dl data-reveal="stagger" className="case-facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        {/* =====================================================
            WHAT, HOW, QUESTIONS
        ====================================================== */}

        <div className="post-layout">
          <aside className="post-aside">
            <nav className="legal-toc" aria-label="On this page">
              <p className="legal-toc-title">On this page</p>
              <ol>
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="link-sweep">
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
              <Link href={estimator} className="legal-toc-related link-sweep">
                Estimate your project →
              </Link>
            </nav>
          </aside>

          <article className="post-content legal-content">
            <section id="what-i-build">
              <h2>What I build in {service.platform}</h2>
              {service.offers.map((offer) => (
                <div key={offer.title}>
                  <h3>{offer.title}</h3>
                  <p className="mt-3">{offer.text}</p>
                </div>
              ))}
            </section>

            <section id="how-i-work">
              <h2>How I work</h2>
              <ol>
                {HOW_I_WORK.map((step) => (
                  <li key={step.title}>
                    <strong>{step.title}.</strong> {step.text}
                  </li>
                ))}
              </ol>
              {guides.length > 0 && (
                <p>
                  What it costs, in detail:{" "}
                  {guides.map((guide, i) => (
                    <span key={guide.slug}>
                      {i > 0 && ", "}
                      <Link href={`/cost/${guide.slug}`}>{guide.title}</Link>
                    </span>
                  ))}
                  .
                </p>
              )}
            </section>

            <section id="questions">
              <h2>Questions</h2>
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p className="mt-3">{faq.answer}</p>
                </div>
              ))}
            </section>
          </article>
        </div>

        {/* =====================================================
            THE PROOF: projects, then free tools
        ====================================================== */}

        {studies.length > 0 && (
          <>
            <div className="service-band">
              <span data-reveal="fade-up" className="eyebrow">
                Case Studies
              </span>
              <h2 data-split="words" className="service-band-title">
                {service.platform} projects, and how they turned out.
              </h2>
            </div>

            <section className={studies.length === 1 ? "work-grid is-single" : "work-grid"}>
              {studies.map((study, i) => (
                <CaseStudyCard key={study.slug} study={study} index={i + 1} />
              ))}
            </section>
          </>
        )}

        {resources.length > 0 && (
          <>
            <div className="service-band">
              <span data-reveal="fade-up" className="eyebrow">
                Free Resources
              </span>
              <h2 data-split="words" className="service-band-title">
                Free to take, from the same workbench.
              </h2>
            </div>

            <ul data-reveal="stagger" className={resources.length === 2 ? "resource-grid is-pair" : "resource-grid"}>
              {resources.map((resource) => (
                <li key={resource.slug}>
                  <ResourceCard resource={resource} />
                </li>
              ))}
            </ul>
          </>
        )}

        {/* =====================================================
            CTA
        ====================================================== */}

        <section className="blog-cta">
          <div className="blog-cta-title">
            <h2 data-split="words" className="display-title">
              Have a {service.platform} project in mind?
            </h2>
          </div>

          <div data-reveal="fade-up" className="blog-cta-body">
            <p className="body-copy max-w-[440px]">
              Tell me what you&apos;re building on a free call. No pitch: you&apos;ll leave with honest advice and clear
              next steps, whether or not we work together.
            </p>

            <div className="blog-cta-links">
              <Link href="/free-consultation" data-magnetic className="display-link link-redraw">
                Book a free consultation
              </Link>
              <Link href={estimator} data-magnetic className="display-link link-sweep">
                Estimate your project
              </Link>
            </div>
          </div>
        </section>
      </AnimatedPage>

      <HomeFooter />
    </>
  );
}
