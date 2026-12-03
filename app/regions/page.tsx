import Link from "next/link";

import PageIntro from "@/components/PageIntro";
import { REGION_PAGES } from "@/lib/collections";
import { REGIONS } from "@/lib/types";

export const metadata = {
  title: "Land for sale by region in Uganda — LandFlow",
  description:
    "Every region of Uganda on one page: Kampala, Wakiso, Mukono, Jinja, Mbale, Mbarara, Gulu and Fort Portal. Every listing is posted by the person who owns the land.",
};

/**
 * The region hub.
 *
 * The eight regions LandFlow covers, each one linking to its own page with
 * the land actually for sale there. It is the map of the marketplace, and
 * the page a search engine starts from when somebody asks where the land
 * is.
 */
export default function RegionsHubPage() {
  return (
    <main className="page py-12 sm:py-16">
      <PageIntro
        eyebrow="Regions"
        title="Land for sale by region"
        lede="Uganda is not one market. Land in Gulu and land in Wakiso are different products at different prices, with different tenures and different risks. Pick the region you are buying in."
      />

      <ul className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
        {REGION_PAGES.map((entry) => (
          <li key={entry.slug}>
            <Link
              href={entry.href}
              className="card card-pad group flex items-center justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift"
            >
              <div>
                <h2 className="font-semibold text-ink-900 group-hover:text-brand-700">
                  Land for sale in {entry.region}
                </h2>
                <p className="mt-1 text-sm text-ink-500">
                  Plots, farms and land for sale in {entry.region}
                </p>
              </div>
              <span className="shrink-0 text-brand-700">→</span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          Before you buy in any region
        </h2>
        <p className="mt-3 leading-relaxed text-ink-700">
          Wherever the land is, the rules are the same: the title is checked
          at URSB, the sale agreement is drafted by a lawyer, and the deposit
          is small and paid late.
        </p>
        <ul className="mt-4 space-y-2.5 leading-relaxed text-ink-700">
          <li>
            <Link href="/avoid-land-fraud" className="font-semibold text-brand-700">
              Avoid land fraud
            </Link>{" "}
            — the sentences that should make you stop.
          </li>
          <li>
            <Link href="/land-tenure" className="font-semibold text-brand-700">
              Land tenure, explained
            </Link>{" "}
            — mailo, freehold, leasehold, customary and agreement.
          </li>
          <li>
            <Link href="/documents-explained" className="font-semibold text-brand-700">
              The documents explained
            </Link>{" "}
            — what a title deed is worth.
          </li>
        </ul>
      </section>
    </main>
  );
}
