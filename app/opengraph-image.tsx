import { ImageResponse } from "next/og";

export const alt = "LandFlow — land for sale in Uganda";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The picture a link shows when it is pasted into WhatsApp, Facebook or
 * X.
 *
 * Without one, every shared link is a blank card — and WhatsApp is how this
 * site is going to travel. The mark is drawn inline (the same geometry as
 * components/BrandMark.tsx) so it stays sharp and costs no extra request.
 */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1b5d3f",
          padding: "80px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <svg width="88" height="88" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="14" fill="#ffffff" />
            <path
              d="M13.5 17 V45.5 C20 40 27 38.5 32.5 39.5 C38.5 40.5 46 42.5 51 45.5 V14.5 H13.5"
              fill="none"
              stroke="#1b5d3f"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="10" y="10.5" width="8" height="7.5" rx="1.4" fill="#1b5d3f" />
          </svg>
          <div
            style={{
              display: "flex",
              marginLeft: "24px",
              fontSize: 56,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            Land
            <span style={{ color: "#a7d7bd" }}>Flow</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 62, fontWeight: 700, letterSpacing: "-0.02em" }}>
            Land for sale in Uganda
          </div>
          <div style={{ marginTop: "20px", fontSize: 32, color: "#c8e6d6" }}>
            Posted by the owner. No agents, no commission.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
