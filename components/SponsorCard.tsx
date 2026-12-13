import Image from "next/image";

import type { Sponsor } from "@/lib/sponsors";

/**
 * A sponsor card.
 *
 * Used on a listing page and on a guide page. It sits with the advice, not
 * with the land: it has no price, no photograph of land and no listing
 * wording, and the SPONSORED label is always there.
 */
export default function SponsorCard({
  sponsor,
  className = "",
}: {
  sponsor: Sponsor;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-black/10 bg-white p-5 ${className}`}
    >
      <p className="text-[10px] font-semibold tracking-[0.14em] text-ink-500 uppercase">
        Sponsored
      </p>

      <div className="mt-3 flex items-start gap-3">
        {sponsor.logoUrl ? (
          <Image
            src={sponsor.logoUrl}
            alt={sponsor.name}
            width={120}
            height={40}
            className="h-9 w-auto shrink-0 object-contain"
          />
        ) : null}

        <div className="min-w-0">
          <h3 className="font-semibold text-ink-900">{sponsor.name}</h3>
          <p className="text-sm font-medium text-brand-700">{sponsor.service}</p>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-ink-500">
        {sponsor.blurb}
      </p>

      <a
        href={sponsor.href}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="btn btn-sm btn-secondary mt-4"
      >
        {sponsor.contactLabel}
      </a>
    </div>
  );
}
