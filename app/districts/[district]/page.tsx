import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";

import ListingGrid from "@/components/ListingGrid";
import ListingStats from "@/components/ListingStats";
import PageIntro from "@/components/PageIntro";
import { DISTRICT_PAGES, districtFromSlug } from "@/lib/collections";
import { getListings } from "@/lib/data";
import { LAND_TYPE_BLURBS, LAND_TYPE_LABELS, type LandType } from "@/lib/types";
import { buildWhatsappLink } from "@/lib/whatsapp";

/**
 * One page per district.
 *
 * This is the page that answers "land for sale in Wakiso", which is what a
 * buyer in Wakiso types into Google. It is not a filtered copy of the
 * homepage: it says what is actually listed in that district, computed from
 * the database, and it carries the buying guidance that applies to every
 * district in Uganda.
 */

/**
 * The districts this site has pages for.
 *
 * Knowing the list at build time lets the heading be prerendered, and it
 * lets an address that is not on the list be a real 404 instead of a page
 * that renders an empty shell with a 200 on it. Google treats a soft 404
 * as a duplicate of another page, which is exactly what a junk URL is.
 */
export function generateStaticParams() {
  return DISTRICT_PAGES.map((entry) => ({ district: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ district: string }>;
}) {
  const { district: slug } = await params;
  const name = districtFromSlug(slug);

  if (!name) {
    return { title: "District not found — LandFlow" };
  }

  return {
    title: `Land for sale in ${name} District, Uganda — LandFlow`,
    description: `Plots, farms and land for sale in ${name} District, Uganda. Every listing states the area it is in, its tenure and the documents the seller holds.`,
  };
}

/**
 * The shell.
 *
 * The heading is known at build time, so it is static and paints at once.
 * The listings are live data, so they stream in behind a Suspense
 * boundary — the same pattern the homepage uses.
 */
export default async function DistrictPage({
  params,
}: {
  params: Promise<{ district: string }>;
}) {
  const { district: slug } = await params;
  const name = districtFromSlug(slug);

  // Thrown BEFORE anything is rendered, so the response is a real 404
  // rather than a 200 with an empty page in it.
  if (!name) notFound();

  return (
    <main className="page py-12 sm:py-16">
      <PageIntro
        eyebrow="District"
        title={`Land for sale in ${name}`}
        lede={`Every plot, farm and piece of land currently posted for sale in ${name} District. The seller is the person who owns it — you talk to them directly, and you can see the area, the tenure and the documents before you send a word.`}
      />

      <Suspense fallback={<DistrictSkeleton />}>
        <DistrictListings name={name} />
      </Suspense>

      <DistrictAdvice name={name} />
    </main>
  );
}

/** The live part: what is actually posted in this district, right now. */
async function DistrictListings({ name }: { name: string }) {
  // The listings are live data and the session cookie is read while
  // querying them, so this has to happen inside a request.
  await connection();

  const listings = await getListings({ district: name });
  const whatsapp = buildWhatsappLink();

  // The land types actually posted in this district, so the page says
  // something true rather than listing every type there is.
  const typesHere = [
    ...new Set(listings.map((listing) => listing.land_type)),
  ].filter((type): type is LandType => Boolean(type));

  // The areas agents actually use inside this district.
  const areasHere = [
    ...new Set(
      listings
        .map((listing) => listing.location)
        .filter((location): location is string => Boolean(location)),
    ),
  ].slice(0, 12);

  return (
    <>
      <div className="mx-auto mt-12 max-w-5xl">
        {listings.length > 0 ? (
          <ListingStats listings={listings} />
        ) : (
          <div className="card card-pad">
            <h2 className="text-base font-bold tracking-tight text-ink-900">
              Nothing is posted in {name} yet
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              LandFlow is new and the marketplace is still small. If you are
              looking for land in {name}, tell us what you need and we will
              point you at it — or post it yourself, free.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {whatsapp ? (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Tell us what you need
                </a>
              ) : null}
              <Link href="/list-your-land" className="btn btn-secondary">
                Post land in {name}
              </Link>
            </div>
          </div>
        )}
      </div>

      {areasHere.length > 0 ? (
        <section className="mx-auto mt-10 max-w-5xl">
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            Where in {name} the land is
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {areasHere.map((area) => (
              <li key={area}>
                <span className="badge badge-neutral">{area}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section id="listings" className="mx-auto mt-10 max-w-5xl scroll-mt-20">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {listings.length > 0
            ? `Land for sale in ${name}`
            : `All land in ${name}`}
        </h2>
        <div className="mt-6">
          <ListingGrid filters={{ district: name }} />
        </div>
      </section>

      {typesHere.length > 0 ? (
        <section className="mx-auto mt-14 max-w-5xl">
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            What kind of land is posted in {name}
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {typesHere.map((type) => (
              <li key={type}>
                <Link
                  href={`/land-for-sale/${type}`}
                  className="card card-pad block transition-all duration-150 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift"
                >
                  <h3 className="font-semibold text-ink-900">
                    {LAND_TYPE_LABELS[type] ?? type} land
                  </h3>
                  <p className="mt-1 text-sm text-ink-500">
                    {LAND_TYPE_BLURBS[type]}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}

/** The advice that applies to every district, plus the links to the others. */
function DistrictAdvice({ name }: { name: string }) {
  const others = DISTRICT_PAGES.filter((entry) => entry.district !== name);

  return (
    <>
      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          Before you pay for land in {name}
        </h2>
        <p className="mt-3 leading-relaxed text-ink-700">
          The rules do not change from one district to the next. What changes
          is the price, the road, and how much of the paperwork the seller
          actually has.
        </p>
        <ul className="mt-4 space-y-2.5 leading-relaxed text-ink-700">
          {[
            "Read the title deed and compare the name on it with the seller's national ID.",
            "Verify the title at URSB — the Uganda Registration Services Bureau.",
            "Walk the boundaries, with the neighbours if you can.",
            "On mailo or customary land, get the family's consent in writing.",
            "Have a lawyer draft the sale agreement, and pay a small deposit only after.",
          ].map((point) => (
            <li key={point} className="flex gap-2.5">
              <span aria-hidden="true" className="text-brand-600">
                ✓
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5">
          <Link href="/avoid-land-fraud" className="font-semibold text-brand-700">
            The full guide to avoiding land fraud →
          </Link>
        </p>
      </section>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          Land in other districts
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {others.map((entry) => (
            <li key={entry.slug}>
              <Link href={entry.href} className="btn btn-sm btn-secondary">
                {entry.district}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4">
          <Link href="/districts" className="font-semibold text-brand-700">
            All districts →
          </Link>
        </p>
      </section>
    </>
  );
}

/** The shell that shows while the listings are being read. */
function DistrictSkeleton() {
  return (
    <div className="mx-auto mt-12 max-w-5xl">
      <div className="h-40 rounded-2xl bg-sand-100" />
    </div>
  );
}
