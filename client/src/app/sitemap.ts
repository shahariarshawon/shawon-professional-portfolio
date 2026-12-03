import type { MetadataRoute } from "next";

import { siteConfig } from "@/constants/site";
import { projectsData } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projectsData
    .filter((project) => project.isEnabled)
    .map((project) => ({
      url: `${siteConfig.url}/projects/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: project.isFeatured ? 0.9 : 0.7,
    }));

  return [...staticRoutes, ...projectRoutes];
}
