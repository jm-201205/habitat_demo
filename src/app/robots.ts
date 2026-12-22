import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/"],
      },
    ],
    sitemap: `${SITE_CONFIG.demoBaseUrl}/sitemap.xml`,
  };
}
