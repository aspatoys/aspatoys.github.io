import type { MetadataRoute } from "next";

import { buildLanguageAlternates, toAbsoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const languages = buildLanguageAlternates();

  return [
    {
      url: toAbsoluteUrl("/"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
      alternates: { languages },
    },
    {
      url: toAbsoluteUrl("/en/"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: { languages },
    },
  ];
}
