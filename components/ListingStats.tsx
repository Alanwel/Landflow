import { formatUgx } from "@/lib/format";
import { DOCUMENT_LABELS, TENURE_LABELS, type Listing } from "@/lib/types";

/**
 * What is actually listed in a collection, right now.
 *
 * This is the honest part of a collection page: the number of plots, the
 * asking prices and the titles the sellers say they hold. It is computed
 * from the database rather than written by hand, so it can never claim a
 * district has fifty plots when it has three.
 */
export default function ListingStats({
  listings,
  noun = "listing",
}: {
  listings: Listing[];
  noun?: string;
}) {
  if (listings.length === 0) {
    return null;
  }

  const prices = listings
    .map((listing) => listing.price)
    .filter((price): price is number => typeof price === "number");

  const min = prices.length ? Math.min(...prices) : 0;
  const max = prices.length ? Math.max(...prices) : 0;

  const tenures = [
    ...new Set(
      listings
        .map((listing) => listing.land_tenure)
        .filter((tenure): tenure is string => Boolean(tenure)),
    ),
  ];

  const documents = [
    ...new Set(
      listings.flatMap((listing) => listing.documents ?? []),
    ),
  ];

  return (
    <div className="card card-pad">
      <h2 className="text-base font-bold tracking-tight text-ink-900">
        What is listed here right now
      </h2>

      <dl className="mt-4 grid gap-4 sm:grid-cols-3">
        <div>
          <dt className="text-xs font-semibold tracking-wide text-ink-500 uppercase">
            Listed
          </dt>
          <dd className="mt-1 text-lg font-semibold text-ink-900">
            {listings.length} {listings.length === 1 ? noun : noun + "s"}
          </dd>
        </div>

        {prices.length ? (
          <div>
            <dt className="text-xs font-semibold tracking-wide text-ink-500 uppercase">
              Asking
            </dt>
            <dd className="mt-1 text-lg font-semibold text-ink-900">
              {min === max
                ? formatUgx(min)
                : `${formatUgx(min)} – ${formatUgx(max)}`}
            </dd>
          </div>
        ) : null}

        {documents.length ? (
          <div>
            <dt className="text-xs font-semibold tracking-wide text-ink-500 uppercase">
              Documents held
            </dt>
            <dd className="mt-1 text-sm font-medium text-ink-900">
              {documents
                .map((document) => DOCUMENT_LABELS[document] ?? document)
                .join(", ")}
            </dd>
          </div>
        ) : null}
      </dl>

      {tenures.length ? (
        <p className="mt-4 text-sm leading-relaxed text-ink-500">
          Tenure stated by the sellers:{" "}
          {tenures.map((tenure) => TENURE_LABELS[tenure] ?? tenure).join(", ")}.
        </p>
      ) : (
        <p className="mt-4 text-sm leading-relaxed text-ink-500">
          No seller has stated a tenure on these listings yet. Ask before you
          pay anything.
        </p>
      )}
    </div>
  );
}
