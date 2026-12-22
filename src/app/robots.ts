import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/api/admin",
        "/guardian-registration",
        "/code-of-conduct",
        "/player-start",
        "/player-end",
      ],
    },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
