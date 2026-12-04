import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

/** Le dice a Google que puede revisar toda la página y dónde está el mapa del sitio. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
