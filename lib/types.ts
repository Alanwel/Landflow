export const LAND_TYPES = [
  "residential",
  "commercial",
  "agricultural",
  "industrial",
  "recreational",
  "ranch",
  "wooded",
  "lakefront",
  "other",
] as const;

export type LandType = (typeof LAND_TYPES)[number];

/**
 * The label for a land type, in ONE place.
 *
 * Every card, every form, every filter and every badge used to carry its own
 * copy of this map, so adding a type meant hunting through five files. It
 * lives here now, and the five read from here.
 */
export const LAND_TYPE_LABELS: Record<string, string> = {
  residential: "Residential",
  commercial: "Commercial",
  agricultural: "Agricultural",
  industrial: "Industrial",
  recreational: "Recreational",
  ranch: "Ranch",
  wooded: "Wooded",
  lakefront: "Lakefront",
  other: "Other",
};

/** One line explaining what each type is for. Used on the homepage. */
export const LAND_TYPE_BLURBS: Record<string, string> = {
  residential: "Homes, homesteads and building plots in growing towns.",
  commercial: "Shops, offices and mixed-use space on busy roads.",
  agricultural: "Farms, plantations and grazing land with real acreage.",
  industrial: "Warehouses, workshops and land for heavy industry.",
  recreational: "Lakeside ground, campsites and places for a weekend home.",
  ranch: "Large grazing land with fencing and water for livestock.",
  wooded: "Land with trees already on it — usually cheaper than cleared ground.",
  lakefront: "Land on the shores of Lake Victoria.",
  other: "Anything that does not fit the categories above.",
};

/* -------------------------------------------------------------------------- */
/* Tenure                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * How the land is held. This is the single most important thing to know
 * about a plot of land in Uganda, and the thing the old static LandFlow had
 * and the rebuild lost.
 *
 *   mailo      Mailo / customary tenure. Needs the consent of the family and
 *              the clan to transfer. You do not own it outright.
 *   freehold   Freehold. Full ownership, no time limit.
 *   leasehold  Leasehold. 49 to 99 years, renewable. You hold a lease, not
 *              the land.
 *   customary  Family or clan land under customary law.
 *   agreement  Sold by agreement only. No registered title — this is the one
 *              buyers most often regret.
 */
export const LAND_TENURES = [
  "mailo",
  "freehold",
  "leasehold",
  "customary",
  "agreement",
] as const;

export type LandTenure = (typeof LAND_TENURES)[number];

export const TENURE_LABELS: Record<string, string> = {
  mailo: "Mailo land",
  freehold: "Freehold",
  leasehold: "Leasehold",
  customary: "Customary / family land",
  agreement: "Agreement only",
};

/** What the tenure actually means for the buyer. Shown on the detail page. */
export const TENURE_NOTES: Record<string, string> = {
  mailo:
    "Traditional tenure. You need the consent of the family and the clan to transfer it, and that consent is where disputes come from.",
  freehold:
    "Full ownership with no time limit. This is the strongest title you can hold in Uganda.",
  leasehold:
    "A lease of 49 to 99 years, renewable. You hold a lease on the land — not the land itself.",
  customary:
    "Family or clan land held under customary law. Get every family member to agree, in writing.",
  agreement:
    "Sold by agreement only, with no registered title. Treat it with care and get a lawyer to draft it.",
};

/** The short version, for a badge on a card. */
export const TENURE_SHORT: Record<string, string> = {
  mailo: "Mailo",
  freehold: "Freehold",
  leasehold: "Leasehold",
  customary: "Customary",
  agreement: "Agreement",
};

/* -------------------------------------------------------------------------- */
/* Documents                                                                    */
/* -------------------------------------------------------------------------- */

/**
 * Which documents the seller actually has.
 *
 * This is the part that stops a buyer being fooled. A seller with a title
 * deed and a seller with a photocopy of a photocopy are not the same
 * proposition, and the marketplace should say which one is talking.
 */
export const DOCUMENT_TYPES = [
  "title_deed",
  "sale_agreement",
  "survey",
  "zoning",
  "consent_to_transfer",
  "witnessed_agreement",
] as const;

export type DocumentType = (typeof DOCUMENT_TYPES)[number];

export const DOCUMENT_LABELS: Record<string, string> = {
  title_deed: "Title deed",
  sale_agreement: "Sale agreement",
  survey: "Survey",
  zoning: "Zoning documents",
  consent_to_transfer: "Consent to transfer",
  witnessed_agreement: "Witnessed agreement",
};

/** The document that means the most, and where it sits in the list. */
export const DOCUMENT_STRONGEST: Record<string, number> = {
  title_deed: 6,
  consent_to_transfer: 5,
  sale_agreement: 4,
  witnessed_agreement: 3,
  survey: 2,
  zoning: 1,
};

/* -------------------------------------------------------------------------- */
/* Plot size                                                                    */
/* -------------------------------------------------------------------------- */

/**
 * The sizes people actually ask for. Anything else can be typed into the
 * field — Ugandan land is measured in too many ways to close the list.
 */
export const PLOT_SIZES = [
  "50 × 100 ft",
  "100 × 100 ft",
  "50 × 50 ft",
  "1 acre",
  "2 acres",
  "5 acres",
] as const;

/**
 * The districts of Uganda, and the areas inside them.
 *
 * They live in their own file because there are a lot of them: 136 districts
 * and 116 known area names. The old REGIONS list was eight names long, and
 * that is exactly why an agency could not list land in Kasagati.
 */
export {
  ACTIVE_DISTRICT_REGION,
  AREA_TO_DISTRICT,
  DISTRICTS,
  DISTRICTS_BY_REGION,
  districtForArea,
} from "./districts";
export type { District } from "./districts";

export type ListingStatus = "active" | "sold" | "rented" | "hidden";

export interface Seller {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  /** The district: Wakiso, Mukono, Luweero. NOT the region. */
  district: string;
  land_type: string;
  /**
   * NULL for listings posted before the tenure column existed. We do not
   * guess somebody else's title status — it shows as "not stated" and the
   * buyer asks.
   */
  land_tenure: string | null;
  plot_size: string | null;
  documents: string[];
  status: ListingStatus;
  seller_id: string;
  created_at: string;
  seller?: Seller | null;
  /** The first photo of the listing, if it has one. */
  coverUrl?: string | null;
  /** Is this listing in the homepage "hot deals" strip? */
  isDeal?: boolean;
  /** The short note shown on the card, e.g. "Price reduced". */
  dealLabel?: string | null;
  /** When the deal runs out. NULL means it runs until it is switched off. */
  dealExpiresAt?: string | null;
}

/**
 * One photo banner at the top of the homepage.
 *
 * The admin panel writes these. The DATABASE decides which ones the public
 * sees: the read policy only lets a banner through when it is switched on
 * and inside its date window.
 */
export interface ListingBanner {
  id: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  imageUrl: string;
  /** Where the photo lives in Storage, so the file can be deleted later. */
  imagePath: string;
  /** Where the button goes. Empty means "browse the listings". */
  linkHref: string;
  linkLabel: string;
  isActive: boolean;
  sortOrder: number;
  startsAt: string | null;
  endsAt: string | null;
}

/** One picture attached to a listing. */
export interface ListingPhoto {
  id: string;
  listingId: string;
  storagePath: string;
  url: string;
  sortOrder: number;
  createdAt: string;
}

export interface OperatorStats {
  listings: number;
  active: number;
  sold: number;
  hidden: number;
  enquiries: number;
  newEnquiries: number;
  sellers: number;
  photos: number;
}

/** A person, as the admin panel sees them. */
export interface AdminUser {
  id: string;
  fullName: string | null;
  email: string | null;
  phone: string | null;
  isOperator: boolean;
  isAdmin: boolean;
  isBanned: boolean;
  bannedReason: string | null;
  bannedAt: string | null;
  createdAt: string;
  listingCount: number;
  enquiryCount: number;
}

export interface AdminStats extends OperatorStats {
  users: number;
  banned: number;
}

export interface ListingFilters {
  query?: string;
  district?: string;
  land_type?: string;
  land_tenure?: string;
  plot_size?: string;
  /** Only listings holding this document. */
  document?: string;
  max_price?: number;
}
