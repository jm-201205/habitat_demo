import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { PROGRAMMES } from "@/data/programmes";
import { NEWS_ARTICLES } from "@/data/news";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.demoBaseUrl;
  const now = new Date();

  const staticRoutes = [
    "/",
    "/about/",
    "/our-work/",
    "/projects/",
    "/impact/",
    "/stories/",
    "/news/",
    "/resources/",
    "/get-involved/",
    "/donate/",
    "/contact/",
    "/privacy/",
    "/safeguarding/",
    "/terms/",
  ];

  const programmeRoutes = PROGRAMMES.map((p) => `/programmes/${p.slug}/`);
  const newsRoutes = NEWS_ARTICLES.map((n) => `/news/${n.slug}/`);

  return [...staticRoutes, ...programmeRoutes, ...newsRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
