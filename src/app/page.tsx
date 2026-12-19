import type { Metadata } from "next";
import HomeHeader from "./components/HomeHeader";
import HomeBody from "./components/HomeBody";
import HomeFooter from "./components/HomeFooter";
import { pageAlternates, pageOpenGraph, siteConfig } from "./lib/seo";

// Who and where, for search: the other pages keep the site-wide title and
// description from the layout.
const title = "Pradipta Das | Consulting Web Developer in Kolkata";
const description =
  "Pradipta Das, a Kolkata-based consulting developer with 18+ years building WordPress sites, Shopify stores and Next.js apps for clients across India and abroad.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: pageAlternates("/"),
  openGraph: pageOpenGraph("/", { title, description }),
};

const { url } = siteConfig;
const SKILLS = ["WordPress", "Shopify", "Next.js", "React", "Tailwind CSS", "MySQL", "Headless CMS", "Technical SEO", "Web performance", "AI integrations"];

// For search engines: who runs the site and what they offer. The Person is the
// same one the About page describes (same @id).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${url}/#website`,
      url,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "en-IN",
      publisher: { "@id": `${url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${url}/#person`,
      name: siteConfig.name,
      url,
      image: `${url}/portrait.webp`,
      jobTitle: "Consulting Developer & Technical Architect",
      homeLocation: { "@type": "Place", name: "Kolkata, West Bengal, India" },
      knowsAbout: SKILLS,
      sameAs: Object.values(siteConfig.profiles),
    },
    {
      "@type": "Organization",
      "@id": "https://www.studiolnc.dev/#organization",
      name: "StudioLNC",
      url: "https://www.studiolnc.dev",
      founder: { "@id": `${url}/#person` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${url}/#service`,
      name: "Pradipta Das, Web Development & Consulting",
      url,
      image: `${url}/portrait.webp`,
      description:
        "Web development consulting from Kolkata: WordPress sites, Shopify stores and Next.js web applications, planned, built and looked after by an experienced consulting developer.",
      founder: { "@id": `${url}/#person` },
      address: { "@type": "PostalAddress", addressLocality: "Kolkata", addressRegion: "West Bengal", addressCountry: "IN" },
      areaServed: [{ "@type": "City", name: "Kolkata" }, ...["India", "United States", "United Kingdom", "Canada", "Australia"].map((name) => ({ "@type": "Country", name }))],
      knowsAbout: SKILLS,
      sameAs: Object.values(siteConfig.profiles),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <HomeHeader />
      <HomeBody />
      <HomeFooter />
    </>
  );
}
