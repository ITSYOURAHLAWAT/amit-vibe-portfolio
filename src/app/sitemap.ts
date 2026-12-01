import type { MetadataRoute } from "next";
import { CASE_STUDIES, SITE_CONFIG } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const workRoutes = CASE_STUDIES.map((study) => ({
    url: `${SITE_CONFIG.siteUrl}/work/${study.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: SITE_CONFIG.siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...workRoutes,
  ];
}
