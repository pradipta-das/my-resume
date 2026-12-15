import type { Metadata } from "next";
import HomeHeader from "../components/HomeHeader";
import HomeFooter from "../components/HomeFooter";
import AnimatedPage from "../components/AnimatedPage";
import BlogCta from "../components/BlogCta";
import ComicCard from "../components/ComicCard";
import { getComics } from "../lib/comic-strips";
import { withBuildFallback } from "../lib/build-fallback";
import { pageAlternates, pageOpenGraph, siteConfig } from "../lib/seo";

export const metadata: Metadata = {
  title: "Comics: Web Development, Drawn Honestly",
  description:
    "A comic strip about clients, code and everything in between, by consulting developer Pradipta Das. New strips every week.",
  alternates: pageAlternates("/comics"),
  openGraph: pageOpenGraph("/comics"),
};

export default async function ComicsPage() {
  const comics = await withBuildFallback("Comics", getComics, []);
  const [latest, ...earlier] = comics;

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
            Comics: Web Development Comic Strips by Pradipta Das
          </h1>

          <p data-split="words" className="blog-hero-title">
            Web development, drawn honestly.
          </p>

          <div data-reveal="fade-up" className="blog-hero-meta">
            <p className="body-copy max-w-[520px]">
              A strip about clients, code and everything in between: the leaking leads, the endless wish lists and
              the small wins. New strips every week, also on{" "}
              <a href={siteConfig.profiles.linkedin} target="_blank" rel="noopener me" className="underline underline-offset-4">
                LinkedIn
              </a>
              .
            </p>
            {comics.length > 0 && (
              <span className="blog-hero-count">
                {comics.length} {comics.length === 1 ? "strip" : "strips"}
              </span>
            )}
          </div>
        </section>

        {/* =====================================================
            STRIPS
        ====================================================== */}

        {latest ? (
          <>
            <ComicCard comic={latest} featured />

            {earlier.length > 0 && (
              <section aria-label="Earlier strips" className="comic-grid">
                {earlier.map((comic) => (
                  <ComicCard key={comic.slug} comic={comic} />
                ))}
              </section>
            )}
          </>
        ) : (
          <section className="statement">
            <p data-reveal="fade-up" className="section-caption">
              The first strip is on the drawing board.
            </p>
            <p data-reveal="fade-up" className="body-copy mx-auto mt-4 max-w-[480px]">
              Follow along on{" "}
              <a href={siteConfig.profiles.linkedin} target="_blank" rel="noopener me" className="underline underline-offset-4">
                LinkedIn
              </a>{" "}
              to catch it first.
            </p>
          </section>
        )}

        <BlogCta />
      </AnimatedPage>

      <HomeFooter />
    </>
  );
}
