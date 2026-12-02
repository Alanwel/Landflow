/**
 * The LandFlow mark.
 *
 * A surveyed parcel of land seen from above, with a surveyor's peg at the corner
 * and a boundary that rises and falls like ground. It replaces the old "LF"
 * initials in the navigation and the footer.
 *
 * Drawn as inline SVG rather than an image file on purpose: a 32-pixel mark has
 * to stay sharp on every screen, and inline SVG costs no request, no layout
 * shift and no round trip to a CDN.
 *
 * Colours are the brand's own: --color-brand-700 (#1b5d3f) and white.
 */
export default function BrandMark({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="LandFlow"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="64" height="64" rx="14" fill="#1b5d3f" />
      <path
        d="M13.5 17 V45.5 C20 40 27 38.5 32.5 39.5 C38.5 40.5 46 42.5 51 45.5 V14.5 H13.5"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="10" y="10.5" width="8" height="7.5" rx="1.4" fill="#ffffff" />
    </svg>
  );
}
