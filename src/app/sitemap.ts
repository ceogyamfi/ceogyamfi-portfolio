import type { MetadataRoute } from "next";
import { getEntriesWithPages } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return [
    { url: siteUrl },
    { url: `${siteUrl}/archive` },
    { url: `${siteUrl}/about` },
    { url: `${siteUrl}/contact` },
    ...getEntriesWithPages().map((e) => ({ url: `${siteUrl}/archive/${e.slug}` })),
  ];
}
