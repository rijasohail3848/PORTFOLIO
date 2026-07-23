import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://rijasohail.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudyRoutes = caseStudies.map((study) => ({
    url: `${siteUrl}/projects/${study.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/why-hire-me`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...caseStudyRoutes,
  ];
}
