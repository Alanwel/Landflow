"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import type { ListingBanner } from "@/lib/types";

/**
 * The photo banner at the top of the homepage.
 *
 * The admin panel writes these. The DATABASE decides which ones the public
 * sees -- the read policy only lets a banner through when it is switched
 * on and inside its date window -- so this component just shows what it
 * is given.
 *
 * It is a client component because it rotates. The pictures go through
 * next/image: they come out of a public Supabase bucket, and the optimizer
 * turns them into a WebP at the width the screen actually needs. A banner
 * is the first thing on the homepage, so it is also the thing the browser
 * waits for -- it has to be small and it has to start downloading early.
 */
export default function HeroBanner({ banners }: { banners: ListingBanner[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // One banner? Nothing to rotate. And a reader who is hovering the
  // banner (about to click the button) should not have it slide away.
  useEffect(() => {
    if (banners.length < 2 || paused) return;

    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % banners.length);
    }, 6500);

    return () => clearInterval(timer);
  }, [banners.length, paused]);

  const banner = banners[index] ?? banners[0];
  if (!banner) return null;

  const isExternal = /^https?:\/\//i.test(banner.linkHref);
  const ctaHref = banner.linkHref || "#listings";
  const ctaLabel = banner.linkLabel || "Browse land";

  return (
    <section
      className="relative isolate overflow-hidden bg-ink-900"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* The pictures --------------------------------------------- */}
      <div className="absolute inset-0">
        {banners.map((b, i) => (
          <div
            key={b.id}
            aria-hidden={i !== index}
            className={
              "absolute inset-0 transition-opacity duration-700 " +
              (i === index ? "opacity-100" : "opacity-0")
            }
          >
            <Image
              src={b.imageUrl}
              alt={b.title}
              fill
              sizes="100vw"
              preload={i === 0}
              loading={i === 0 ? "eager" : "lazy"}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* The darkening, so the words stay readable over ANY photo --- */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/65 to-ink-900/25" />
      <div className="absolute inset-0 bg-ink-900/20" />

      {/* The words ------------------------------------------------- */}
      <div className="page relative flex min-h-[26rem] flex-col justify-end py-12 sm:min-h-[30rem] lg:min-h-[34rem]">
        <div className="max-w-2xl">
          {banner.eyebrow ? (
            <p className="text-xs font-semibold tracking-[0.14em] text-brand-200 uppercase">
              {banner.eyebrow}
            </p>
          ) : null}

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.05]">
            {banner.title}
          </h1>

          {banner.subtitle ? (
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/85">
              {banner.subtitle}
            </p>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-3">
            {isExternal ? (
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                {ctaLabel}
              </a>
            ) : ctaHref.startsWith("/") ? (
              <Link href={ctaHref} className="btn btn-primary">
                {ctaLabel}
              </Link>
            ) : (
              <a href={ctaHref} className="btn btn-primary">
                {ctaLabel}
              </a>
            )}

            <a
              href="#listings"
              className="btn border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
            >
              See all land
            </a>
          </div>
        </div>
      </div>

      {/* The dots -------------------------------------------------- */}
      {banners.length > 1 ? (
        <div className="page absolute inset-x-0 bottom-4 flex gap-2">
          {banners.map((b, i) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={"Show banner " + (i + 1) + " of " + banners.length}
              aria-current={i === index}
              className={
                "h-2 rounded-full transition-all " +
                (i === index ? "w-7 bg-white" : "w-2 bg-white/45 hover:bg-white/70")
              }
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
