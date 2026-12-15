import type { MetadataRoute } from "next";
import { datasets } from "@/data/datasets";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...datasets.map((dataset) => ({
      url: `${siteUrl}/datasets/${dataset.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
