/**
 * How people reach LandFlow.
 *
 * Two ways, and only two: WhatsApp and email. There is deliberately no
 * contact form — a form that lands nowhere is worse than no form, and a
 * form that lands in an inbox nobody opens is worse still. WhatsApp is how
 * this market already talks, and it is on every page of the site already.
 *
 * THE EMAIL
 * `NEXT_PUBLIC_CONTACT_EMAIL` wins when it is set. Until the domain is
 * bought and a mailbox is set up on it, the address below is a real one
 * that is answered. Put `support@landflow.co.ug` in the environment
 * variable the moment that mailbox exists — nothing else has to change.
 */

/** The address used until a domain mailbox exists. */
export const DEFAULT_CONTACT_EMAIL = "allanwel4@gmail.com";

/** The placeholder shipped in `.env.example`. */
export const CONTACT_EMAIL_PLACEHOLDER = "you@example.com";

/**
 * The contact address, or null when there is nothing usable.
 *
 * A page that offers an email link must not offer a broken one, so an
 * unset or still-placeholder variable falls back to the default, and a
 * value that is not an email at all is rejected outright.
 */
export function getContactEmail(): string | null {
  const configured = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  const value =
    !configured || configured === CONTACT_EMAIL_PLACEHOLDER
      ? DEFAULT_CONTACT_EMAIL
      : configured;

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) return null;

  return value;
}
