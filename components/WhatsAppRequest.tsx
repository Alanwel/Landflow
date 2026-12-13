import { buildWhatsappLink, isWhatsappConfigured } from "@/lib/whatsapp";

/**
 * The WhatsApp "custom land" call to action.
 *
 * Shown in two places:
 *   - the homepage, for a buyer who has not found anything yet;
 *   - the listing page, for a buyer who has found something but it is not
 *     what they want.
 *
 * When `NEXT_PUBLIC_WHATSAPP_NUMBER` is not set, the block does NOT render a
 * broken link. It says the WhatsApp line is being set up and points the buyer
 * at the enquiry form instead — which is what the listing page already has.
 */
export default function WhatsAppRequest({
  district,
  landType,
  plotSize,
  tenure,
  budget,
  listingTitle,
  listingReference,
  className = "",
}: {
  district?: string;
  landType?: string;
  plotSize?: string;
  tenure?: string;
  budget?: string;
  listingTitle?: string;
  listingReference?: string;
  className?: string;
}) {
  const link = buildWhatsappLink({
    district,
    landType,
    plotSize,
    tenure,
    budget,
    listingTitle,
    listingReference,
  });

  const configured = isWhatsappConfigured();

  return (
    <div className={`card card-pad ${className}`}>
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xl"
        >
          💬
        </span>

        <div className="min-w-0 flex-1">
          <h2 className="text-base font-semibold text-ink-900">
            {listingTitle
              ? "Not the land you wanted?"
              : "Cannot find the right land?"}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
            {listingTitle
              ? "Tell us what you are really after — district, size, tenure and budget — and the LandFlow team will look for land that matches."
              : "Tell us the district, the size and your budget. The LandFlow team will look for land that matches instead of you searching alone."}
          </p>

          {configured && link ? (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-4"
              style={{ backgroundColor: "#128C7E" }}
            >
              <span aria-hidden="true">💬</span>
              <span>Message us on WhatsApp</span>
            </a>
          ) : (
            <div className="mt-4">
              <p className="notice notice-info">
                <span>
                  The WhatsApp line is being set up. For now, send an enquiry
                  from the listing and the owner will answer you directly.
                </span>
              </p>
            </div>
          )}

          <p className="mt-3 text-xs text-ink-500">
            No account needed. The message opens in WhatsApp with everything
            already written — you just press send.
          </p>
        </div>
      </div>
    </div>
  );
}
