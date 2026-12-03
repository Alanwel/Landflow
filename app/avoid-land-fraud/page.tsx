import Link from "next/link";

import PageIntro from "@/components/PageIntro";
import { AVOID_THESE, BUYING_CHECKLIST, DO_THESE, RED_FLAGS } from "@/lib/content";
import { buildWhatsappLink } from "@/lib/whatsapp";

export const metadata = {
  title: "Avoid land fraud — LandFlow",
  description:
    "The sentences a seller says when the land is being sold twice or by somebody who does not own it, and the order of checks to make before you pay a deposit in Uganda.",
};

export default function AvoidFraudPage() {
  const whatsapp = buildWhatsappLink();

  return (
    <main className="page py-12 sm:py-16">
      <PageIntro
        eyebrow="Buying safely"
        title="How to avoid being sold land twice"
        lede="Land fraud in Uganda is rarely clever. It is a plain sentence, said in a hurry, that asks you to skip the one check that would have stopped you. Here are the sentences, and what is behind them."
      />

      <section className="mx-auto mt-12 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          Eight sentences that should make you stop
        </h2>
        <p className="mt-3 leading-relaxed text-ink-500">
          A seller who is honest does not say these. Take them as a reason to
          slow down — not as proof of anything, but as a reason to check.
        </p>

        <ul className="mt-6 space-y-4">
          {RED_FLAGS.map((flag) => (
            <li key={flag.sign} className="card card-pad">
              <p className="text-lg font-semibold text-ink-900">
                “{flag.sign}”
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                {flag.why}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          Do these
        </h2>
        <ul className="mt-4 space-y-2.5 leading-relaxed text-ink-700">
          {DO_THESE.map((tip) => (
            <li key={tip} className="flex gap-2.5">
              <span aria-hidden="true" className="text-brand-600">
                ✓
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-xl font-bold tracking-tight text-ink-900">
          Avoid these
        </h2>
        <ul className="mt-4 space-y-2.5 leading-relaxed text-ink-700">
          {AVOID_THESE.map((tip) => (
            <li key={tip} className="flex gap-2.5">
              <span aria-hidden="true" className="text-ink-400">
                ✗
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          The order of the checks
        </h2>
        <p className="mt-3 leading-relaxed text-ink-500">
          Most money is lost by people who check the title <em>after</em>
          paying the deposit. The order below matters more than the items in
          it.
        </p>

        <ol className="mt-6 space-y-4">
          {BUYING_CHECKLIST.map((item, index) => (
            <li key={item.step} className="card card-pad flex gap-4">
              <span className="font-mono text-sm font-bold text-brand-600">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-semibold text-ink-900">{item.step}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                  {item.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto mt-14 max-w-3xl">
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
            <Link href="/land-tenure" className="font-semibold text-brand-700">
              Land tenure, explained
            </Link>{" "}
            — the five ways land is held in Uganda.
          </li>
          <li>
            <Link href="/trust-and-safety" className="font-semibold text-brand-700">
              Trust and safety
            </Link>{" "}
            — what LandFlow checks, and what it never will.
          </li>
        </ul>
      </section>

      {whatsapp ? (
        <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center">
          <h2 className="text-xl font-bold text-brand-900">
            Not sure about a listing?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-brand-800">
            Send us the link and what you are worried about. We will tell you
            whether what you are describing is a normal sale or a red flag.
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
    </main>
  );
}
