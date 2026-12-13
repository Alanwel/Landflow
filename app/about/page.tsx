import Link from "next/link";

import PageIntro from "@/components/PageIntro";
import { buildWhatsappLink } from "@/lib/whatsapp";

export const metadata = {
  title: "About LandFlow — land for sale in Uganda",
  description:
    "LandFlow is a Ugandan land marketplace where every listing is posted by the person who owns the land. No agents, no commission, no commission-free promises.",
};

/**
 * About LandFlow.
 *
 * The one thing this page has to do is be believable. A buyer who is about
 * to send money to a stranger will read this page looking for the catch,
 * so the catch is stated here rather than hidden.
 */
export default function AboutPage() {
  const whatsapp = buildWhatsappLink();

  return (
    <main className="page py-12 sm:py-16">
      <PageIntro
        eyebrow="About"
        title="A land marketplace without the middlemen"
        lede="LandFlow exists for one reason: to put a buyer and the person who owns the land in the same room, quickly, with the facts in writing."
      />

      <div className="mx-auto mt-12 max-w-3xl space-y-10 leading-relaxed text-ink-700">
        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            The problem
          </h2>
          <p className="mt-3">
            Land in Uganda is sold in the dark. A poster photographs a plot on
            a phone, a broker re-photographs it, and the price goes up by a
            third. The seller has no way to reach buyers beyond the people
            they already know. The buyer cannot tell a title deed from a
            photocopy of a photocopy, because nothing on the listing says
            which is which.
          </p>
          <p className="mt-3">
            So people pay for information they cannot check, and sellers give
            away their land for a commission they did not agree to.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            What LandFlow does
          </h2>
          <ul className="mt-3 space-y-2.5">
            {[
              "Every listing is posted by the person who owns the land.",
              "Every listing states its tenure — and says so plainly when the seller has not stated one.",
              "Every listing shows which documents the seller actually holds.",
              "You can filter by district, land type, tenure, plot size, price and document.",
              "Enquiries go straight to the seller. No broker, no commission, no middleman reading your message.",
              "Posting is free, and you decide who to reply to and when.",
            ].map((point) => (
              <li key={point} className="flex gap-2.5">
                <span aria-hidden="true" className="text-brand-600">
                  ✓
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            What LandFlow does not do
          </h2>
          <p className="mt-3">This part matters more than the part above.</p>
          <ul className="mt-3 space-y-2.5">
            {[
              "It does not verify land titles. Nobody can, online. A title is checked at URSB, by a lawyer and by a surveyor.",
              "It does not handle your money. You pay the seller, and you pay your own lawyer and surveyor.",
              "It does not give legal advice, and it is not an estate agency.",
              "It does not buy land on your behalf or broker a deal.",
            ].map((point) => (
              <li key={point} className="flex gap-2.5">
                <span aria-hidden="true" className="text-ink-400">
                  ✗
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4">
            What LandFlow does do is remove the one thing that made buying
            land online dangerous: the guesswork. You can see the tenure and
            the documents before you send a single message.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            Who is behind it
          </h2>
          <p className="mt-3">
            LandFlow is built and run from Uganda. The people behind it answer
            their own phone, they read the messages that come in, and they
            hide listings that turn out to be trouble.
          </p>
          <p className="mt-3">
            If you find a listing that should not be here, or you think
            something on the site is misleading, please tell us. That is the
            whole job: keeping the marketplace honest enough to trust.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            Where to go next
          </h2>
          <ul className="mt-3 space-y-2.5">
            <li>
              <Link href="/trust-and-safety" className="font-semibold text-brand-700">
                How we handle trust and safety
              </Link>{" "}
              — what is checked, what is not, and what you must check yourself.
            </li>
            <li>
              <Link href="/avoid-land-fraud" className="font-semibold text-brand-700">
                Avoid land fraud
              </Link>{" "}
              — the sentences a seller says when the land is being sold twice.
            </li>
            <li>
              <Link href="/land-tenure" className="font-semibold text-brand-700">
                Land tenure, explained
              </Link>{" "}
              — mailo, freehold, leasehold, customary and agreement.
            </li>
            <li>
              <Link href="/contact" className="font-semibold text-brand-700">
                Contact us
              </Link>{" "}
              — WhatsApp and email, answered by a person.
            </li>
          </ul>
        </section>

        {whatsapp ? (
          <div className="rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center">
            <h2 className="text-xl font-bold text-brand-900">
              Have a question about a listing?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-brand-800">
              Send it on WhatsApp. A person reads every message.
            </p>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-6"
            >
              Ask on WhatsApp
            </a>
          </div>
        ) : null}
      </div>
    </main>
  );
}
