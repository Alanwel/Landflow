import type { MetadataRoute } from "next";

import { DISTRICT_PAGES, LAND_TYPE_PAGES } from "@/lib/collections";
import { getListings } from "@/lib/data";

const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://landown.vercel.app").replace(
  /\$/,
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

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${base}/districts`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/land-for-sale`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/how-it-works`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/list-your-land`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/land-tenure`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/documents-explained`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/avoid-land-fraud`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/trust-and-safety`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const districtPages: MetadataRoute.Sitemap = DISTRICT_PAGES.map((entry) => ({
    url: `${base}${entry.href}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const typePages: MetadataRoute.Sitemap = LAND_TYPE_PAGES.map((entry) => ({
    url: `${base}${entry.href}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const listingPages: MetadataRoute.Sitemap = listings.map((listing) => ({
    url: `${base}/listings/${listing.id}`,
    lastModified: new Date(listing.created_at),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...staticPages, ...districtPages, ...typePages, ...listingPages];
}
