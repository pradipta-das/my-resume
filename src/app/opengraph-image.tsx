import { shareImage } from "./lib/og";

export const alt = "Pradipta Das, consulting developer for WordPress, Shopify and Next.js";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareImage({ label: "Consulting Developer & Technical Architect", title: "What Eighteen Years in Web Development Taught Me About Ideas" });
}
