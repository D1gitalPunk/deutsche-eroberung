import mapImg from "@/assets/map.jpg";
import { MAP_VIEW, OUTLINE } from "@/data/territories";

/**
 * Shared painted base for every Germany map in the game (Reichskarte on the
 * Feldzug page and Heimatkarte on the profile). Same parchment, outline,
 * stroke and shadow everywhere — only the overlay markers differ.
 * `idPrefix` keeps SVG pattern/filter ids unique when maps share a page.
 *
 * Parent must size the box (aspect-ratio 600/796). The SVG fills that box.
 */
export function GermanyMap({ idPrefix = "map", label, extraDefs = null, children }) {
  return (
    <svg
      viewBox={MAP_VIEW}
      className="h-full w-full select-none"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={label}
    >
      <defs>
        <pattern id={`${idPrefix}-parch`} patternUnits="userSpaceOnUse" width="600" height="796">
          <image href={mapImg} width="600" height="796" preserveAspectRatio="xMidYMid slice" />
        </pattern>
        <filter id={`${idPrefix}-shadow`}>
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#2A1E14" floodOpacity=".45" />
        </filter>
        {extraDefs}
      </defs>
      <path d={OUTLINE} fill={`url(#${idPrefix}-parch)`} stroke="#5A3E1E" strokeWidth="6" filter={`url(#${idPrefix}-shadow)`} />
      {children}
    </svg>
  );
}

/** Decorative home marker on the Feldzug Reichskarte (non-interactive).
    Always mounted; fades via opacity so React never inserts/removes SVG nodes. */
export function HomeMarker({ region, banner }) {
  const label = region ? `Heimat · ${region.name}` : "";
  const plaqueW = Math.max(86, label.length * 7.4 + 18);
  return (
    <g
      transform={`translate(${region?.x ?? 0} ${region?.y ?? 0})`}
      opacity={region ? 1 : 0}
      className="pointer-events-none"
      data-testid="home-marker"
    >
      <circle r="20" fill={banner || "#8A2F2F"} fillOpacity="0.28" />
      <circle r="13" fill="#F6ECD2" stroke="#E8C46A" strokeWidth="3" />
      <path d="M-5 1 L0 -5 L5 1 V6 H1.8 V2.2 H-1.8 V6 H-5 Z" fill={banner || "#8A2F2F"} />
      <g transform="translate(0 -32)">
        <rect x={-plaqueW / 2} y="-13" width={plaqueW} height="22" rx="6" fill="#2A1E14" fillOpacity="0.88" stroke="#E8C46A" strokeWidth="1.5" />
        <text y="3" textAnchor="middle" fontFamily="Grenze" fontWeight="800" fontSize="12.5" fill="#F0DCA0">{label}</text>
      </g>
    </g>
  );
}
