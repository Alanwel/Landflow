/**
 * Every form on the site is validated HERE, on the server.
 *
 * A Server Action is a public POST endpoint. A browser can send anything to
 * it, with or without going through the UI. So the rules that protect the
 * database have to live next to the database, not in the `<form>`.
 *
 * The `required` attribute on an input is a convenience for the person
 * typing. It is not a security control.
 */
import { z } from "zod";

import { DOCUMENT_TYPES, LAND_TENURES, LAND_TYPES } from "./types";
import { DISTRICTS } from "./districts";

const landTypeEnum = z.enum(LAND_TYPES);
const districtEnum = z.enum(DISTRICTS);
const landTenureEnum = z.enum(LAND_TENURES);
const documentEnum = z.enum(DOCUMENT_TYPES);

export { landTenureEnum, documentEnum };

/** Ugandan mobile numbers, loosely. */
const phoneRegex = /^[+()0-9\s-]{6,20}$/;

export const listingSchema = z.object({
  title: z
    .string()
    .trim()
    .min(8, "Give the listing a clear title (at least 8 characters)")
    .max(120, "Keep the title under 120 characters"),
  description: z
    .string()
    .trim()
    .min(20, "Describe the land — buyers need to know the size, access and title")
    .max(4000, "Keep the description under 4000 characters"),
  price: z.coerce
    .number({ message: "Enter the asking price" })
    .int("The price must be a whole number of shillings")
    .positive("The price must be greater than zero")
    .max(9_000_000_000_000, "That price looks too large — check the figure"),
  location: z
    .string()
    .trim()
    .min(3, "Say where the land is")
    .max(120, "Keep the location under 120 characters"),
  district: districtEnum,
  land_type: landTypeEnum,

  /**
   * The tenure is REQUIRED on a new listing.
   *
   * A listing with no title status is exactly the listing that causes a
   * buyer to lose money, so the seller has to state it. Older listings keep
   * their NULL — the database allows it, the form does not produce it.
   */
  land_tenure: landTenureEnum,

  /**
   * The size is optional, because "I do not know the exact size" is an
   * honest answer and a wrong size is worse than none. The quick-pick
   * buttons cover the common plots.
   */
  plot_size: z
    .string()
    .trim()
    .max(60, "Keep the size under 60 characters")
    .optional()
    .default(""),

  /**
   * The documents the seller holds. A subset of DOCUMENT_TYPES, and the
   * database has the same CHECK constraint — so an unknown code is rejected
   * in both places, not just here.
   */
  documents: z.array(documentEnum).max(DOCUMENT_TYPES.length).default([]),
});

export type ListingInput = z.infer<typeof listingSchema>;

export const enquirySchema = z.object({
  listingId: z.string().uuid("That listing reference is not valid"),
  buyer_name: z
    .string()
    .trim()
    .min(2, "Tell the seller your name")
    .max(120, "That name is too long"),
  buyer_email: z
    .string()
    .trim()
    .email("Enter a valid email address so the seller can reply"),
  buyer_phone: z
    .string()
    .trim()
    .refine((v) => v === "" || phoneRegex.test(v), "Enter a valid phone number")
    .optional()
    .transform((v) => (v ? v : undefined)),
  message: z
    .string()
    .trim()
    .min(10, "Ask the seller something — at least 10 characters")
    .max(2000, "Keep the message under 2000 characters"),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const enquiryStatusSchema = z.enum(["new", "read", "replied", "closed"]);


/* -------------------------------------------------------------------------- */
/* The homepage banner                                                         */
/* -------------------------------------------------------------------------- */

/**
 * The banner form.
 *
 * The link is checked HERE and not in the database, because a button that
 * goes somewhere unexpected is the one thing an admin could get wrong in
 * a way that shows on the front page. It must be a path on this site, or
 * an https:// address. Never "javascript:" -- React does not stop that.
 */
export const bannerSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Give the banner a headline")
      .max(120, "Keep the headline under 120 characters"),
    subtitle: z
      .string()
      .trim()
      .max(240, "Keep the line under 240 characters")
      .optional()
      .default(""),
    eyebrow: z
      .string()
      .trim()
      .max(60, "Keep the label under 60 characters")
      .optional()
      .default(""),
    linkHref: z.string().trim().max(300, "That link is too long").optional().default(""),
    linkLabel: z
      .string()
      .trim()
      .max(40, "Keep the button text under 40 characters")
      .optional()
      .default(""),
    sortOrder: z.coerce
      .number({ message: "Give the banner a position" })
      .int("The position must be a whole number")
      .min(-100, "The position cannot be below -100")
      .max(100, "The position cannot be above 100")
      .optional()
      .default(0),
    startsAt: z.string().trim().optional().default(""),
    endsAt: z.string().trim().optional().default(""),
  })
  .superRefine((value, ctx) => {
    const href = value.linkHref;
    if (!href) return;
    if (href.startsWith("/")) return;
    if (/^https:\/\//i.test(href)) return;
    ctx.addIssue({
      code: "custom",
      path: ["linkHref"],
      message:
        "The button must go to a page on this site (start with /) or to an https:// address",
    });
  });

export type BannerInput = z.infer<typeof bannerSchema>;

/**
 * Flatten a Zod error into `{ field: message }` so a form can put the
 * message next to the input that caused it.
 */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !out[key]) out[key] = issue.message;
  }
  return out;
}
