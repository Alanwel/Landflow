/**
 * The admin panel's data layer.
 *
 * The important thing to understand about this file: it contains NO privilege
 * checks. There is no `if (admin)` anywhere. Every function here does the
 * same thing — it asks the database to do something and then verifies that
 * the database actually did it.
 *
 * That is deliberate. If the check lived in the app, then:
 *   - a bug in the app would let a normal user through, and
 *   - the database would still be the thing that decides the answer.
 *
 * With the check in the database, the app is just a remote control.
 */
import "server-only";

import { createClient } from "@/lib/supabase/server";
import { DataError, isMissingSchema, unwrap, unwrapMaybe } from "@/lib/db";
import { BANNER_BUCKET, PHOTO_BUCKET, PHOTO_MAX_BYTES, PHOTO_TYPES } from "@/lib/photos";
import { BANNER_MAX_WIDTH, optimiseImage } from "@/lib/image";
import { decorate, normaliseEnquiry, toBanner } from "@/lib/data";
import type { BannerRow, Enquiry, EnquiryRow } from "@/lib/data";
import type {
  AdminStats,
  AdminUser,
  Listing,
  ListingBanner,
  ListingStatus,
} from "@/lib/types";

/* -------------------------------------------------------------------------- */
/* Reads                                                                       */
/* -------------------------------------------------------------------------- */

/** Is this user the site owner? */
export async function isAdmin(userId: string): Promise<boolean> {
  const supabase = await createClient();

  const row = unwrapMaybe<{ is_admin: boolean }>(
    "check your role",
    await supabase
      .from("profiles")
      .select("is_admin")
      .eq("id", userId)
      .maybeSingle(),
  );

  return Boolean(row?.is_admin);
}

/**
 * Everything the admin panel shows.
 *
 * An admin's SELECT policies are wider than a seller's, so the SAME query
 * returns more rows for them. There is no `admin = true` parameter
 * anywhere in this file — the database decides who sees what.
 */
export async function getAdminOverview(): Promise<{
  listings: Listing[];
  enquiries: Enquiry[];
  users: AdminUser[];
  stats: AdminStats;
}> {
  const supabase = await createClient();

  const [listingRows, enquiryRows, photoRows, userRows] = await Promise.all([
    supabase
      .from("listings")
      .select(
        "id, title, description, price, location, district, land_type, status, seller_id, created_at",
      )
      .order("created_at", { ascending: false })
      .limit(300),
    supabase
      .from("listing_enquiries")
      .select(
        "id, listing_id, buyer_id, buyer_name, buyer_email, buyer_phone, message, status, created_at, listing:listings(id, title, location, district, land_type, status, seller_id)",
      )
      .order("created_at", { ascending: false })
      .limit(300),
    supabase.from("listing_photos").select("id, listing_id"),
    supabase
      .from("profiles")
      .select(
        "id, full_name, email, phone, is_operator, is_admin, is_banned, banned_reason, banned_at, created_at",
      )
      .order("created_at", { ascending: false })
      .limit(300),
  ]);

  const listings = await decorate(
    unwrap("load every listing", await listingRows) as Listing[],
  );

  const enquiries = (
    unwrap("load every enquiry", await enquiryRows) as unknown as EnquiryRow[]
  ).map(normaliseEnquiry);

  const photos = unwrap("count the photos", await photoRows) as unknown[];

  const profiles = unwrap("load every user", await userRows) as ProfileRow[];

  // The counts are worked out in JavaScript rather than in SQL. With a
  // few hundred rows that is instant, and it avoids a second round trip
  // and a set of joins that would have to be kept correct.
  const listingCount = new Map<string, number>();
  for (const listing of listings) {
    listingCount.set(
      listing.seller_id,
      (listingCount.get(listing.seller_id) ?? 0) + 1,
    );
  }

  const enquiryCount = new Map<string, number>();
  for (const enquiry of enquiries) {
    if (!enquiry.buyerId) continue;
    enquiryCount.set(
      enquiry.buyerId,
      (enquiryCount.get(enquiry.buyerId) ?? 0) + 1,
    );
  }

  const users: AdminUser[] = profiles.map((row) => ({
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    isOperator: row.is_operator,
    isAdmin: row.is_admin,
    isBanned: row.is_banned,
    bannedReason: row.banned_reason,
    bannedAt: row.banned_at,
    createdAt: row.created_at,
    listingCount: listingCount.get(row.id) ?? 0,
    enquiryCount: enquiryCount.get(row.id) ?? 0,
  }));

  const stats: AdminStats = {
    listings: listings.length,
    active: listings.filter((l) => l.status === "active").length,
    sold: listings.filter((l) => l.status === "sold").length,
    hidden: listings.filter((l) => l.status === "hidden").length,
    enquiries: enquiries.length,
    newEnquiries: enquiries.filter((e) => e.status === "new").length,
    sellers: new Set(listings.map((l) => l.seller_id)).size,
    photos: photos.length,
    users: users.length,
    banned: users.filter((u) => u.isBanned).length,
  };

  return { listings, enquiries, users, stats };
}

/* -------------------------------------------------------------------------- */
/* Writes — listings                                                          */
/* -------------------------------------------------------------------------- */

/**
 * Edit any listing. An admin can correct a typo, fix a price, or move a
 * listing to another district.
 *
 * Every write asks for the rows it changed. RLS filters a blocked update to
 * zero rows and raises NO error, so an empty answer is the only proof that
 * something went wrong.
 */
export async function adminUpdateListing(
  listingId: string,
  patch: {
    title?: string;
    description?: string;
    price?: number;
    location?: string;
    district?: string;
    land_type?: string;
    land_tenure?: string;
    plot_size?: string;
    documents?: string[];
    status?: ListingStatus;
  },
): Promise<void> {
  const supabase = await createClient();

  const rows = unwrap(
    "update that listing",
    await supabase.from("listings").update(patch).eq("id", listingId).select("id"),
  );

  if ((rows as unknown[]).length === 0) {
    throw new DataError(
      "That listing could not be updated — you may not be an admin.",
      { status: 403 },
    );
  }
}

/**
 * Delete a listing for good, together with its photos and enquiries.
 *
 * The database cascades: deleting the listing row removes its photos and
 * its enquiries. But the FILES in Storage do not cascade — Postgres does
 * not know about the bucket. So they are deleted here, first, and the row
 * is deleted second. If the row delete fails you are left with a few
 * orphan files, which is much better than a listing with broken images.
 */
export async function adminDeleteListing(listingId: string): Promise<void> {
  const supabase = await createClient();

  // 1. the files
  const photos = unwrap(
    "find the photos of that listing",
    await supabase
      .from("listing_photos")
      .select("storage_path")
      .eq("listing_id", listingId),
  ) as { storage_path: string }[];

  if (photos.length > 0) {
    await supabase.storage
      .from(PHOTO_BUCKET)
      .remove(photos.map((p) => p.storage_path));
  }

  // 2. the row (photos and enquiries cascade from here)
  const rows = unwrap(
    "delete that listing",
    await supabase.from("listings").delete().eq("id", listingId).select("id"),
  );

  if ((rows as unknown[]).length === 0) {
    throw new DataError(
      "That listing could not be deleted — you may not be an admin.",
      { status: 403 },
    );
  }
}

/* -------------------------------------------------------------------------- */
/* Writes — enquiries                                                          */
/* -------------------------------------------------------------------------- */

export async function adminSetEnquiryStatus(
  enquiryId: string,
  status: "new" | "read" | "replied" | "closed",
): Promise<void> {
  const supabase = await createClient();

  const rows = unwrap(
    "update that enquiry",
    await supabase
      .from("listing_enquiries")
      .update({ status })
      .eq("id", enquiryId)
      .select("id"),
  );

  if ((rows as unknown[]).length === 0) {
    throw new DataError(
      "That enquiry could not be updated — you may not be an admin.",
      { status: 403 },
    );
  }
}

export async function adminDeleteEnquiry(enquiryId: string): Promise<void> {
  const supabase = await createClient();

  const rows = unwrap(
    "delete that enquiry",
    await supabase.from("listing_enquiries").delete().eq("id", enquiryId).select("id"),
  );

  if ((rows as unknown[]).length === 0) {
    throw new DataError(
      "That enquiry could not be deleted — you may not be an admin.",
      { status: 403 },
    );
  }
}

/* -------------------------------------------------------------------------- */
/* Writes — users                                                             */
/* -------------------------------------------------------------------------- */

/**
 * Give or take the operator / admin roles.
 *
 * This one goes through a SECURITY DEFINER function rather than a plain
 * table update, and that is not decoration. The column-level grant means
 * `authenticated` cannot touch `is_admin` or `is_operator` AT ALL — so the
 * ONLY door to those columns is the function, and the function checks
 * `is_admin()` itself before doing anything.
 */
export async function adminSetRole(
  userId: string,
  isOperator: boolean,
  isAdmin: boolean,
): Promise<void> {
  const supabase = await createClient();

  unwrapMaybe(
    "change that role",
    await supabase.rpc("admin_set_role", {
      p_user_id: userId,
      p_is_operator: isOperator,
      p_is_admin: isAdmin,
    }),
  );
}

/**
 * Suspend or restore an account.
 *
 * The ban is enforced by the DATABASE: the flag is read inside the RLS
 * policies, so the banned user's existing JWT stops granting them anything
 * on their very next request.
 */
export async function adminSetBan(
  userId: string,
  banned: boolean,
  reason?: string,
  blockEmail = false,
): Promise<void> {
  const supabase = await createClient();

  unwrapMaybe(
    "change that ban",
    await supabase.rpc("admin_set_ban", {
      p_user_id: userId,
      p_banned: banned,
      p_reason: reason ?? null,
      p_block_email: blockEmail,
    }),
  );
}

/**
 * Delete an account: their profile goes, which cascades away their
 * listings, those listings' photos and their enquiries. Their email is
 * blocked so they cannot sign up again with the same address.
 */
export async function adminDeleteUser(userId: string): Promise<void> {
  const supabase = await createClient();

  // Their listing photos have to go from Storage first — a cascading
  // DELETE in Postgres does not touch the bucket.
  const photos = unwrap(
    "find that user's photos",
    await supabase
      .from("listing_photos")
      .select("storage_path, listing:listings(seller_id)")
      .eq("listing:seller_id", userId),
  ) as { storage_path: string }[];

  if (photos.length > 0) {
    await supabase.storage
      .from(PHOTO_BUCKET)
      .remove(photos.map((p) => p.storage_path));
  }

  unwrapMaybe(
    "delete that account",
    await supabase.rpc("admin_delete_user", { p_user_id: userId }),
  );
}

/* -------------------------------------------------------------------------- */
/* The homepage banner and the hot-deals strip                                 */
/* -------------------------------------------------------------------------- */

/**
 * Every banner, on or off, so the admin panel can manage them.
 *
 * The "ready" flag says whether the migration has been run. When it has
 * not, the panel says so instead of pretending the site has no banners.
 */
export async function getAdminBanners(): Promise<{
  banners: ListingBanner[];
  ready: boolean;
}> {
  const supabase = await createClient();

  const result = await supabase
    .from("listing_banners")
    .select(
      "id, title, subtitle, eyebrow, image_url, image_path, link_href, link_label, is_active, sort_order, starts_at, ends_at",
    )
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (result.error) {
    if (isMissingSchema(result.error)) return { banners: [], ready: false };
    throw new DataError(
      `Could not load the banners: ${result.error.message}`,
      { code: result.error.code ?? "DATA_ERROR" },
    );
  }

  return {
    banners: (result.data as BannerRow[]).map(toBanner),
    ready: true,
  };
}

/**
 * Create a banner, or replace one that already exists.
 *
 * This goes through a SECURITY DEFINER function rather than a table write,
 * because the banner table has no INSERT, UPDATE or DELETE policy at all.
 * The function checks is_admin() itself.
 */
export async function adminUpsertBanner(input: {
  id?: string | null;
  title: string;
  subtitle: string;
  eyebrow: string;
  imageUrl: string;
  imagePath: string;
  linkHref: string;
  linkLabel: string;
  isActive: boolean;
  sortOrder: number;
  startsAt: string | null;
  endsAt: string | null;
}): Promise<{ id: string }> {
  const supabase = await createClient();

  const result = await supabase.rpc("admin_upsert_banner", {
    p_id: input.id ?? null,
    p_title: input.title,
    p_subtitle: input.subtitle,
    p_eyebrow: input.eyebrow,
    p_image_url: input.imageUrl,
    p_image_path: input.imagePath,
    p_link_href: input.linkHref,
    p_link_label: input.linkLabel,
    p_is_active: input.isActive,
    p_sort_order: input.sortOrder,
    p_starts_at: input.startsAt,
    p_ends_at: input.endsAt,
  });

  if (result.error) {
    throw bannerError("save the banner", result.error);
  }

  const id = typeof result.data === "string" ? result.data : input.id;
  if (!id) {
    throw new DataError(
      "The banner was saved but the database did not say which one.",
    );
  }
  return { id };
}

/**
 * Remove a banner row.
 *
 * The PHOTO is removed separately, by the caller, which knows the path.
 * The order is row first, file second: a file that outlives its row is an
 * orphan nobody sees, but a row whose file is gone is a broken image.
 */
export async function adminDeleteBanner(bannerId: string): Promise<void> {
  const supabase = await createClient();

  const result = await supabase.rpc("admin_delete_banner", {
    p_id: bannerId,
  });

  if (result.error) {
    throw bannerError("remove the banner", result.error);
  }
}

/**
 * Feature a listing in the hot-deals strip, or take it out.
 *
 * The three deal columns are not in the authenticated UPDATE grant, so
 * this function is the only way to change them. That is what stops a
 * seller promoting their own land into the strip.
 */
export async function adminSetListingDeal(
  listingId: string,
  isDeal: boolean,
  label: string | null,
  expiresAt: string | null,
): Promise<void> {
  const supabase = await createClient();

  const result = await supabase.rpc("admin_set_listing_deal", {
    p_listing_id: listingId,
    p_is_deal: isDeal,
    p_label: label,
    p_expires_at: expiresAt,
  });

  if (result.error) {
    throw bannerError("update the listing", result.error);
  }
}

/**
 * Upload the photo for a banner.
 *
 * Same rules as a listing photo: the type and the size are checked here,
 * the bucket checks them again, and the file goes into a folder named
 * after the uploader's id, because the storage policy demands it.
 */
export async function uploadBannerPhoto(
  userId: string,
  file: File,
): Promise<{ url: string; path: string }> {
  if (!PHOTO_TYPES.includes(file.type)) {
    throw new DataError(
      "Upload a JPG, PNG or WebP image — that file type is not accepted.",
      { status: 400 },
    );
  }
  if (file.size > PHOTO_MAX_BYTES) {
    throw new DataError("That photo is larger than 5MB. Please shrink it.", {
      status: 400,
    });
  }

  const supabase = await createClient();

  // The banner is the biggest picture on the site, so it is shrunk and
  // turned into a WebP before it is stored as well.
  const optimised = await optimiseImage(file, BANNER_MAX_WIDTH, 80);
  const path = `${userId}/banners/${crypto.randomUUID()}.${optimised.extension}`;

  const uploaded = await supabase.storage
    .from(BANNER_BUCKET)
    .upload(path, optimised.data, {
      contentType: optimised.contentType,
      upsert: false,
    });

  if (uploaded.error) {
    throw new DataError(
      `Could not upload the banner photo: ${uploaded.error.message}`,
    );
  }

  const { data: publicUrl } = supabase.storage
    .from(BANNER_BUCKET)
    .getPublicUrl(path);

  return { url: publicUrl.publicUrl, path };
}

/** Remove a banner photo from Storage. */
export async function deleteBannerPhoto(path: string): Promise<void> {
  if (!path) return;

  const supabase = await createClient();
  await supabase.storage.from(BANNER_BUCKET).remove([path]);
}

/**
 * The listings the admin can feature.
 *
 * Only ACTIVE land, because a hidden or sold listing has no business in
 * the strip. The deals come first, then the newest.
 */
export async function getAdminDealListings(): Promise<{
  listings: AdminDealListing[];
  ready: boolean;
}> {
  const supabase = await createClient();

  const result = await supabase
    .from("listings")
    .select(
      "id, title, price, location, district, status, is_deal, deal_label, deal_expires_at",
    )
    .eq("status", "active")
    .order("is_deal", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(60);

  if (result.error) {
    if (isMissingSchema(result.error)) return { listings: [], ready: false };
    throw new DataError(
      `Could not load the listings: ${result.error.message}`,
      { code: result.error.code ?? "DATA_ERROR" },
    );
  }

  const rows = result.data as DealListingRow[];

  // One query for the cover photos of the whole list, not one per row.
  const covers = await loadCoverUrls(rows.map((r) => r.id));

  return {
    listings: rows.map((r) => ({
      id: r.id,
      title: r.title,
      price: r.price,
      location: r.location,
      district: r.district,
      coverUrl: covers.get(r.id) ?? null,
      isDeal: r.is_deal,
      dealLabel: r.deal_label,
      dealExpiresAt: r.deal_expires_at,
    })),
    ready: true,
  };
}

/** listing id -> the URL of its first photo. */
async function loadCoverUrls(
  listingIds: string[],
): Promise<Map<string, string>> {
  const covers = new Map<string, string>();
  if (listingIds.length === 0) return covers;

  const supabase = await createClient();
  const rows = unwrap(
    "load the listing photos",
    await supabase
      .from("listing_photos")
      .select("listing_id, url")
      .in("listing_id", listingIds)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
  );

  for (const row of rows as { listing_id: string; url: string }[]) {
    if (!covers.has(row.listing_id)) covers.set(row.listing_id, row.url);
  }

  return covers;
}

/**
 * Turn a database error into something the admin can act on.
 *
 * The banner tables and the deal columns arrive with a migration. If they
 * are not there yet, the answer is not "you are not allowed" -- it is
 * "run the SQL".
 */
function bannerError(
  what: string,
  error: { code?: string; message: string },
): DataError {
  if (isMissingSchema(error)) {
    return new DataError(
      "The banner tables have not been created yet. Run the migration SQL in the Supabase SQL editor, then reload this page.",
      { code: error.code ?? "MIGRATION_MISSING", status: 501 },
    );
  }
  return new DataError(`Could not ${what}: ${error.message}`, {
    code: error.code ?? "DATA_ERROR",
    status: error.code === "42501" ? 403 : 500,
  });
}

/* -------------------------------------------------------------------------- */
/* Types                                                                       */
/* -------------------------------------------------------------------------- */

type DealListingRow = {
  id: string;
  title: string;
  price: number;
  location: string;
  district: string;
  status: string;
  is_deal: boolean;
  deal_label: string | null;
  deal_expires_at: string | null;
};

/** A listing as the hot-deals editor sees it. */
export interface AdminDealListing {
  id: string;
  title: string;
  price: number;
  location: string;
  district: string;
  coverUrl: string | null;
  isDeal: boolean;
  dealLabel: string | null;
  dealExpiresAt: string | null;
}

type ProfileRow = {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  is_operator: boolean;
  is_admin: boolean;
  is_banned: boolean;
  banned_reason: string | null;
  banned_at: string | null;
  created_at: string;
};

