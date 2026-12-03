import Link from "next/link";

import PageIntro from "@/components/PageIntro";
import { getContactEmail } from "@/lib/contact";

export const metadata = {
  title: "Privacy policy — LandFlow",
  description:
    "What LandFlow collects, why, how long it keeps it, and how to have it deleted. Written for Uganda and the Data Protection and Privacy Act, 2022.",
};

export default function PrivacyPage() {
  const email = getContactEmail();

  return (
    <main className="page py-12 sm:py-16">
      <PageIntro
        eyebrow="Legal"
        title="Privacy policy"
        lede="What this site collects, why, how long it keeps it, and how to make it stop. Written plainly, because a privacy notice nobody can read is not a privacy notice."
      />

      <div className="mx-auto mt-12 max-w-3xl space-y-8 leading-relaxed text-ink-700">
        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            Who is in charge of your data
          </h2>
          <p className="mt-3">
            LandFlow, the land marketplace operated from Uganda. We are the
            data controller for everything described on this page. If you
            need to reach us about any of it, email us{email ? (
              <>
                {" "}
                <a href={`mailto:${email}`} className="font-semibold text-brand-700">
                  {email}
                </a>
              </>
            ) : null}
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            What we collect
          </h2>
          <ul className="mt-3 space-y-2.5">
            {[
              "If you browse the marketplace without an account: nothing. No cookies are set for tracking, no profile is built, and we do not run third-party advertising trackers.",
              "If you post land: your name, your email address, and the listing itself — the title, description, price, location, tenure, documents, plot size and the photos you upload.",
              "If you send an enquiry: your name, your email address, your message, and which listing you asked about.",
              "If you create an account: your email address and a hashed password. We never store the password itself, and we never see it.",
              "Server logs: the usual technical record — IP address, browser, the page requested, the time. Kept short and used only to keep the site running and to stop abuse.",
            ].map((point) => (
              <li key={point} className="flex gap-2.5">
                <span aria-hidden="true" className="text-brand-600">
                  •
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            Why we hold it
          </h2>
          <ul className="mt-3 space-y-2.5">
            {[
              "Your listing is on the marketplace because you asked us to put it there.",
              "An enquiry reaches the seller because you asked us to send it.",
              "Account details exist so you can sign in and manage what you posted.",
              "Server logs and rate limits exist so the site stays up and so nobody can flood it with junk.",
            ].map((point) => (
              <li key={point} className="flex gap-2.5">
                <span aria-hidden="true" className="text-brand-600">
                  •
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3">
            We do not sell your data, and we do not share it with advertisers.
            We share it with the seller you contacted — that is the whole
            point of the enquiry — and with our hosting and email providers,
            who process it on our instructions.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            How long we keep it
          </h2>
          <p className="mt-3">
            A live listing stays up until you remove it or we hide it.
            Enquiries are kept for as long as the listing they belong to, and
            for up to 12 months after that. An account that has not been used
            for 12 months is deleted. Server logs are kept for 30 days. When
            you ask us to delete something, we do it within 30 days.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            Your rights
          </h2>
          <p className="mt-3">
            Under Uganda’s Data Protection and Privacy Act, 2022, you can ask
            us to show you what we hold about you, correct it, delete it, or
            stop using it, and you can complain to the Data Protection and
            Privacy Commissioner. Email us and we will deal with it. We do
            not discriminate against people who exercise these rights, and
            you do not have to give up using the site to ask.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            Photos
          </h2>
          <p className="mt-3">
            Photos you upload are stored publicly, because that is what makes
            a listing work — anyone can see them without an account. Do not
            upload anything you have no right to share, and do not upload
            anything of a person without their permission.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            Children
          </h2>
          <p className="mt-3">
            This is a service for adults dealing in land. We do not knowingly
            collect information from anyone under 18, and if we discover that
            we have, we delete it.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            Changes to this page
          </h2>
          <p className="mt-3">
            If this policy changes, the new version is on this page. The
            date below is the date it was last updated.
          </p>
          <p className="mt-3 text-sm text-ink-500">Last updated: 3 December 2026</p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            See also
          </h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link href="/terms" className="font-semibold text-brand-700">
                Terms of use
              </Link>{" "}
              — the rules of using LandFlow.
            </li>
            <li>
              <Link href="/contact" className="font-semibold text-brand-700">
                Contact
              </Link>{" "}
              — WhatsApp and email.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
