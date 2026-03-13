import type { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import { projectSitemapQuery } from "@/sanity/lib/queries";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects: { slug: string; publishedAt: string; _updatedAt: string }[] =
    await client.fetch(projectSitemapQuery);

  const projectEntries = projects.map((p) => ({
    url: `${siteUrl}/projects/${p.slug}`,
    lastModified: p._updatedAt ?? p.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...projectEntries,
  ];
}
