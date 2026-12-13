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
  const host = (request.headers.get("host") ?? "").split(":")[0];

  if (host === OLD_HOST) {
    const url = request.nextUrl.clone();
    url.protocol = "https";
    url.hostname = NEW_HOST;
    url.port = "";
    return NextResponse.redirect(url, 308);
  }

  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
