import { MetadataRoute } from "next";
import { openLetters } from "@/data/letters";
import { articles } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://intlpeace.org";
  const currentDate = new Date().toISOString();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/countries`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/donate`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${siteUrl}/letters`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/insights`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const letterRoutes: MetadataRoute.Sitemap = openLetters.map((letter) => ({
    url: `${siteUrl}/letters/${letter.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: letter.featured ? 0.85 : 0.8,
  }));

  const insightRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${siteUrl}/insights/${article.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: article.featured ? 0.8 : 0.7,
  }));

  return [...staticRoutes, ...letterRoutes, ...insightRoutes];
}
