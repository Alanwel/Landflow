import Link from "next/link";

import PageIntro from "@/components/PageIntro";
import { LAND_TENURES, TENURE_LABELS, TENURE_NOTES } from "@/lib/types";

export const metadata = {
  title: "Land tenure explained — mailo, freehold, leasehold, Uganda",
  description:
    "The five ways land is held in Uganda — mailo, freehold, leasehold, customary and agreement — and what each one means for the buyer.",
};

export default function LandTenurePage() {
  return (
    <main className="page py-12 sm:py-16">
      <PageIntro
        eyebrow="Uganda land guide"
        title="Land tenure, explained"
        lede="Before you argue about the price, know what you are actually buying. In Uganda there are five ways to hold land, and the difference between them is the difference between owning something and paying rent to a clan for 49 years."
      />

      <section className="mx-auto mt-12 max-w-3xl space-y-5">
        {LAND_TENURES.map((tenure) => (
          <div key={tenure} className="card card-pad">
            <h2 className="text-lg font-bold tracking-tight text-ink-900">
              {TENURE_LABELS[tenure] ?? tenure}
            </h2>
            <p className="mt-2 leading-relaxed text-ink-700">
              {TENURE_NOTES[tenure]}
            </p>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-12 max-w-3xl">
        <div className="card card-pad">
          <h2 className="text-lg font-bold tracking-tight text-ink-900">
            Which one is best?
          </h2>
          <p className="mt-3 leading-relaxed text-ink-700">
            <strong>Freehold</strong> is the strongest: full ownership, no
            time limit, and the only one that needs nobody else’s consent
            when you sell it. <strong>Leasehold</strong> is solid but it is a
            lease of 49 to 99 years — renewable, but renewable is not the
            same as owned.{" "}
            <strong>Mailo</strong> and <strong>customary</strong> land can be
            perfectly good land, and it can be perfectly secure, but the
            family and the clan have a say in every sale, and that is where
            disputes come from.{" "}
            <strong>Agreement</strong> means there is no registered title at
            all: you are buying somebody’s promise, and it is the one buyers
            most often regret.
          </p>
          <p className="mt-3 leading-relaxed text-ink-700">
            Every listing on LandFlow states its tenure, and you can filter
            the marketplace by it. If a seller has not stated one, the
            listing says so plainly — ask them before you pay anything.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          Read next
        </h2>
        <ul className="mt-4 space-y-2.5 leading-relaxed text-ink-700">
          <li>
            <Link href="/documents-explained" className="font-semibold text-brand-700">
              The documents explained
            </Link>{" "}
            — what a title deed is worth, and what a consent to transfer
            actually means.
          </li>
          <li>
            <Link href="/avoid-land-fraud" className="font-semibold text-brand-700">
              Avoid land fraud
            </Link>{" "}
            — the sentences a seller says when the land is being sold twice.
          </li>
          <li>
            <Link href="/how-it-works" className="font-semibold text-brand-700">
              How it works
            </Link>{" "}
            — browsing, enquiring, and checking the title.
          </li>
        </ul>
      </section>
    </main>
  );
}
