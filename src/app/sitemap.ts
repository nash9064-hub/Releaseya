import { MetadataRoute } from "next";
import { getAllGames, getAvailableYears, getAvailableMonths } from "@/lib/games";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://releaseya.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const games = getAllGames();
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/games`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/games/most-anticipated`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/movies`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/music`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];

  // Year pages
  const yearPages: MetadataRoute.Sitemap = getAvailableYears().map((year) => ({
    url: `${SITE_URL}/games/releases/${year}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Month pages
  const monthPages: MetadataRoute.Sitemap = getAvailableYears().flatMap((year) =>
    getAvailableMonths(year).map((month) => ({
      url: `${SITE_URL}/games/releases/${year}/${month}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }))
  );

  // Game detail pages
  const gamePages: MetadataRoute.Sitemap = games.map((game) => ({
    url: `${SITE_URL}/games/${game.slug}`,
    lastModified: game.lastUpdated ? new Date(game.lastUpdated) : now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...yearPages, ...monthPages, ...gamePages];
}
