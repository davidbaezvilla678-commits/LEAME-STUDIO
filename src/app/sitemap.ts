import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

/** Mapa del sitio para Google: una sola página. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }];
}
