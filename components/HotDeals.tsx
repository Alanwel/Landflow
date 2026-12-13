import Image from "next/image";
import Link from "next/link";

import { formatUgx } from "@/lib/format";
import { LAND_TYPE_LABELS } from "@/lib/types";
import type { Listing } from "@/lib/types";

/**
 * The "hot deals" strip.
 *
 * Which listings are in it is decided in the DATABASE -- an admin switches
 * a listing on through admin_set_listing_deal(), and a deal can have an
 * expiry, so a promotion ends by itself.
 *
 * Nothing is shown when there are no deals. An empty strip with a heading
 * over it looks broken.
 */
export default function HotDeals({ deals }: { deals: Listing[] }) {
  if (deals.length === 0) return null;

  return (
    <section className="border-b border-black/8 bg-sand-50">
      <div className="page py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Hot deals</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Land the owner wants to sell now
            </h2>
          </div>
          <a href="#listings" className="text-sm font-semibold text-brand-700">
            See all land →
          </a>
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {deals.map((deal) => (
            <li key={deal.id}>
              <Link
                href={"/listings/" + deal.id}
                className="group card block overflow-hidden transition-all duration-150 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift"
              >
                {deal.coverUrl ? (
                  <Image
                    src={deal.coverUrl}
                    alt={`${LAND_TYPE_LABELS[deal.land_type] ?? "Land"} land for sale in ${deal.district}`}
                    width={1200}
                    height={750}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 23vw"
                    className="aspect-16/10 w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-16/10 w-full items-center justify-center bg-sand-100 text-3xl">
                    🏞️
                  </div>
                )}

                <div className="card-pad">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="badge badge-brand">Hot deal</span>
                    {deal.dealLabel ? (
                      <span className="badge badge-neutral">{deal.dealLabel}</span>
                    ) : null}
                    {deal.land_type ? (
                      <span className="text-xs text-ink-500">
                        {LAND_TYPE_LABELS[deal.land_type] ?? deal.land_type}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 font-semibold leading-snug text-ink-900 group-hover:text-brand-700">
                    {deal.title}
                  </h3>

                  <p className="mt-2 text-lg font-bold tracking-tight text-brand-700">
                    {formatUgx(deal.price)}
                  </p>

                  <p className="mt-1 text-sm text-ink-500">
                    {deal.location}, {deal.district}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
