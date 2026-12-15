import Image from "next/image";
import Link from "next/link";
import type { ComicSummary } from "../lib/comic-strips";
import { formatDate } from "../lib/blog";

// One strip on the comics listing, shown through a portrait window onto its
// top panels. The latest strip runs beside its title and excerpt.
export default function ComicCard({ comic, featured = false }: { comic: ComicSummary; featured?: boolean }) {
  return (
    <article className={featured ? "comic-card is-featured" : "comic-card"}>
      <div data-reveal="image" className="comic-card-media">
        {comic.image ? (
          <Image
            src={comic.image.url}
            alt={comic.image.alt}
            width={comic.image.width}
            height={comic.image.height}
            sizes={featured ? "(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            priority={featured}
          />
        ) : (
          <span aria-hidden="true" className="work-card-mark">
            No. {comic.number}
          </span>
        )}
      </div>

      {/* Two groups, so the featured card can pin the title up top and the link at the bottom. */}
      <div data-reveal="fade-up" className="comic-card-body">
        <div>
          <p className="blog-meta">
            <span>{featured ? `Latest · No. ${comic.number}` : `No. ${comic.number}`}</span>
            <span>
              <time dateTime={comic.date}>{formatDate(comic.date)}</time>
            </span>
          </p>

          <h2 className="comic-card-title">
            {/* Stretched over the whole card, so the card is one link. */}
            <Link href={`/comics/${comic.slug}`} className="work-card-link">
              {comic.title}
            </Link>
          </h2>
        </div>

        <div className="comic-card-text">
          {comic.excerpt && <p className="body-copy max-w-[520px]">{comic.excerpt}</p>}

          <span aria-hidden="true" className="work-card-cta link-sweep">
            Read the strip →
          </span>
        </div>
      </div>
    </article>
  );
}
