import Image from "next/image";

import type { Sponsor } from "@/lib/sponsors";

/**
 * The homepage sponsor strip.
 *
 * One slim row under the hero. It is deliberately quiet — a sponsor is a
 * guest on the site, not the main event. It carries a visible SPONSORED
 * label, because a buyer who cannot tell an ad from a listing is a buyer
 * we have lied to.
 */
export default function SponsorStrip({
  sponsors,
}: {
  sponsors: Sponsor[];
}) {
  if (sponsors.length === 0) return null;

  return (
    <section aria-label="Sponsored partners" className="page pt-10">
      <div className="rounded-2xl border border-black/8 bg-sand-100/80 px-5 py-4 sm:px-6">
        <ul className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          {sponsors.map((sponsor) => (
            <li
              key={sponsor.id}
              className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2"
            >
              <span className="badge badge-neutral shrink-0 text-[10px] tracking-[0.12em] uppercase">
                Sponsored
              </span>

              {sponsor.logoUrl ? (
                <Image
                  src={sponsor.logoUrl}
                  alt={sponsor.name}
                  width={120}
                  height={40}
                  className="h-9 w-auto shrink-0 object-contain"
                />
              ) : (
                <span className="shrink-0 font-semibold text-ink-900">
                  {sponsor.name}
                </span>
              )}

              <span className="text-sm text-ink-700">{sponsor.service}</span>

              <a
                href={sponsor.href}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="text-sm font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2 hover:decoration-brand-600"
              >
                {sponsor.contactLabel} →
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
