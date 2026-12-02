/**
 * The two date formats this app uses.
 *
 * They live in their own file because both sides of the wire need them:
 * the server action reads a datetime-local field and stores UTC, and the
 * admin form has to show that UTC back in a datetime-local field. Putting
 * them in lib/validation.ts would drag zod into the browser bundle.
 */

/**
 * A datetime-local field arrives as "2026-12-05T09:30".
 *
 * It is stored as UTC, because the server runs in UTC. A banner that is a
 * couple of hours out is not worth a support call.
 */
export function toIsoOrNull(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  // "2026-12-20" (a date field) and "2026-12-20T09:30" (a datetime-local
  // field) are both valid inputs, and they need different suffixes.
  const iso = trimmed.length === 10 ? trimmed + "T00:00:00Z" : trimmed + "Z";
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toISOString();
}

/** The same moment, in the format a datetime-local input wants. */
export function toDateTimeInput(value: string | null): string {
  if (!value) return "";
  return value.slice(0, 16);
}

/** The same moment, in the format a date input wants. */
export function toDateInput(value: string | null): string {
  if (!value) return "";
  return value.slice(0, 10);
}
