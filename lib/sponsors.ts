import { createClient } from "@/lib/supabase/server";
import { isMissingSchema } from "@/lib/db";

/**
 * SPONSORS.
 *
 * A sponsor is a paying advertiser: a land practice, a surveyor, a bank, a
 * builder's supplier. They buy a placement on the site, and they pay us
 * directly.
 *
 * THE ONE RULE: a sponsor must never be mistakable for a listing. LandFlow
 * sells the trust that a listing is real, and a buyer who thinks an ad is
 * land has been cheated. So a sponsor has no price, no photograph of land,
 * no "post your land" wording, and it always carries a visible SPONSORED
 * label. The badge is deliberately grey, not brand green: green means
 * "this is content we stand behind".
 */

export type SponsorPlacement = "home" | "listing" | "guide";

export interface Sponsor {
  id: string;
  /** Who they are: "Nsibuka & Co. Land Advocates". */
  name: string;
  /** What they do, in five words: "Land transfers and title search". */
  service: string;
  /** One honest line about them. */
  blurb: string;
  /** Where the button goes: a WhatsApp link, a site, a phone number. */
  href: string;
  /** The button text: "WhatsApp them", "Visit their site". */
  contactLabel: string;
  /** Their logo, if they sent one. */
  logoUrl: string | null;
  placement: SponsorPlacement;
}

/** The row as the database returns it, before it becomes a Sponsor. */
interface SponsorRow {
  id: string;
  name: string;
  service: string;
  blurb: string;
  href: string;
  contact_label: string;
  logo_url: string | null;
  placement: SponsorPlacement;
}

const SPONSOR_COLUMNS =
  "id, name, service, blurb, href, contact_label, logo_url, placement";

/**
 * The sample sponsors used for the design preview.
 *
 * They are shown only when NEXT_PUBLIC_DEMO_SPONSORS=1 is set at build
 * time, which is how the placement was designed and photographed. It is
 * never set in production, so a real visitor never sees a sample.
 */
const DEMO_SPONSORS: Sponsor[] = [
  {
    id: "demo-1",
    name: "Nsibuka & Co. Land Advocates",
    service: "Land transfers and title search",
    blurb:
      "Consent drafting, title searches and transfer, quoted before we start.",
    href: "https://wa.me/256700000001",
    contactLabel: "WhatsApp them",
    logoUrl: null,
    placement: "home",
  },
  {
    id: "demo-2",
    name: "Okello Land Surveying",
    service: "Boundary surveys and valuations",
    blurb: "A surveyor on the land in 48 hours, anywhere in Wakiso.",
    href: "https://wa.me/256700000002",
    contactLabel: "WhatsApp them",
    logoUrl: null,
    placement: "listing",
  },
  {
    id: "demo-3",
    name: "Nakatongola Building Supplies",
    service: "Cement, blocks and fencing",
    blurb: "Delivered to the plot, not to an office in town.",
    href: "https://wa.me/256700000003",
    contactLabel: "WhatsApp them",
    logoUrl: null,
    placement: "guide",
  },
];

/**
 * The sponsors for one placement, newest first.
 *
 * A missing table is not an error: the site has to work before anybody has
 * paid for a placement, so a database without the table simply means there
 * are no sponsors and the pages look exactly as they did.
 */
export async function getActiveSponsors(
  placement: SponsorPlacement,
): Promise<Sponsor[]> {
  if (process.env.NEXT_PUBLIC_DEMO_SPONSORS === "1") {
    return DEMO_SPONSORS.filter((sponsor) => sponsor.placement === placement);
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("sponsors")
    .select(SPONSOR_COLUMNS)
    .eq("placement", placement)
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .limit(4);

  if (error) {
    // No table yet, or no sponsors yet. Either way, no sponsors.
    if (!isMissingSchema(error)) {
      console.error("Could not load sponsors:", error.message);
    }
    return [];
  }

  const rows = (data ?? []) as unknown as SponsorRow[];

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    service: row.service,
    blurb: row.blurb,
    href: row.href,
    contactLabel: row.contact_label,
    logoUrl: row.logo_url,
    placement: row.placement,
  }));
}
