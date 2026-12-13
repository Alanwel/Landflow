import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";
import { PREVIOUS_HOSTS, SITE_APEX, SITE_HOST } from "@/lib/site";

/**
 * One address for the site.
 *
 * landown.vercel.app is the old Vercel address, lyesadev.sbs and its www
 * are the address the site used before. All of them forward to the current
 * address instead of serving a second copy of the same pages, because two
 * hosts serving identical pages make Google pick one and drop the other
 * from the index.
 *
 * The path and the query string are kept, so an old link to a listing
 * still lands on that listing.
 *
 * This is done HERE, in the proxy, and not in next.config.ts. A redirect
 * rule that matches on the Host header does not fire on Vercel's edge,
 * where the header never reaches the matcher. The proxy sees the real
 * request, so it can read the host itself.
 *
 * The address itself comes from lib/site.ts, so changing the domain is
 * one env change and one redeploy.
 */
export async function proxy(request: NextRequest) {
  // Vercel may hand the function an internal host and put the one the
  // visitor typed in x-forwarded-host, so all three are checked.
  const candidates = [
    request.headers.get("x-forwarded-host"),
    request.headers.get("host"),
    request.nextUrl.hostname,
  ]
    .filter((value): value is string => Boolean(value))
    .map((value) => value.split(",")[0].split(":")[0].trim());

  // The host the visitor actually typed. The first candidate that is an
  // address this site answers to wins, and an unknown host - a preview
  // deployment, for instance - is left alone.
  const visited = candidates.find(
    (host) =>
      host === SITE_HOST ||
      host === SITE_APEX ||
      PREVIOUS_HOSTS.includes(host),
  );

  const url = request.nextUrl.clone();
  let redirect = false;

  if (visited && visited !== SITE_HOST) {
    url.protocol = "https";
    url.hostname = SITE_HOST;
    url.port = "";
    redirect = true;
  }

  // The home page is also served at /index. That is a second address for
  // one page, and a search engine has to choose between them, so the one
  // that is not wanted is sent to the one that is.
  if (url.pathname === "/index" || url.pathname === "/index/") {
    url.pathname = "/";
    redirect = true;
  }

  if (redirect) return NextResponse.redirect(url, 308);

  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
