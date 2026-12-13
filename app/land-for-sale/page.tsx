import Link from "next/link";

import PageIntro from "@/components/PageIntro";
import { LAND_TYPE_PAGES } from "@/lib/collections";
import { LAND_TYPE_BLURBS, LAND_TYPE_LABELS } from "@/lib/types";

export const metadata = {
  title: "Land for sale by type in Uganda — LandFlow",
  description:
    "Residential, commercial, agricultural, industrial and more — every kind of land on LandFlow, posted by the owner, with the tenure and the documents stated.",
};

/**
 * The land-type hub.
 *
 * The same job as the district hub, for the other half of how people look for
 * land: not where, but what for.
 */
export default function LandTypeHubPage() {
  return (
    <main className="page py-12 sm:py-16">
      <PageIntro
        eyebrow="Type"
        title="Land for sale by type"
        lede="A homestead, a farm, a shop plot or a warehouse yard — the type of land decides what you can do with it, and the zoning decides whether you are allowed. Start here."
      />

      <ul className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
        {LAND_TYPE_PAGES.map((entry) => (
          <li key={entry.slug}>
            <Link
              href={entry.href}
              className="card card-pad group flex items-center justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift"
            >
              <div>
                <h2 className="font-semibold text-ink-900 group-hover:text-brand-700">
                  {LAND_TYPE_LABELS[entry.type] ?? entry.type} land for sale
                </h2>
                <p className="mt-1 text-sm text-ink-500">
                  {LAND_TYPE_BLURBS[entry.type]}
                </p>
              </div>
              <span className="shrink-0 text-brand-700">→</span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          One more thing about type
        </h2>
        <p className="mt-3 leading-relaxed text-ink-700">
          The type a seller writes is their description. What you are allowed
          to build is decided by the local council’s zoning, and zoning
          documents are one of the things a listing can show you. Ask for
          them before you plan anything.
        </p>
        <p className="mt-3 leading-relaxed text-ink-700">
          <Link href="/documents-explained" className="font-semibold text-brand-700">
            What each document is worth →
          </Link>
        </p>
      </section>
    </main>
  );
}
