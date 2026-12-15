import { shareImage } from "../lib/og";

export const alt = "Web development services by Pradipta Das";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareImage({ label: "Services", title: "WordPress, Shopify & Next.js development, from Kolkata." });
}
