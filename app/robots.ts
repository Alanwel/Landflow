import type { MetadataRoute } from "next";

import { SITE_HOST, SITE_URL } from "@/lib/site";

/**
 * robots.txt.
 *
 * The pages a search engine should not index are the private ones: the admin
 * panel, the owner's own dashboard, saved listings and the sign-in page.
 * Nothing there is useful in a search result and some of it is not meant to
 * be seen.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/operator",
          "/dashboard",
          "/saved",
          "/login",
          "/auth/",
          "/api/",
          "/listings/*/photos",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_HOST,
  };
}
