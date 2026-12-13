import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

/**
 * The site lives on lyesadev.sbs. landown.vercel.app is the old address,
 * and it forwards people there instead of serving a second copy of the
 * same site.
 *
 * Why this matters: two hosts serving identical pages make Google pick
 * one and drop the other from the index. One address, one site.
 *
 * The path and the query string are kept, so an old link to a listing
 * still lands on that listing.
 *
 * This is done HERE, in the proxy, and not in next.config.ts. A redirect
 * rule that matches on the Host header does not fire on Vercel's edge,
 * where the header never reaches the matcher. The proxy sees the real
 * request, so it can read the host itself.
 */
const OLD_HOST = "landown.vercel.app";
const NEW_HOST = "www.lyesadev.sbs";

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

  const seen = candidates.join(" | ");

  if (candidates.includes(OLD_HOST)) {
    const url = request.nextUrl.clone();
    url.protocol = "https";
    url.hostname = NEW_HOST;
    url.port = "";
    const response = NextResponse.redirect(url, 308);
    response.headers.set("x-landflow-host", seen);
    return response;
  }

  const response = await updateSession(request);
  response.headers.set("x-landflow-host", seen);
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
