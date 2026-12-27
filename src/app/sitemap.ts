import type { MetadataRoute } from "next";
import { order, slug } from "./v2/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://abhaydesu.me";
  const now = new Date();

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/work`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...order.map((p) => ({
      url: `${baseUrl}/work/${slug(p)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
