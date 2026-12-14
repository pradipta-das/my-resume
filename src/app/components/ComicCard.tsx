import Image from "next/image";
import Link from "next/link";
import type { ComicSummary } from "../lib/comic-strips";
import { formatDate } from "../lib/blog";

// One strip on the comics listing. The whole drawing is shown, never cropped,
// since the joke is often in the corner. The latest strip is drawn larger.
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
            sizes={featured ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            priority={featured}
          />
        ) : (
          <span aria-hidden="true" className="work-card-mark">
            No. {comic.number}
          </span>
        )}
      </div>

      <div data-reveal="fade-up" className="comic-card-body">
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

        {comic.excerpt && <p className="body-copy mt-3 max-w-[520px]">{comic.excerpt}</p>}

        <span aria-hidden="true" className="work-card-cta link-sweep">
          Read the strip →
        </span>
      </div>
    </article>
  );
}
