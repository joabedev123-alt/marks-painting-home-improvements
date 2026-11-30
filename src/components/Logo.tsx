import { site } from "@/data/site";

/**
 * Vector redraw of the client's logo, based on the reference screenshot.
 * Replace it by setting `site.logo` once the original file is supplied.
 */
export function Logo() {
  if (site.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="logo-img" src={site.logo.src} width={site.logo.width} height={site.logo.height} alt={site.name} />
    );
  }

  return (
    <svg className="logo-svg" viewBox="0 0 152 48" role="img" aria-label={site.name}>
      <path className="logo-roof" d="M3 24.5 22 7l19 17.500" fill="none" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
      <path className="logo-base" d="M9.5 25.500V43h25V25.500" fill="none" strokeWidth="3.8" strokeLinejoin="round" />
      <g className="logo-text">
        <text x="112" y="9" fontSize="8.500" fontWeight="800" textLength="36" lengthAdjust="spacingAndGlyphs">
          Painting
        </text>
        <text x="47" y="27.500" fontSize="24" fontWeight="900" textLength="104" lengthAdjust="spacingAndGlyphs">
          MARK&apos;S
        </text>
        <text x="47" y="44" fontSize="13" fontWeight="800" textLength="104" lengthAdjust="spacingAndGlyphs">
          HOME IMPROVEMENTS LLC
        </text>
      </g>
      <rect className="logo-rule" x="47" y="30.500" width="104" height="2.600" />
    </svg>
  );
}
