/**
 * The site's own address, decided in one place.
 *
 * NEXT_PUBLIC_SITE_URL lives in Vercel as a Config (plaintext) variable,
 * because it is inlined into the build. Everything that needs to know the
 * address - the share cards, robots.txt, the sitemap and the redirects in
 * proxy.ts - reads it from here, so moving the site to another domain is
 * one env change and one redeploy.
 */

const FALLBACK = "https://www.lyesadev.sbs";

/** The address, without a trailing slash. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? FALLBACK).replace(
  /\/+$/,
  "",
);

/** The host people are on: www.lyesadev.sbs */
export const SITE_HOST = new URL(SITE_URL).hostname;

/** The same name without the www: lyesadev.sbs */
export const SITE_APEX = SITE_HOST.replace(/^www\./, "");

/**
 * Addresses the site has lived on before. A visitor who follows one of
 * these is sent to the current address instead of landing on a dead page.
 *
 * The current host is in this list too, so a host is only redirected when
 * it is different from SITE_HOST - otherwise the site would send itself
 * in a circle.
 */
export const PREVIOUS_HOSTS = [
  "landown.vercel.app",
  "www.lyesadev.sbs",
  "lyesadev.sbs",
];
