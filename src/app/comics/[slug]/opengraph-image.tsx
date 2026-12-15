import { getComic } from "../../lib/comic-strips";
import { shareImage } from "../../lib/og";

export const alt = "A comic strip by Pradipta Das";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Like the strip pages: drawn on first request, then cached and revalidated.
export async function generateStaticParams() {
  return [];
}

// The strip's title with the strip beside it. Strips are tall and share
// previews are wide, so the strip itself would be cut to a sliver. The image
// drawer reads PNG and JPEG from absolute URLs only; anything else gets the
// title alone.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const found = await getComic((await params).slug);
  const image = found?.comic.image?.url;
  return shareImage({
    label: found ? `Comic No. ${found.comic.number}` : "Comics",
    title: found?.comic.title ?? "Web development, drawn honestly.",
    image: image && /^https?:\/\/.+\.(png|jpe?g)(\?|$)/i.test(image) ? image : null,
  });
}
