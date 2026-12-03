import Link from "next/link";

import PageIntro from "@/components/PageIntro";
import { getContactEmail } from "@/lib/contact";

export const metadata = {
  title: "Terms of use — LandFlow",
  description:
    "The rules for using LandFlow: what the marketplace is and is not, who owns a listing, what happens when something goes wrong, and the law that applies.",
};

export default function TermsPage() {
  const email = getContactEmail();

  return (
    <main className="page py-12 sm:py-16">
      <PageIntro
        eyebrow="Legal"
        title="Terms of use"
        lede="What LandFlow is, what it is not, and what happens if something goes wrong. Plain words, because a contract nobody reads is not a contract."
      />

      <div className="mx-auto mt-12 max-w-3xl space-y-8 leading-relaxed text-ink-700">
        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            1. What LandFlow is
          </h2>
          <p className="mt-3">
            LandFlow is a marketplace. It puts people who want to buy land
            and people who own land in the same place, and it carries
            enquiries from the first to the second. It is not an estate
            agency, not a lawyer, not a valuer and not a financial service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            2. LandFlow is not a party to your sale
          </h2>
          <p className="mt-3">
            When you buy land through LandFlow, the contract is between you
            and the seller. LandFlow is not the buyer, not the seller, not
            the agent and not a party to any agreement you make. We are a
            noticeboard with a search engine and an inbox.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            3. We do not verify listings
          </h2>
          <p className="mt-3">
            Sellers state the tenure of their land and the documents they
            hold. LandFlow shows that on the listing. LandFlow does not
            inspect land, verify titles, value property or confirm that a
            seller is the owner. The full explanation is on the{" "}
            <Link href="/trust-and-safety" className="font-semibold text-brand-700">
              trust and safety
            </Link>{" "}
            page, and it is worth reading before you send anybody money.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            4. No money passes through us
          </h2>
          <p className="mt-3">
            LandFlow does not hold, transfer, hold on to or release deposits,
            and it does not take a commission. You pay the seller directly.
            Anyone asking you for a payment through LandFlow is not us.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            5. Your listing stays yours
          </h2>
          <p className="mt-3">
            You keep every right you had in the land and the photographs you
            upload. You give LandFlow permission to display your listing and
            your photos on this site, and to show your name as the seller.
            You can take the listing down at any time, and we can hide a
            listing we believe breaks the law or these rules.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            6. Keep it honest
          </h2>
          <ul className="mt-3 space-y-2.5">
            {[
              "Only post land you own, or land you have the right to sell.",
              "Describe the land honestly — the tenure, the documents, the size, the price.",
              "Do not post the same plot under several listings, and do not advertise land you are also selling through an agent.",
              "Do not use the site to defraud anybody. We will remove the listing, and we will ban the address.",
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
            7. What we are liable for
          </h2>
          <p className="mt-3">
            LandFlow is provided as it is. To the fullest extent the law
            allows, we are not liable for a listing being inaccurate, for a
            sale falling through, or for any loss you suffer as a result of
            relying on what a seller wrote. Nothing in these terms limits
            your rights under Ugandan consumer law, or excludes our liability
            for death or personal injury caused by our negligence.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            8. Ending it
          </h2>
          <p className="mt-3">
            You can stop using LandFlow and remove your listings whenever
            you like. We can suspend or ban an account that breaks these
            rules, that is banned by law, or that is used to defraud
            somebody.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            9. The law, and where to complain
          </h2>
          <p className="mt-3">
            These terms are governed by the laws of Uganda, and the courts of
            Uganda have jurisdiction. If something goes wrong, talk to us
            first{email ? (
              <>
                {" "}
                <a href={`mailto:${email}`} className="font-semibold text-brand-700">
                  by email
                </a>
              </>
            ) : null}
            . If we cannot sort it out, you can take it to the courts.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            10. Changes
          </h2>
          <p className="mt-3">
            We may change these terms. The date below is the date they were
            last updated, and the current version is always the one on this
            page.
          </p>
          <p className="mt-3 text-sm text-ink-500">Last updated: 3 December 2026</p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-ink-900">
            See also
          </h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link href="/privacy" className="font-semibold text-brand-700">
                Privacy policy
              </Link>{" "}
              — what we collect and what we do with it.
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
