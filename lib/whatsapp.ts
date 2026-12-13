/**
 * WhatsApp — the "we will find the land for you" line.
 *
 * SOME BUYERS CANNOT USE THE MARKETPLACE.
 * They know they want land, they know the district and roughly the budget,
 * but they do not know how to describe a title deed or what a consent to
 * transfer is. Asking them to fill in a form loses them.
 *
 * So they get WhatsApp instead: one tap, the message is already written, and
 * a human on the LandFlow side picks it up.
 *
 * WHY THIS IS JUST A LINK
 * The request lands in the WhatsApp thread, not in the database. That is a
 * deliberate choice for now: a buyer who taps send has already committed,
 * there is no form to abandon, and the LandFlow team can see and answer it
 * in the app they already use every day. A tracked table can be added later
 * without changing any of this — see `buildWhatsappLink`.
 *
 * THE NUMBER
 * `NEXT_PUBLIC_WHATSAPP_NUMBER` holds the number in international format
 * with no `+`, no spaces and no dashes: `256700000000`. If it is missing or
 * still the placeholder, the button does not render a dead link — the
 * component shows the enquiry form instead. A broken link on a marketplace
 * is worse than no link.
 */

/**
 * The LandFlow WhatsApp line.
 *
 * The number is baked in as the default so the button works the moment the
 * site is deployed — it is the number the LandFlow team answers on. Set
 * `NEXT_PUBLIC_WHATSAPP_NUMBER` to move it to a different line (a personal
 * number, a second line, a land agent) without touching any code.
 *
 * International format: digits only, no `+`, no spaces, no dashes.
 */
export const DEFAULT_WHATSAPP_NUMBER = "256755432091";

/** The placeholder shipped in `.env.example`. A real number replaces it. */
export const WHATSAPP_PLACEHOLDER = "256XXXXXXXXX";

/**
 * The WhatsApp line, or null when there is nothing usable.
 *
 * The environment variable wins if it is set to something real. If it is
 * missing, or still the placeholder, the built-in default is used — the
 * button must work out of the box, and a placeholder is not a number.
 */
export function getWhatsappNumber(): string | null {
  const configured = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();
  const useDefault =
    !configured || configured === WHATSAPP_PLACEHOLDER || configured.includes("X");

  const raw = useDefault ? DEFAULT_WHATSAPP_NUMBER : configured;

  // Keep the digits only. WhatsApp wants the bare international number.
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits || digits.length < 9) return null;

  return digits;
}

/** Is the WhatsApp line live? */
export function isWhatsappConfigured(): boolean {
  return getWhatsappNumber() !== null;
}

export interface WhatsappRequest {
  /** What the buyer is looking for. */
  district?: string;
  landType?: string;
  plotSize?: string;
  tenure?: string;
  budget?: string;
  /** The listing they were looking at, when the request comes from one. */
  listingTitle?: string;
  listingReference?: string;
}

/**
 * The message the buyer sends.
 *
 * It is written so that the LandFlow side can answer without asking a single
 * follow-up question: the fields are all there, and anything unknown is left
 * blank with a dash rather than guessed at.
 */
export function buildWhatsappMessage(request: WhatsappRequest = {}): string {
  const lines: string[] = ["Hello LandFlow, I am looking for land to buy."];

  if (request.listingTitle) {
    lines.push("");
    lines.push(`I saw this listing: "${request.listingTitle}"`);
    if (request.listingReference) {
      lines.push(`Reference: ${request.listingReference}`);
    }
    lines.push("but it is not what I am looking for. Please help me find land like it.");
  } else {
    lines.push("I could not find what I need on the website. Please help me find land.");
  }

  lines.push("");
  lines.push("What I am looking for:");
  lines.push(`- District: ${request.district || "—"}`);
  lines.push(`- Type of land: ${request.landType || "—"}`);
  lines.push(`- Size: ${request.plotSize || "—"}`);
  lines.push(`- Tenure: ${request.tenure || "—"}`);
  lines.push(`- Budget (UGX): ${request.budget || "—"}`);
  lines.push("");
  lines.push("Please contact me. Thank you.");

  return lines.join("\n");
}

/**
 * The `wa.me` link.
 *
 * `wa.me` is the official WhatsApp click-to-chat endpoint. The message goes
 * in the `text` query parameter, URL-encoded. WhatsApp opens the chat with
 * the message already typed, so the buyer only has to press send.
 */
export function buildWhatsappLink(request: WhatsappRequest = {}): string | null {
  const number = getWhatsappNumber();
  if (!number) return null;

  const message = buildWhatsappMessage(request);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
