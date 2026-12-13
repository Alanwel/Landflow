import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";

import EnquiryForm from "@/components/EnquiryForm";
import ListingGallery from "@/components/ListingGallery";
import SaveButton from "@/components/SaveButton";
import WhatsAppRequest from "@/components/WhatsAppRequest";
import SponsorCard from "@/components/SponsorCard";
import { createClient } from "@/lib/supabase/server";
import { getListing, getListingPhotos } from "@/lib/data";
import { getActiveSponsors } from "@/lib/sponsors";
import { formatUgx } from "@/lib/format";
import {
  DOCUMENT_LABELS,
  LAND_TYPE_LABELS,
  TENURE_LABELS,
  TENURE_NOTES,
} from "@/lib/types";

/** Strongest document first — same order as the card. */
const DOCUMENT_ORDER = [
  "title_deed",
  "consent_to_transfer",
  "sale_agreement",
  "witnessed_agreement",
  "survey",
  "zoning",
];

/**
 * The page's own title and description.
 *
 * A listing page used to carry the site's generic title, so every link an
 * agent shared showed the site name instead of the land. getListing() is
 * wrapped in React's cache(), so this costs no extra database read - the
 * page body reads the same row.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = await getListing(id);

  if (!listing) notFound();

  const description = `${listing.location}, ${listing.district}. ${formatUgx(listing.price)}. ${listing.land_tenure ? TENURE_LABELS[listing.land_tenure] ?? listing.land_tenure : "Tenure not stated"} — posted by the owner on LandFlow.`;

  return {
    title: listing.title,
    description,
    // A page that writes its own metadata does not inherit the canonical
    // from the layout, so this one states its own address.
    alternates: { canonical: `/listings/${id}` },
    // The share card points at THIS listing, not at the homepage. This is
    // the link an agent sends into a WhatsApp group, so it has to carry
    // the place, the price and the land's own address.
    openGraph: {
      title: listing.title,
      description,
      url: `/listings/${id}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: listing.title,
      description,
    },
  };
}

async function ListingContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Await params INSIDE the Suspense boundary, not in the page body.
  // With Next 16 Cache Components, awaiting it in the page body is itself
  // uncached data access during prerender.
  const { id } = await params;

  // Next 16 Cache Components: stop the prerender here so the render waits
  // for a real request. Without it, Next tries to prerender this route,
  // and creating the Supabase client initialises the auth session — which
  // reads `Date.now()` to check the cookie expiry. That is an "unstable
  // value" during a prerender, and it logs an error on every visit.
  //
  // It has to come AFTER the params await. A request API has to be reached
  // first, or Next collects the page's configuration outside a request
  // scope, and the build fails with "`connection` was called outside a
  // request scope".
  await connection();
  const listing = await getListing(id);

  if (!listing) notFound();

  // The photos and the ownership check are two independent reads, so they
  // run at the same time instead of one after the other.
  const [photos, owner] = await Promise.all([
    getListingPhotos(id),
    currentUserId(),
  ]);

  const posted = new Date(listing.created_at);
  const documents = [...(listing.documents ?? [])].sort(
    (a, b) =>
      DOCUMENT_ORDER.indexOf(b) - DOCUMENT_ORDER.indexOf(a) ||
      a.localeCompare(b),
  );

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* The listing ------------------------------------------------ */}
      <article className="lg:col-span-7">
        <ListingGallery photos={photos} title={listing.title} />

        <div className="card card-pad mt-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="badge badge-brand">
                {LAND_TYPE_LABELS[listing.land_type] ?? listing.land_type}
              </span>
              {listing.land_tenure ? (
                <span className="badge badge-neutral ml-2">
                  {TENURE_LABELS[listing.land_tenure] ?? listing.land_tenure}
                </span>
              ) : null}
              {listing.status !== "active" ? (
                <span className="badge badge-neutral ml-2">{listing.status}</span>
              ) : null}
              <h1 className="mt-4 text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
                {listing.title}
              </h1>
              <p className="mt-3 text-3xl font-bold tracking-tight text-brand-700">
                {formatUgx(listing.price)}
              </p>
            </div>
            <SaveButton listingId={listing.id} />
          </div>

          <div className="mt-6 whitespace-pre-wrap leading-relaxed text-ink-700">
            {listing.description}
          </div>

          <dl className="mt-8 grid gap-5 border-t border-black/8 pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold tracking-wide text-ink-500 uppercase">
                Location
              </dt>
              <dd className="mt-1.5 font-medium text-ink-900">
                {listing.location}, {listing.district}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wide text-ink-500 uppercase">
                Type
              </dt>
              <dd className="mt-1.5 font-medium text-ink-900">
                {LAND_TYPE_LABELS[listing.land_type] ?? listing.land_type}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wide text-ink-500 uppercase">
                Posted
              </dt>
              <dd className="mt-1.5 font-medium text-ink-900">
                {posted.toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </dd>
            </div>
          </dl>

          {/* The title — the part that decides whether this is safe ---- */}
          <div className="mt-8 border-t border-black/8 pt-6">
            <h2 className="text-sm font-semibold text-ink-900">
              The title and the documents
            </h2>

            <dl className="mt-4 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold tracking-wide text-ink-500 uppercase">
                  Land tenure
                </dt>
                <dd className="mt-1.5 font-medium text-ink-900">
                  {listing.land_tenure
                    ? (TENURE_LABELS[listing.land_tenure] ?? listing.land_tenure)
                    : "Not stated by the seller"}
                </dd>
                {listing.land_tenure && TENURE_NOTES[listing.land_tenure] ? (
                  <p className="mt-1 text-sm leading-relaxed text-ink-500">
                    {TENURE_NOTES[listing.land_tenure]}
                  </p>
                ) : null}
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-ink-500 uppercase">
                  Plot size
                </dt>
                <dd className="mt-1.5 font-medium text-ink-900">
                  {listing.plot_size || "Not stated by the seller"}
                </dd>
              </div>
            </dl>

            <div className="mt-5">
              <span className="text-xs font-semibold tracking-wide text-ink-500 uppercase">
                Documents the seller holds
              </span>
              {documents.length > 0 ? (
                <ul className="mt-2 flex flex-wrap gap-2">
                  {documents.map((doc) => (
                    <li
                      key={doc}
                      className="rounded-lg bg-sand-100 px-3 py-1.5 text-sm font-medium text-ink-700"
                    >
                      {DOCUMENT_LABELS[doc] ?? doc}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  The seller has not listed any documents. Ask for the title
                  deed, or for a copy of the agreement, before you pay anything.
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-black/8 pt-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
              {(listing.seller?.full_name ?? "LF").slice(0, 2).toUpperCase()}
            </span>
            <div>
              <p className="text-sm font-semibold text-ink-900">
                {listing.seller?.full_name ?? "LandFlow member"}
              </p>
              <p className="text-xs text-ink-500">The owner of this listing</p>
            </div>
            {owner && owner === listing.seller_id ? (
              <Link
                href={`/listings/${listing.id}/photos`}
                className="btn btn-secondary btn-sm ml-auto"
              >
                Manage photos
              </Link>
            ) : null}
          </div>
        </div>
      </article>

      {/* The enquiry form -------------------------------------------- */}
      <aside className="lg:col-span-5">
        <div className="lg:sticky lg:top-20">
          {listing.status === "active" ? (
            <EnquiryForm
              listingId={listing.id}
              sellerName={listing.seller?.full_name ?? null}
            />
          ) : (
            <div className="notice notice-info">
              <span>
                This land has already been {listing.status}. It stays here so
                you can see what similar plots are going for.
              </span>
            </div>
          )}

          <WhatsAppRequest
            className="mt-5"
            listingTitle={listing.title}
            listingReference={listing.id.slice(0, 8)}
            district={listing.district}
            landType={LAND_TYPE_LABELS[listing.land_type] ?? listing.land_type}
            plotSize={listing.plot_size ?? undefined}
            tenure={
              listing.land_tenure
                ? (TENURE_LABELS[listing.land_tenure] ?? listing.land_tenure)
                : undefined
            }
          />

          <div className="card card-pad mt-5">
            <h2 className="text-sm font-semibold text-ink-900">
              Before you pay anyone
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-500">
              <li>· Physically walk the boundaries with the seller.</li>
              <li>· Search the land title at the Lands office and read it.</li>
              <li>
                · For mailo or customary land, get the consent of every family
                member — in writing.
              </li>
              <li>· Put every agreement in writing before you pay a deposit.</li>
              <li>· Never send money to a mobile money number you have not met.</li>
            </ul>
          </div>

          <ListingSponsors />
        </div>
      </aside>
    </div>
  );
}

export default function ListingDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="page py-8 sm:py-12">
      <Link
        href="/"
        className="text-sm font-medium text-ink-500 transition-colors hover:text-brand-700"
      >
        &larr; Back to all listings
      </Link>
      <Suspense fallback={<div className="mt-6 h-96" />}>
        <ListingContent params={params} />
      </Suspense>
    </main>
  );
}

/**
 * The signed-in user's id, or null. Used to show owner-only controls.
 *
 * `getClaims()` reads the JWT out of the cookie and verifies it locally.
 * `getUser()` would instead ask the Auth server who the caller is — and it
 * does that by loading the session, which reads `Date.now()`. Under Next 16
 * Cache Components that is an "unstable value" during a prerender, and the
 * route logs an error on every visit.
 *
 * `getClaims()` is also faster: no network round trip. The claims are
 * signed by Supabase, so `sub` really is the user's id.
 */
/**
 * The sponsor card in the sidebar.
 *
 * It sits LAST, under the "before you pay anyone" list, so it can never
 * push the enquiry form out of the way. A buyer who came to ask about a
 * plot must reach the form before they reach an advert.
 */
async function ListingSponsors() {
  const sponsors = await getActiveSponsors("listing");
  const sponsor = sponsors[0];
  if (!sponsor) return null;
  return <SponsorCard sponsor={sponsor} className="mt-5" />;
}

async function currentUserId(): Promise<string | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error) return null;
  return data?.claims?.sub ?? null;
}
