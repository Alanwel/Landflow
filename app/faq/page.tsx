import Link from "next/link";

import PageIntro from "@/components/PageIntro";
import { FAQ_ITEMS } from "@/lib/content";
import { buildWhatsappLink } from "@/lib/whatsapp";

export const metadata = {
  title: "Frequently asked questions — LandFlow",
  description:
    "Does LandFlow verify land titles? Do I need a lawyer to buy land in Uganda? What is the difference between mailo and freehold land? The questions buyers ask most.",
};

export default function FaqPage() {
  const whatsapp = buildWhatsappLink();

  return (
    <main className="page py-12 sm:py-16">
      <PageIntro
        eyebrow="Questions"
        title="Frequently asked questions"
        lede="The things buyers ask before they send the first message. If yours is not here, ask it on WhatsApp and we will add it."
      />

      <section className="mx-auto mt-12 max-w-3xl">
        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.q}
              className="card card-pad group cursor-pointer [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex items-start justify-between gap-4 text-lg font-semibold text-ink-900">
                {item.q}
                <span
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-brand-600 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-ink-700">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          More reading
        </h2>
        <ul className="mt-4 space-y-2.5 leading-relaxed text-ink-700">
          <li>
            <Link href="/trust-and-safety" className="font-semibold text-brand-700">
              Trust and safety
            </Link>{" "}
            — what LandFlow checks, and what it never will.
          </li>
          <li>
            <Link href="/avoid-land-fraud" className="font-semibold text-brand-700">
              Avoid land fraud
            </Link>{" "}
            — the eight sentences that should make you stop.
          </li>
          <li>
            <Link href="/documents-explained" className="font-semibold text-brand-700">
              The documents explained
            </Link>{" "}
            — what a title deed is worth.
          </li>
          <li>
            <Link href="/land-tenure" className="font-semibold text-brand-700">
              Land tenure, explained
            </Link>{" "}
            — mailo, freehold, leasehold, customary and agreement.
          </li>
        </ul>
      </section>

      {whatsapp ? (
        <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center">
          <h2 className="text-xl font-bold text-brand-900">
            Your question is not here?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-brand-800">
            Ask it on WhatsApp. We will answer it, and we will add it to this
            page.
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
