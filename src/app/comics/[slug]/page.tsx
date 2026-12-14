import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import HomeHeader from "../../components/HomeHeader";
import HomeFooter from "../../components/HomeFooter";
import AnimatedPage from "../../components/AnimatedPage";
import BlogCta from "../../components/BlogCta";
import { getComic, type Comic } from "../../lib/comic-strips";
import { formatDate } from "../../lib/blog";
import { pageAlternates, pageOpenGraph, siteConfig } from "../../lib/seo";

type Props = { params: Promise<{ slug: string }> };

// An empty list builds nothing up front (the build doesn't depend on
// WordPress); each strip renders on its first visit, then is cached and
// revalidated like its data.
export async function generateStaticParams() {
  return [];
}

// The excerpt, or the first line of dialogue when there's none.
function describe(comic: Comic): string {
  if (comic.excerpt) return comic.excerpt;
  const first = comic.transcript[0];
  return first
    ? `Comic No. ${comic.number} by Pradipta Das: "${first.text}"`
    : `Comic No. ${comic.number} by Pradipta Das, about clients, code and everything in between.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await getComic((await params).slug);
  if (!found) return {};

  const { comic } = found;
  const path = `/comics/${comic.slug}`;
  return {
    title: `${comic.title}: Comic No. ${comic.number}`,
    description: describe(comic),
    alternates: pageAlternates(path),
    openGraph: pageOpenGraph(path, {
      type: "article",
      publishedTime: comic.date,
      modifiedTime: comic.modified,
      // The strip itself, so a shared link previews the joke.
      images: comic.image
        ? [{ url: comic.image.url, width: comic.image.width, height: comic.image.height, alt: comic.image.alt }]
        : [{ url: "/comics/opengraph-image", width: 1200, height: 630 }],
    }),
  };
}

export default async function ComicPage({ params }: Props) {
  const found = await getComic((await params).slug);
  if (!found) notFound();

  const { comic, newer, older } = found;
  const hasLesson = comic.content.replace(/<[^>]*>/g, "").trim() !== "";
  // The related link may point back to this site; keep those in-app.
  const relatedHref = comic.link?.url.replace(/^https?:\/\/(www\.)?pradipta\.online/, "") || "/";
  const relatedIsLocal = relatedHref.startsWith("/");

  const url = `${siteConfig.url}/comics/${comic.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "Home", item: siteConfig.url },
          { name: "Comics", item: `${siteConfig.url}/comics` },
          { name: comic.title, item: url },
        ].map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
      },
      {
        "@type": "ComicStory",
        name: comic.title,
        url,
        position: comic.number,
        datePublished: comic.date,
        dateModified: comic.modified,
        ...(comic.image && { image: comic.image.url }),
        author: { "@id": `${siteConfig.url}/#person` },
        ...(comic.transcript.length > 0 && {
          text: comic.transcript.map((line) => (line.speaker ? `${line.speaker}: ${line.text}` : line.text)).join("\n"),
        }),
      },
    ],
  };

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

        <header className="post-hero">
          <Link href="/comics" className="post-back">
            <span className="link-sweep">← All comics</span>
          </Link>

          <p data-reveal="fade-up" className="eyebrow">
            Comic No. {comic.number} · <time dateTime={comic.date}>{formatDate(comic.date)}</time>
          </p>

          <h1 data-split="words" className="post-title">
            {comic.title}
          </h1>

          {comic.excerpt && (
            <p data-reveal="fade-up" className="post-standfirst">
              {comic.excerpt}
            </p>
          )}
        </header>

        {/* =====================================================
            THE STRIP
        ====================================================== */}

        {comic.image && (
          <div className="comic-figure">
            <div data-reveal="image">
              <Image
                src={comic.image.url}
                alt={comic.image.alt}
                width={comic.image.width}
                height={comic.image.height}
                sizes={`(min-width: 1024px) min(${comic.image.width}px, 70vw), 100vw`}
                priority
              />
            </div>
          </div>
        )}

        {/* =====================================================
            DIALOGUE + THE LESSON
        ====================================================== */}

        {(comic.transcript.length > 0 || hasLesson || comic.link || comic.linkedinUrl) && (
          <div className="post-layout">
            <aside className="post-aside">
              {comic.transcript.length > 0 && (
                <>
                  {/* The words in the picture as text, for search engines and screen readers. */}
                  <span className="eyebrow">Transcript</span>
                  <dl className="comic-transcript">
                    {comic.transcript.map((line, i) => (
                      <div key={i}>
                        {line.speaker && <dt>{line.speaker}</dt>}
                        <dd className={line.speaker ? undefined : "italic"}>{line.text}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              )}
            </aside>

            <div className="comic-lesson">
              {hasLesson && (
                <>
                  <span className="eyebrow">The lesson</span>
                  {/* Content comes from the site's own WordPress, which sanitises it. */}
                  <article className="post-content" dangerouslySetInnerHTML={{ __html: comic.content }} />
                </>
              )}

              {(comic.link || comic.linkedinUrl) && (
                <div className="blog-cta-links">
                  {comic.link &&
                    (relatedIsLocal ? (
                      <Link href={relatedHref} data-magnetic className="display-link link-sweep">
                        {comic.link.label} →
                      </Link>
                    ) : (
                      <a href={comic.link.url} target="_blank" rel="noopener" className="display-link link-sweep">
                        {comic.link.label} ↗
                      </a>
                    ))}
                  {comic.linkedinUrl && (
                    <a href={comic.linkedinUrl} target="_blank" rel="noopener" className="display-link link-sweep">
                      Discuss on LinkedIn ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* =====================================================
            OLDER / NEWER
        ====================================================== */}

        {(older || newer) && (
          <nav aria-label="More comics" className="comic-nav">
            {older ? (
              <Link href={`/comics/${older.slug}`} className="comic-nav-link">
                <span className="eyebrow">← Previous strip · No. {older.number}</span>
                <span className="comic-nav-title">{older.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {newer && (
              <Link href={`/comics/${newer.slug}`} className="comic-nav-link is-newer">
                <span className="eyebrow">Next strip · No. {newer.number} →</span>
                <span className="comic-nav-title">{newer.title}</span>
              </Link>
            )}
          </nav>
        )}

        <BlogCta />
      </AnimatedPage>

      <HomeFooter />
    </>
  );
}
