import { LAND_TYPES, REGIONS, type LandType, type Region } from "./types";

/**
 * The URL slugs for the collection pages.
 *
 * "/regions/fort-portal" and "/land-for-sale/agricultural" are the addresses
 * a buyer would actually type, and the ones a search engine can rank. The
 * slug is derived from the label, so there is one source of truth for the
 * name, the slug and the page.
 */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** The slug for a region, e.g. "Fort Portal" -> "fort-portal". */
export function regionSlug(region: Region): string {
  return slugify(region);
}

/** The slug for a land type, e.g. "residential" -> "residential". */
export function landTypeSlug(type: LandType): string {
  return slugify(type);
}

/**
 * The region behind a slug, or null.
 *
 * A slug that is not one of ours is a 404, not a blank page. That keeps
 * the sitemap honest and stops the site collecting junk URLs.
 */
export function regionFromSlug(slug: string): Region | null {
  const match = REGIONS.find((region) => regionSlug(region) === slug);
  return match ?? null;
}

/** The land type behind a slug, or null. */
export function landTypeFromSlug(slug: string): LandType | null {
  const match = LAND_TYPES.find((type) => landTypeSlug(type) === slug);
  return match ?? null;
}

/** Every region page's address, for the sitemap and the footer. */
export const REGION_PAGES = REGIONS.map((region) => ({
  region,
  slug: regionSlug(region),
  href: `/regions/${regionSlug(region)}`,
}));

/** Every land-type page's address, for the sitemap and the footer. */
export const LAND_TYPE_PAGES = LAND_TYPES.map((type) => ({
  type,
  slug: landTypeSlug(type),
  href: `/land-for-sale/${landTypeSlug(type)}`,
}));
