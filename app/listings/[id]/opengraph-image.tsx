import { ImageResponse } from "next/og";

import { getListing } from "@/lib/data";
import { formatUgx } from "@/lib/format";

export const alt = "Land for sale on LandFlow";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The picture a shared LISTING link shows.
 *
 * This is the one that matters: a seller pastes their listing into a
 * WhatsApp group, and the card is what the group sees. The listing's own
 * photo, the price and the place.
 */
export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = await getListing(id);

  if (!listing) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#1b5d3f",
            color: "#ffffff",
            fontSize: 48,
            fontFamily: "sans-serif",
          }}
        >
          LandFlow — land for sale in Uganda
        </div>
      ),
      size,
    );
  }

  const photo = listing.coverUrl;

  const card = (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#ffffff",
        color: "#1c1c1c",
        fontFamily: "sans-serif",
      }}
    >
      {photo ? (
        <div
          style={{
            width: "100%",
            flex: 1,
            display: "flex",
            backgroundImage: `url(${photo})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#f1ede4",
            fontSize: 120,
          }}
        >
          🏞️
        </div>
      )}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
          padding: "32px 48px 40px",
        }}
      >
        <div style={{ display: "flex", fontSize: 36, fontWeight: 700 }}>
          {listing.title.slice(0, 58)}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "12px",
            fontSize: 34,
            fontWeight: 700,
            color: "#1b5d3f",
          }}
        >
          {formatUgx(listing.price)}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "10px",
            fontSize: 26,
            color: "#5b5b5b",
          }}
        >
          {listing.location}, {listing.district} · LandFlow
        </div>
      </div>
    </div>
  );

  try {
    return new ImageResponse(card, size);
  } catch {
    // A photo that will not load must never break the share card.
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "80px",
            background: "#1b5d3f",
            color: "#ffffff",
            fontFamily: "sans-serif",
          }}
        >
          <div style={{ display: "flex", fontSize: 48, fontWeight: 700 }}>
            {listing.title.slice(0, 60)}
          </div>
          <div style={{ display: "flex", marginTop: "18px", fontSize: 38, color: "#a7d7bd" }}>
            {formatUgx(listing.price)} · {listing.location}, {listing.district}
          </div>
        </div>
      ),
      size,
    );
  }
}
