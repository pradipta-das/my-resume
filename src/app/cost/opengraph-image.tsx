import { shareImage } from "../lib/og";

export const alt = "Website cost guides by Pradipta Das";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareImage({ label: "Cost Guides", title: "What websites really cost, before you ask for a quote." });
}
