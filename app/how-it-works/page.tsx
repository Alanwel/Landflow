import Link from "next/link";

import WhatsAppRequest from "@/components/WhatsAppRequest";
import { LAND_TENURES, TENURE_LABELS, TENURE_NOTES } from "@/lib/types";

export const metadata = { title: "How it works — LandFlow" };

const STEPS = [
  {
    n: "01",
    title: "Browse the marketplace",
    body: "Every listing on LandFlow is posted by the person who owns the land. Filter by region, type, tenure and price to find what you are looking for. There is no account needed to browse.",
    points: [
      "Search across every region of Uganda",
      "Filter by land type, tenure and maximum price",
      "Filter by plot size or by the documents the seller holds",
      "Save listings to come back to later",
    ],
  },
  {
    n: "02",
    title: "Send an enquiry",
    body: "Found something? Send the seller a message straight from the listing. Your name, email and question go to the owner — and nowhere else. No agents, no forms in the dark.",
    points: [
      "No account required to ask a question",
      "Your details go only to the seller",
      "You can see every enquiry you have sent",
    ],
  },
  {
    n: "03",
    title: "View it and check the title",
    body: "Agree a time to walk the land with the seller. Before you pay anybody, read the land title at the Lands office and make sure the name on it matches the name of the person selling you.",
    points: [
      "Always walk the boundaries",
      "Read the title before paying a deposit",
      "Never pay someone you have not met",
    ],
  },
];

/** Ported from the original static LandFlow — the Uganda Land Guide. */
const DO_THESE = [
  "Verify the land at URSB (Uganda Registration Services Bureau)",
  "Get consent from the family for mailo land transfers",
  "Use a lawyer for agreement drafting",
  "Visit the physical site before payment",
];

const AVOID_THESE = [
  "Do not buy without proper documentation",
  "Avoid buying disputed family land",
  "Do not pay the full amount before verification",
  "Avoid verbal agreements only",
];

export default function HowItWorks() {
  return (
    <main className="page py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow">How it works</p>
        <h1 className="mt-3 page-title">
          A land marketplace without the middlemen
        </h1>
        <p className="lede">
          LandFlow exists for one reason: to put a buyer and the person who owns
          the land in the same room, quickly, with the facts in writing.
        </p>
      </div>

      <ol className="mx-auto mt-12 max-w-3xl space-y-6">
        {STEPS.map((step) => (
          <li key={step.n} className="card card-pad">
            <div className="flex gap-5">
              <span className="font-mono text-lg font-bold text-brand-600">
                {step.n}
              </span>
              <div>
                <h2 className="text-lg font-semibold text-ink-900">
                  {step.title}
                </h2>
                <p className="mt-2 leading-relaxed text-ink-500">{step.body}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-ink-500">
                  {step.points.map((point) => (
                    <li key={point}>· {point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {/* ---------------------------------------------------------------- */}
      {/* The Uganda Land Guide — ported from the original static LandFlow.  */}
      {/* ---------------------------------------------------------------- */}
      <section className="mx-auto mt-16 max-w-5xl">
        <p className="eyebrow">Uganda land guide</p>
        <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
          Land tenure, explained
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-500">
          Before you argue about the price, know what you are actually buying.
          In Uganda there are four ways to hold land, and the difference between
          them is the difference between owning something and paying rent to a
          clan for 49 years.
        </p>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          {LAND_TENURES.map((tenure) => (
            <div key={tenure} className="card card-pad">
              <dt className="font-semibold text-ink-900">
                {TENURE_LABELS[tenure] ?? tenure}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink-500">
                {TENURE_NOTES[tenure]}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-5 text-sm leading-relaxed text-ink-500">
          Every listing on LandFlow states its tenure, and you can filter the
          marketplace by it. If a seller has not stated one, the listing says
          so plainly — ask them before you pay anything.
        </p>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* The buying tips — also ported from the original static LandFlow.    */}
      {/* ---------------------------------------------------------------- */}
      <section className="mx-auto mt-16 max-w-5xl">
        <div className="card card-pad">
          <p className="eyebrow">Before you pay</p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            Important tips for buying land in Uganda
          </h2>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-2 font-semibold text-brand-700">
                <span aria-hidden="true">✓</span> Do these
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-700">
                {DO_THESE.map((tip) => (
                  <li key={tip} className="flex gap-2.5">
                    <span aria-hidden="true" className="text-brand-600">
                      ✓
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-semibold text-ink-700">
                <span aria-hidden="true">✗</span> Avoid these
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-700">
                {AVOID_THESE.map((tip) => (
                  <li key={tip} className="flex gap-2.5">
                    <span aria-hidden="true" className="text-ink-500">
                      ✗
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* The WhatsApp line — for people the marketplace does not serve.     */}
      {/* ---------------------------------------------------------------- */}
      <section className="mx-auto mt-16 max-w-3xl">
        <WhatsAppRequest />
        <p className="mt-4 text-center text-sm leading-relaxed text-ink-500">
          The LandFlow team can also point you at verified lawyers, surveyors
          and URSB agents across Uganda.
        </p>
      </section>

      <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center">
        <h2 className="text-xl font-bold text-brand-900">
          Own land you want to sell?
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-brand-800">
          Posting is free and takes about two minutes. You decide who to reply
          to and when.
        </p>
        <Link href="/list-your-land" className="btn btn-primary mt-6">
          Post your land
        </Link>
      </div>
    </main>
  );
}
