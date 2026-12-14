import { wpFetch } from "./wordpress";
import { decodeEntities, stripHtml } from "./blog";

/*
 * Comics from the "comic" post type (wordpress/pradipta-comics), read at
 * wp/v2/comics and cleaned up for display. Server only.
 *
 * Strips are numbered by publish date, oldest first, so the numbers never
 * change as new ones are added.
 */

export interface ComicImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

// One speech bubble; no speaker means narration.
export interface ComicLine {
  speaker: string;
  text: string;
}

export interface ComicSummary {
  slug: string;
  number: number;
  title: string;
  excerpt: string;
  date: string;
  image: ComicImage | null;
}

export interface Comic extends ComicSummary {
  modified: string;
  content: string;
  transcript: ComicLine[];
  link: { label: string; url: string } | null;
  linkedinUrl: string;
}

interface WpComic {
  slug: string;
  date: string;
  modified: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  meta?: Partial<Record<string, string>>;
  _embedded?: {
    "wp:featuredmedia"?: { source_url?: string; alt_text?: string; media_details?: { width?: number; height?: number } }[];
  };
}

const REVALIDATE = 300;

// "Speaker: text" per line; a line without a speaker is narration.
function parseTranscript(value = ""): ComicLine[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const match = line.match(/^([^:]{1,40}):\s*(.+)$/);
      return match ? { speaker: match[1].trim(), text: match[2].trim() } : { speaker: "", text: line };
    });
}

function toComic(post: WpComic, number: number): Comic {
  const meta = post.meta ?? {};
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  const linkUrl = meta.comic_link_url ?? "";

  return {
    slug: post.slug,
    number,
    title: decodeEntities(post.title.rendered),
    // WordPress ends automatic excerpts with "[…]"; a plain ellipsis reads better.
    excerpt: stripHtml(post.excerpt.rendered).replace(/\s*\[(…|\.\.\.)\]$/, "…"),
    date: post.date,
    modified: post.modified,
    image: media?.source_url
      ? {
          url: media.source_url,
          width: media.media_details?.width ?? 1200,
          height: media.media_details?.height ?? 1200,
          alt: decodeEntities(media.alt_text ?? ""),
        }
      : null,
    content: post.content.rendered,
    transcript: parseTranscript(meta.comic_transcript),
    link: linkUrl ? { label: meta.comic_link_label || "Read more", url: linkUrl } : null,
    linkedinUrl: meta.comic_linkedin_url ?? "",
  };
}

// Every published comic, newest first. The plugin may not be installed yet:
// WordPress then has no such route, and the site shows no comics rather than
// an error page.
async function fetchAllComics(): Promise<Comic[]> {
  const posts: WpComic[] = [];

  for (let page = 1, pages = 1; page <= pages; page++) {
    const response = await wpFetch(`/wp/v2/comics?per_page=100&page=${page}&orderby=date&order=asc&_embed=wp:featuredmedia`, {
      next: { revalidate: REVALIDATE },
    });

    if (response.status === 404 && page === 1) {
      console.warn("Comics aren't available in WordPress yet (is pradipta-comics active?)");
      return [];
    }
    if (!response.ok) throw new Error(`Failed to fetch comics: ${response.status} ${response.statusText}`);

    posts.push(...((await response.json()) as WpComic[]));
    pages = Number(response.headers.get("X-WP-TotalPages")) || 1;
  }

  // Fetched oldest first, so the position is the strip's number.
  return posts.map((post, i) => toComic(post, i + 1)).reverse();
}

export async function getComics(): Promise<ComicSummary[]> {
  return (await fetchAllComics()).map(({ slug, number, title, excerpt, date, image }) => ({
    slug,
    number,
    title,
    excerpt,
    date,
    image,
  }));
}

// The comic, with its neighbours for the previous/next links.
export async function getComic(
  slug: string,
): Promise<{ comic: Comic; newer: ComicSummary | null; older: ComicSummary | null } | null> {
  const all = await fetchAllComics();
  const i = all.findIndex((comic) => comic.slug === slug);
  if (i === -1) return null;

  return { comic: all[i], newer: all[i - 1] ?? null, older: all[i + 1] ?? null };
}
