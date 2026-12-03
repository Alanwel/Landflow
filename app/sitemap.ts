import type { MetadataRoute } from "next";

import { getListings } from "@/lib/data";

const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://landown.vercel.app").replace(
  /\/$/,
  "",
);

/**
 * The sitemap.
 *
 * Without this file Google can only find the site through links. A
 * marketplace is a list of pages that change every day, and the sitemap is
 * how a search engine learns that a new piece of land exists — it is the
 * single cheapest SEO win available.
 *
 * Only listings a visitor may actually see are listed: `getListings()` reads
 * the database through the same RLS rules as the public site, so a hidden
 * listing never appears here.
 *
 * NOTE: `getListings()` currently caps at 60 rows. When the marketplace is
 * bigger than that, this has to page through instead.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const listings = await getListings();
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${base}/how-it-works`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/list-your-land`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const listingPages: MetadataRoute.Sitemap = listings.map((listing) => ({
    url: `${base}/listings/${listing.id}`,
    lastModified: new Date(listing.created_at),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...pages, ...listingPages];
}
