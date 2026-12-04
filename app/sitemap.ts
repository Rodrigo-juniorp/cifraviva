import type { MetadataRoute } from "next";
import { getAllSongs } from "@/lib/songs";

function baseUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
}

export default function sitemap(): MetadataRoute.Sitemap {
  const root = baseUrl();
  const songs = getAllSongs();

  return [
    { url: root, changeFrequency: "weekly", priority: 1 },
    { url: `${root}/musicas`, changeFrequency: "daily", priority: 0.9 },
    { url: `${root}/medley`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${root}/adicionar`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${root}/ia`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${root}/sobre`, changeFrequency: "yearly", priority: 0.3 },
    ...songs.map((song) => ({
      url: `${root}/musicas/${song.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
