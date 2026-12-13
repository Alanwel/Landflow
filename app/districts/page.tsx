import Link from "next/link";

import PageIntro from "@/components/PageIntro";
import { DISTRICT_PAGES } from "@/lib/collections";

export const metadata = {
  title: "Land for sale by district in Uganda — LandFlow",
  description:
    "Every live district on one page: Wakiso, Mukono, Luweero, Mpigi, Masaka and the rest of the Central region. Every listing is posted by the person who owns the land.",
};

/**
 * The district hub.
 *
 * Uganda's land is described by DISTRICT and AREA, not by "region". A buyer
 * does not ask for "the region"; they ask for land in Kasagati, which is in
 * Wakiso District. So the hub is a list of districts, and each one has its
 * own page with the land actually posted there.
 *
 * The list is the live one: it comes from ACTIVE_DISTRICT_REGION, so the
 * hub, the footer, the filter and the sitemap all move together.
 */
export default function DistrictsHubPage() {
  return (
    <main className="page py-12 sm:py-16">
      <PageIntro
        eyebrow="Districts"
        title="Land for sale by district"
        lede="Uganda is not one market. Land in Gulu and land in Wakiso are different products at different prices, with different tenures and different risks. Pick the district you are buying in — the area inside it is on every listing."
      />

      <ul className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
        {DISTRICT_PAGES.map((entry) => (
          <li key={entry.slug}>
            <Link
              href={entry.href}
              className="card card-pad group flex items-center justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift"
            >
              <div>
                <h2 className="font-semibold text-ink-900 group-hover:text-brand-700">
                  Land for sale in {entry.district}
                </h2>
                <p className="mt-1 text-sm text-ink-500">
                  Plots, farms and land for sale in {entry.district} District
                </p>
              </div>
              <span className="shrink-0 text-brand-700">→</span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          Before you buy in any district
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
