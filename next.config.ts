import type { NextConfig } from "next";

/**
 * The photos live in Supabase Storage, on the same host as the project.
 * next/image will only fetch from a host that is named in the config, so
 * the host has to be known when the app is built.
 */
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  "https://dkuiifymxpbzezjaspef.supabase.co";
const supabaseHost = new URL(supabaseUrl).hostname;

const isDev = process.env.NODE_ENV !== "production";

/**
 * The Content Security Policy for the whole site.
 *
 * It is deliberately not the strictest policy that could be written:
 * Next.js writes an inline bootstrap script and Tailwind writes an inline
 * style tag, so both need 'unsafe-inline'. Everything else is locked down --
 * no plugins, no framing, no third-party connections apart from the
 * Supabase project we already talk to and Google's sign-in window.
 */
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self' https://accounts.google.com",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://accounts.google.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.supabase.co https://lh3.googleusercontent.com",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://accounts.google.com",
  "frame-src 'self' https://accounts.google.com https://*.supabase.co",
].join("; ");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  // A Server Action request is capped at 1MB by default. Uploading a photo
  // needs more room than that, so raise it to 6MB — comfortably above the
  // 5MB limit the storage bucket enforces on the file itself.
  experimental: {
    serverActions: {
      bodySizeLimit: "6mb",
    },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  images: {
    // The only remote images are the ones in Supabase Storage. The
    // optimizer turns them into WebP at the right size for the screen.
    remotePatterns: [
      {
        protocol: "https",
        hostname: supabaseHost,
        pathname: "/storage/v1/object/public/**",
      },
    ],
    formats: ["image/webp"],
  },

  // The old "region" pages became "district" pages.
  //
  // Three of the eight old names are real districts that have a page of
  // their own. The rest are not live yet, so they go to the district hub
  // instead of to a 404 — a buyer who typed the old address gets land, not
  // an error.
  async redirects() {
    // The site lives on lyesadev.sbs. landown.vercel.app is the old
    // address, and it now forwards people there instead of serving a
    // second copy of the same site.
    //
    // Why this matters: two hosts serving identical pages make Google
    // pick one and drop the other from the index. One address, one site.
    // The path and the query string are kept, so an old link to a
    // listing still lands on that listing.
    const live: Record<string, string> = {
      kampala: "kampala",
      wakiso: "wakiso",
      mukono: "mukono",
    };

    return [
      {
        source: "/:path*",
        has: [{ type: "header", key: "host", value: "landown.vercel.app" }],
        destination: "https://www.lyesadev.sbs/:path*",
        permanent: true,
      },
      { source: "/regions", destination: "/districts", permanent: true },
      ...Object.entries(live).map(([from, to]) => ({
        source: `/regions/${from}`,
        destination: `/districts/${to}`,
        permanent: true,
      })),
      { source: "/regions/:slug", destination: "/districts", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
