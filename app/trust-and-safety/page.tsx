import Link from "next/link";

import PageIntro from "@/components/PageIntro";
import { getContactEmail } from "@/lib/contact";
import { buildWhatsappLink } from "@/lib/whatsapp";

export const metadata = {
  title: "Trust and safety — LandFlow",
  description:
    "What LandFlow checks, what it does not check, and what you must check yourself before you pay a deposit for land in Uganda.",
};

export default function TrustPage() {
  const whatsapp = buildWhatsappLink();
  const email = getContactEmail();

  return (
    <main className="page py-12 sm:py-16">
      <PageIntro
        eyebrow="Trust and safety"
        title="What we check, and what you must check"
        lede="Any website that tells you it has verified a land title for free is selling you something. This page says plainly what LandFlow does, what it does not do, and what you have to do yourself."
      />

      <section className="mx-auto mt-12 max-w-3xl">
        <div className="card card-pad">
          <h2 className="text-lg font-bold tracking-tight text-brand-700">
            What LandFlow does
          </h2>
          <ul className="mt-4 space-y-2.5 leading-relaxed text-ink-700">
            {[
              "Every listing must state its land tenure, or say plainly that the seller has not stated one.",
              "Every listing must state which documents the seller holds — a title deed, a sale agreement, a consent to transfer, a survey, or nothing at all.",
              "Every listing names the seller. You can see who posted it before you send them a message.",
              "Your enquiry goes to that seller and nowhere else. LandFlow keeps no copy of the conversation.",
              "LandFlow never handles money. There is no wallet, no deposit, no escrow and no way for us to take your money.",
              "Operators and admins can hide a listing that turns out to be trouble, and ban an address from the platform.",
              "Sign-ups and enquiries are rate limited, the site is served with a strict content security policy, and every page is served over HTTPS.",
            ].map((point) => (
              <li key={point} className="flex gap-2.5">
                <span aria-hidden="true" className="text-brand-600">
                  ✓
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card card-pad mt-6">
          <h2 className="text-lg font-bold tracking-tight text-ink-900">
            What LandFlow does not do
          </h2>
          <ul className="mt-4 space-y-2.5 leading-relaxed text-ink-700">
            {[
              "It does not verify titles. A title is checked at URSB, by a lawyer and by a surveyor — three professionals you should pay yourself, and pay directly rather than through whoever is selling you the land.",
              "It does not inspect the land, walk the boundaries or confirm that the seller is the owner.",
              "It does not give legal or financial advice, and it is not an estate agency.",
              "It does not hold, hold on to, or release a deposit.",
              "It does not guarantee that a listing is accurate. It guarantees that you can see what the seller claimed, and what they did not.",
            ].map((point) => (
              <li key={point} className="flex gap-2.5">
                <span aria-hidden="true" className="text-ink-400">
                  ✗
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          The checks that are yours to make
        </h2>
        <p className="mt-3 leading-relaxed text-ink-700">
          Nobody online can do these for you. They take a day and they are
          the difference between owning a plot and owning a story.
        </p>
        <ol className="mt-5 space-y-4">
          {[
            ["Read the title deed.", "Compare the name on it against the seller's national ID. If they are not the same name, you need a power of attorney from that person, drafted by a lawyer."],
            ["Verify it at URSB.", "The Uganda Registration Services Bureau can confirm the title is real, that it has not already been sold, and that it is not under a caveat."],
            ["Walk the boundaries.", "With the seller, and with the neighbours if you can. Note who is using the land and who has a gate on it."],
            ["Get the family's consent.", "On mailo and customary land every family member with an interest has to agree, in writing."],
            ["Have a lawyer draft the sale agreement.", "Both of you sign it. It names the plot, the price, the deposit, the balance and the registration date."],
            ["Pay a small deposit only after all of that.", "Never the full amount. Never to a number that does not belong to the person on the title."],
          ].map(([title, body], index) => (
            <li key={title} className="card card-pad flex gap-4">
              <span className="font-mono text-sm font-bold text-brand-600">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-semibold text-ink-900">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                  {body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto mt-12 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          Something wrong? Tell us.
        </h2>
        <p className="mt-3 leading-relaxed text-ink-700">
          A listing that is being sold twice, a seller using a stolen
          identity, a photo that belongs to somebody else, or an enquiry
          that looks like it was sent by somebody pretending to be us —
          tell us and we will look at it. You can reach us on WhatsApp
          {whatsapp ? (
            <>
              {" "}
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-700"
              >
                on WhatsApp
              </a>
            </>
          ) : null}
          {email ? (
            <>
              , by{" "}
              <a href={`mailto:${email}`} className="font-semibold text-brand-700">
                email
              </a>
            </>
          ) : null}
          , or through{" "}
          <Link href="/contact" className="font-semibold text-brand-700">
            the contact page
          </Link>
          . If a listing turns out to be trouble, we hide it while we look.
        </p>
      </section>

      <section className="mx-auto mt-12 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          Read next
        </h2>
        <ul className="mt-4 space-y-2.5 leading-relaxed text-ink-700">
          <li>
            <Link href="/avoid-land-fraud" className="font-semibold text-brand-700">
              Avoid land fraud
            </Link>{" "}
            — the sentences a seller says when the land is being sold twice.
          </li>
          <li>
            <Link href="/documents-explained" className="font-semibold text-brand-700">
              The documents explained
            </Link>{" "}
            — what each document is worth.
          </li>
          <li>
            <Link href="/land-tenure" className="font-semibold text-brand-700">
              Land tenure, explained
            </Link>{" "}
            — mailo, freehold, leasehold, customary and agreement.
          </li>
        </ul>
      </section>
    </main>
  );
}
