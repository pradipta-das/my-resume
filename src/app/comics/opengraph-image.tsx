import { shareImage } from "../lib/og";

export const alt = "Comics by Pradipta Das";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareImage({ label: "Comics", title: "Web development, drawn honestly." });
}
