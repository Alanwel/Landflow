import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";

import ListingGrid from "@/components/ListingGrid";
import ListingStats from "@/components/ListingStats";
import PageIntro from "@/components/PageIntro";
import { LAND_TYPE_PAGES, landTypeFromSlug } from "@/lib/collections";
import { getListings } from "@/lib/data";
import { LAND_TYPE_BLURBS, LAND_TYPE_LABELS } from "@/lib/types";
import { buildWhatsappLink } from "@/lib/whatsapp";

/**
 * One page per kind of land.
 *
 * "Agricultural land for sale in Uganda" is what somebody with a farm in
 * mind types into Google. The page carries the land of that type from every
 * district, and says what the type means in practice — what you can do with
 * it, and what the zoning decides.
 */

/**
 * The types this site has pages for. Knowing the list at build time lets
 * an address that is not on it be a real 404 rather than a page that
 * renders an empty shell with a 200 on it.
 */
export function generateStaticParams() {
  return LAND_TYPE_PAGES.map((entry) => ({ type: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type: slug } = await params;
  const type = landTypeFromSlug(slug);

  if (!type) {
    return { title: "Land type not found — LandFlow" };
  }

  const label = LAND_TYPE_LABELS[type] ?? type;

  return {
    title: `${label} land for sale in Uganda — LandFlow`,
    description: `${label} land for sale by district and area, posted by the owners themselves. Every listing states the tenure and the documents the seller holds.`,
  };
}

/**
 * The shell. The heading is known at build time and paints at once; the
 * listings are live data and stream in behind a Suspense boundary.
 */
export default async function LandTypePage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type: slug } = await params;
  const type = landTypeFromSlug(slug);

  // Thrown BEFORE anything is rendered, so the response is a real 404.
  if (!type) notFound();

  const label = LAND_TYPE_LABELS[type] ?? type;

  return (
    <main className="page py-12 sm:py-16">
      <PageIntro
        eyebrow="Type of land"
        title={`${label} land for sale`}
        lede={`${LAND_TYPE_BLURBS[type] ?? ""} Every listing below is posted by the person who owns the land, with the tenure and the documents stated before you enquire.`}
      />

      <Suspense fallback={<TypeSkeleton />}>
        <TypeListings type={type} label={label} />
      </Suspense>

      <TypeAdvice type={type} label={label} />
    </main>
  );
}

/** The live part: the land of this type that is posted right now. */
async function TypeListings({
  type,
  label,
}: {
  type: string;
  label: string;
}) {
  await connection();

  const listings = await getListings({ land_type: type });
  const whatsapp = buildWhatsappLink();

  return (
    <>
      <div className="mx-auto mt-12 max-w-5xl">
        {listings.length > 0 ? (
          <ListingStats listings={listings} />
        ) : (
          <div className="card card-pad">
            <h2 className="text-base font-bold tracking-tight text-ink-900">
              No {label.toLowerCase()} land is posted yet
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              LandFlow is new and the marketplace is still small. If you are
              looking for {label.toLowerCase()} land, tell us what you need and
              we will point you at it.
            </p>
            {whatsapp ? (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-5"
              >
                Tell us what you need
              </a>
            ) : null}
          </div>
        )}
      </div>

      <section id="listings" className="mx-auto mt-10 max-w-5xl scroll-mt-20">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {label} land for sale in Uganda
        </h2>
        <div className="mt-6">
          <ListingGrid filters={{ land_type: type }} />
        </div>
      </section>
    </>
  );
}

/** What to check, and the links to the other types. */
function TypeAdvice({ type, label }: { type: string; label: string }) {
  const others = LAND_TYPE_PAGES.filter((entry) => entry.type !== type);

  return (
    <>
      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          What to check before you buy {label.toLowerCase()} land
        </h2>
        <p className="mt-3 leading-relaxed text-ink-700">
          The type is what the seller says the land is for. What you are
          allowed to do with it is decided by the local council’s zoning, and
          the zoning certificate is one of the documents a listing can show
          you. Ask for it before you plan anything.
        </p>
        <ul className="mt-4 space-y-2.5 leading-relaxed text-ink-700">
          {[
            "Ask for the zoning certificate and check what it allows.",
            "Read the title deed and compare the name on it with the seller's national ID.",
            "Verify the title at URSB.",
            "Walk the boundaries — for any land, the fence is often not where the title says.",
            "Have a lawyer draft the sale agreement.",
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
          <Link href="/documents-explained" className="font-semibold text-brand-700">
            What each document is worth →
          </Link>
        </p>
      </section>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          Other kinds of land
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {others.map((entry) => (
            <li key={entry.slug}>
              <Link href={entry.href} className="btn btn-sm btn-secondary">
                {LAND_TYPE_LABELS[entry.type] ?? entry.type}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4">
          <Link href="/land-for-sale" className="font-semibold text-brand-700">
            All types →
          </Link>
        </p>
      </section>
    </>
  );
}

/** The shell that shows while the listings are being read. */
function TypeSkeleton() {
  return (
    <div className="mx-auto mt-12 max-w-5xl">
      <div className="h-40 rounded-2xl bg-sand-100" />
    </div>
  );
}
