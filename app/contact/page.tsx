import Link from "next/link";

import PageIntro from "@/components/PageIntro";
import { getContactEmail } from "@/lib/contact";
import { buildWhatsappLink } from "@/lib/whatsapp";

export const metadata = {
  title: "Contact LandFlow — WhatsApp and email",
  description:
    "Ask LandFlow anything about a listing, about buying land in Uganda, or about posting your own land. WhatsApp and email, both answered by a person.",
};

/**
 * Contact.
 *
 * WhatsApp and email, and no form.
 *
 * A form would need somewhere to land, a way to keep the spam out, and
 * somebody to read it. WhatsApp is how this market already talks, and the
 * line answers on every page of the site. So: one number, one address.
 */
export default function ContactPage() {
  const whatsapp = buildWhatsappLink();
  const email = getContactEmail();

  return (
    <main className="page py-12 sm:py-16">
      <PageIntro
        eyebrow="Contact"
        title="Ask us anything"
        lede="About a listing, about buying land in Uganda, or about posting your own land. Two ways to reach us, and a person on the other end of both."
      />

      <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
        {whatsapp ? (
          <div className="card card-pad flex flex-col">
            <h2 className="text-lg font-bold tracking-tight text-ink-900">
              WhatsApp
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">
              The fastest way to reach us. Send the listing link and your
              question — the message is already written for you.
            </p>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-6"
            >
              Open WhatsApp
            </a>
          </div>
        ) : null}

        {email ? (
          <div className="card card-pad flex flex-col">
            <h2 className="text-lg font-bold tracking-tight text-ink-900">
              Email
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">
              Better for documents, for a title you want us to look at, or
              for anything you would rather not write on a phone.
            </p>
            <a href={`mailto:${email}`} className="btn btn-secondary mt-6">
              {email}
            </a>
          </div>
        ) : null}
      </div>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          What to expect
        </h2>
        <ul className="mt-4 space-y-2.5 leading-relaxed text-ink-700">
          {[
            "A reply from a person, not an auto-responder.",
            "We will point you at URSB, a lawyer and a surveyor if that is what your question needs — we do not do those jobs ourselves.",
            "We will never ask you for money, a deposit or a password. If somebody claiming to be from LandFlow asks for any of those, it is not us.",
            "If you have posted land and want it removed, say so and it goes.",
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

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          If you are selling land
        </h2>
        <p className="mt-3 leading-relaxed text-ink-700">
          You do not need to talk to anyone first. Posting is free, it takes
          about two minutes, and you decide who to reply to and when. Add
          the tenure, the documents you hold and the plot size — those are
          the details buyers filter on, and they are the ones that make a
          listing worth a reply.
        </p>
        <Link href="/list-your-land" className="btn btn-primary mt-6">
          Post your land
        </Link>
      </section>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">
          Before you write to us
        </h2>
        <p className="mt-3 leading-relaxed text-ink-700">
          Some questions come up so often that the answers are already
          written down, and they are the ones worth reading before you ask.
        </p>
        <ul className="mt-4 space-y-2.5 leading-relaxed text-ink-700">
          <li>
            <Link href="/faq" className="font-semibold text-brand-700">
              Frequently asked questions
            </Link>{" "}
            — does LandFlow verify titles, do I need a lawyer, what is mailo?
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
            — what a title deed is worth, and what to do with it.
          </li>
        </ul>
      </section>
    </main>
  );
}
