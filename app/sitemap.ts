import type { MetadataRoute } from "next";

import { DISTRICT_PAGES, LAND_TYPE_PAGES } from "@/lib/collections";
import { getListings } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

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
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/districts`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/land-for-sale`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/how-it-works`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/list-your-land`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/land-tenure`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/documents-explained`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/avoid-land-fraud`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/trust-and-safety`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const districtPages: MetadataRoute.Sitemap = DISTRICT_PAGES.map((entry) => ({
    url: `${SITE_URL}${entry.href}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const typePages: MetadataRoute.Sitemap = LAND_TYPE_PAGES.map((entry) => ({
    url: `${SITE_URL}${entry.href}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const listingPages: MetadataRoute.Sitemap = listings.map((listing) => ({
    url: `${SITE_URL}/listings/${listing.id}`,
    lastModified: new Date(listing.created_at),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...staticPages, ...districtPages, ...typePages, ...listingPages];
}
