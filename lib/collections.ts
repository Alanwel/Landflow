import { LAND_TYPES, type LandType } from "./types";
import { DISTRICTS, type District } from "./districts";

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
export function districtSlug(district: District): string {
  return slugify(district);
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
export function districtFromSlug(slug: string): District | null {
  const match = DISTRICTS.find((district) => districtSlug(district) === slug);
  return match ?? null;
}

/** The land type behind a slug, or null. */
export function landTypeFromSlug(slug: string): LandType | null {
  const match = LAND_TYPES.find((type) => landTypeSlug(type) === slug);
  return match ?? null;
}

/** Every region page's address, for the sitemap and the footer. */
export const DISTRICT_PAGES = DISTRICTS.map((district) => ({
  district,
  slug: districtSlug(district),
  href: `/districts/${districtSlug(district)}`,
}));

/** Every land-type page's address, for the sitemap and the footer. */
export const LAND_TYPE_PAGES = LAND_TYPES.map((type) => ({
  type,
  slug: landTypeSlug(type),
  href: `/land-for-sale/${landTypeSlug(type)}`,
}));
