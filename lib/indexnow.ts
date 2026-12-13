/**
 * IndexNow - telling the search engines that a page has just appeared.
 *
 * A marketplace lives on how fast a new listing is found. Google finds a
 * new page by crawling, which on a site this small can take days. IndexNow
 * is the one-line ping that says "this URL is new, come and look now", and
 * Bing and the other engines that support it act on it within minutes.
 *
 * The protocol is simple: ask the engine to index a URL, and prove you own
 * the site by serving a key file at the root of the domain. The key and the
 * ping live in this one file, and the key file is in /public, so there is
 * nothing to configure anywhere else.
 *
 * If the ping fails, nothing breaks. It is a notification, not a
 * dependency: the sitemap and the crawl still find the page, only a little
 * later.
 */

/** The key. The same text has to be served at /<key>.txt on the site. */
export const INDEXNOW_KEY = "48c05f04b98d086d9e9b3738f0bbc34e";

const ENDPOINT = "https://api.indexnow.org/indexnow";

/**
 * Tell the engines about pages that have just been created or changed.
 *
 * The URLs have to be absolute and on this site, and the host has to match
 * the key file, or the engine ignores the ping.
 */
export async function notifyIndexNow(paths: string[]): Promise<void> {
  const base = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.lyesadev.sbs"
  ).replace(/\/+$/, "");

  const urls = paths
    .map((path) => `${base}${path.startsWith("/") ? path : `/${path}`}`)
    .filter((url) => url.startsWith(base));

  if (urls.length === 0) return;

  try {
    await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        host: new URL(base).hostname,
        key: INDEXNOW_KEY,
        urlList: urls,
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // A failed ping is not a failed listing.
  }
}
