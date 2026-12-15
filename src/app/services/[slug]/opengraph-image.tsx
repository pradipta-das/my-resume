import { SERVICES, getService } from "../../lib/services";
import { shareImage } from "../../lib/og";

export const alt = "Web development services by Pradipta Das";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);
  return shareImage({
    label: service ? `${service.platform} Developer · Kolkata` : "Services",
    title: service?.headline ?? "WordPress, Shopify & Next.js development, from Kolkata.",
  });
}
