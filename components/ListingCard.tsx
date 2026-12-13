import Image from "next/image";
import Link from "next/link";

import { formatUgxShort } from "@/lib/format";
import {
  DOCUMENT_LABELS,
  LAND_TYPE_LABELS,
  TENURE_LABELS,
  TENURE_SHORT,
  type Listing,
} from "@/lib/types";

export default function ListingCard({ listing }: { listing: Listing }) {
  const posted = new Date(listing.created_at);

  // The documents are shown in a fixed order — strongest first — so two
  // cards are read the same way. A seller with a title deed is not the same
  // proposition as one with only an agreement, and the badge is how the
  // buyer sees it at a glance.
  const documents = [...(listing.documents ?? [])].sort(
    (a, b) =>
      (DOCUMENT_ORDER.indexOf(b) - DOCUMENT_ORDER.indexOf(a)) ||
      a.localeCompare(b),
  );

  return (
    <Link
      href={`/listings/${listing.id}`}
      className="group card card-pad flex flex-col transition-all duration-150 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift"
    >
      {listing.coverUrl ? (
        <Image
          src={listing.coverUrl}
          alt={`${LAND_TYPE_LABELS[listing.land_type] ?? "Land"} land for sale in ${listing.district}`}
          width={1200}
          height={750}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 30vw"
          className="mb-4 aspect-16/10 w-full rounded-xl object-cover"
        />
      ) : (
        <div className="mb-4 flex aspect-16/10 w-full items-center justify-center rounded-xl bg-sand-100 text-3xl">
          🏞️
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <span className="badge badge-brand">
          {LAND_TYPE_LABELS[listing.land_type] ?? listing.land_type}
        </span>
        {listing.land_tenure ? (
          <span className="badge badge-neutral">
            {TENURE_SHORT[listing.land_tenure] ?? TENURE_LABELS[listing.land_tenure]}
          </span>
        ) : null}
        {listing.status !== "active" ? (
          <span className="badge badge-neutral">{listing.status}</span>
        ) : null}
      </div>

      <h3 className="mt-4 font-semibold leading-snug text-ink-900 group-hover:text-brand-700">
        {listing.title}
      </h3>

      <p className="mt-2 text-xl font-bold tracking-tight text-brand-700">
        {formatUgxShort(listing.price)}
      </p>

      {listing.plot_size ? (
        <p className="mt-1 text-sm font-medium text-ink-700">
          {listing.plot_size}
        </p>
      ) : null}

      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-500">
        {listing.description}
      </p>

      {documents.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {documents.map((doc) => (
            <li
              key={doc}
              className="rounded-md bg-sand-100 px-2 py-1 text-xs font-medium text-ink-700"
            >
              {DOCUMENT_LABELS[doc] ?? doc}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-5 flex items-end justify-between gap-3 border-t border-black/8 pt-4">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-ink-700">
            {listing.location}, {listing.district}
          </p>
          <p className="mt-0.5 text-xs text-ink-500">
            {listing.seller?.full_name ?? "LandFlow member"}
            {" · "}
            {posted.toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>
        <span className="shrink-0 text-sm font-semibold text-brand-700 transition-transform group-hover:translate-x-0.5">
          View →
        </span>
      </div>
    </Link>
  );
}

/** Strongest document first. */
const DOCUMENT_ORDER = [
  "title_deed",
  "consent_to_transfer",
  "sale_agreement",
  "witnessed_agreement",
  "survey",
  "zoning",
];
