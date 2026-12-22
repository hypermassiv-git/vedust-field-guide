import { shareImage } from "@/lib/brand";

export const alt = "The veDUST Field Guide: Every character, frame and power, explained";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareImage({ name: "The veDUST Field Guide", tagline: "Every character, frame and power, explained", domain: "vedustguide.neverland.money" });
}
