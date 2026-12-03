import Link from "next/link";

import PageIntro from "@/components/PageIntro";
import { DOCUMENT_GUIDE } from "@/lib/content";
import { DOCUMENT_LABELS, DOCUMENT_TYPES } from "@/lib/types";

export const metadata = {
  title: "The documents explained — LandFlow",
  description:
    "What a title deed, sale agreement, survey, zoning certificate and consent to transfer are actually worth, and what to do with each one before you pay for land in Uganda.",
};

/**
 * The documents.
 *
 * A listing says "Title deed" in a badge. This page says what that badge
 * is worth, and what to do about it — because a seller with a title deed and
 * a seller with a photocopy of a photocopy are not the same proposition.
 */
export default function DocumentsPage() {
  return (
    <main className="page py-12 sm:py-16">
      <PageIntro
        eyebrow="The paperwork"
        title="What each document is worth"
        lede="Every listing on LandFlow states which documents the seller holds. Here is what those words mean, what to do with them, and the order to do it in."
      />

      <section className="mx-auto mt-12 max-w-3xl space-y-5">
        {DOCUMENT_TYPES.map((document) => {
          const guide = DOCUMENT_GUIDE[document];
          if (!guide) return null;

          return (
            <div key={document} className="card card-pad">
              <h2 className="text-lg font-bold tracking-tight text-ink-900">
                {DOCUMENT_LABELS[document] ?? document}
              </h2>
              <p className="mt-2 leading-relaxed text-ink-700">{guide.what}</p>
              <p className="mt-3 rounded-lg bg-brand-50 p-4 text-sm leading-relaxed text-brand-900">
                <span className="font-semibold">What to do: </span>
                {guide.check}
              </p>
            </div>
          );
        })}
      </section>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          Which is strongest?
        </h2>
        <p className="mt-3 leading-relaxed text-ink-700">
          In rough order of how much they prove: a{" "}
          <strong>title deed</strong> first, then a{" "}
          <strong>consent to transfer</strong>, then a{" "}
          <strong>sale agreement</strong> drafted by a lawyer, then a{" "}
          <strong>witnessed agreement</strong>, then a{" "}
          <strong>survey</strong> and <strong>zoning</strong> documents. That
          is the order the badges appear in on a listing.
        </p>
        <p className="mt-3 leading-relaxed text-ink-700">
          Only the title deed proves ownership. The rest are important, and
          they are the paper that makes a sale safe — but a plot with a
          beautiful survey and no title is still a plot with no title.
        </p>
      </section>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          Read next
        </h2>
        <ul className="mt-4 space-y-2.5 leading-relaxed text-ink-700">
          <li>
            <Link href="/avoid-land-fraud" className="font-semibold text-brand-700">
              Avoid land fraud
            </Link>{" "}
            — the eight sentences that should make you stop.
          </li>
          <li>
            <Link href="/land-tenure" className="font-semibold text-brand-700">
              Land tenure, explained
            </Link>{" "}
            — the five ways land is held in Uganda.
          </li>
          <li>
            <Link href="/faq" className="font-semibold text-brand-700">
              Frequently asked questions
            </Link>{" "}
            — does LandFlow verify titles? Do I need a lawyer?
          </li>
        </ul>
      </section>
    </main>
  );
}
