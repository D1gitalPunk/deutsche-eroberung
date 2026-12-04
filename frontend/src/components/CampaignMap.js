import { useState } from "react";
import { GermanyMap, HomeMarker } from "@/components/GermanyMap";
import { homeRegionByName } from "@/data/home-regions";
import { useStore } from "@/lib/store";
import { levelsFor, passed } from "@/lib/game";
import { TERRITORIES } from "@/data/territories";

/** Uppercase map labels; two-line entries keep number above both lines. */
const TERRITORY_LABELS = {
  "00": ["VORGESCHICHTE"],
  "01": ["FRANKENREICH"],
  "02": ["HEILIGES RÖMISCHES REICH"],
  "03": ["SPÄTMITTELALTER"],
  "04": ["REFORMATION"],
  "05": ["ABSOLUTISMUS"],
  "06": ["NAPOLEON"],
  "07": ["DEUTSCHES KAISERREICH"],
  "08": ["WEIMARER", "REPUBLIK"],
  "09": ["NS-ZEIT"],
  "10": ["TEILUNG"],
  "11": ["BUNDESREPUBLIK", "HEUTE"],
};

export const CampaignMap = ({ onSelect, selectedEraId, compact = false }) => {
  const { eras, player } = useStore();
  const [hover, setHover] = useState(null);
  const info = eras.map((e) => {
    const levels = levelsFor(e);
    const done = levels.filter((l) => passed(player.results[l.quest.id])).length;
    return { e, levels, done, conquered: levels.length > 0 && done === levels.length, playable: levels.length > 0 };
  });
  const home = homeRegionByName(player.homeRegion);
  const activeId = hover || selectedEraId;

  const activate = (eraId) => setHover(eraId);
  const clear = () => setHover(null);
  const pick = (era, playable) => onSelect?.(era, playable);

  return (
    <div
      className={
        compact
          ? "relative mx-auto h-[min(48vh,420px)] w-auto max-w-full sm:h-[min(62vh,560px)]"
          : "relative mx-auto w-full max-w-[640px]"
      }
      style={{ aspectRatio: "600 / 796" }}
      data-testid="campaign-map"
    >
      <div className="absolute inset-0">
        <GermanyMap
          idPrefix="campaign"
          label="Karte der eroberten Saisons"
          extraDefs={
            <pattern id="campaign-hatch" width="9" height="9" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
              <rect width="9" height="9" fill="#CDBB92" />
              <line x1="0" y1="0" x2="0" y2="9" stroke="#A8926A" strokeWidth="2.5" />
            </pattern>
          }
        >
          {info.map(({ e, levels, done, conquered, playable }) => {
            const t = TERRITORIES[e.num];
            const fill = !playable ? "url(#campaign-hatch)" : done ? player.banner : "#F6ECD2";
            const op = !playable ? 0.75 : conquered ? 0.85 : done ? 0.25 + (0.45 * done) / levels.length : 0.35;
            const isActive = activeId === e.id;
            return (
              <path
                key={e.id}
                d={t.d}
                fill={fill}
                fillOpacity={op}
                stroke="#5A3E1E"
                strokeWidth={isActive ? 4 : 2}
                className="cursor-pointer transition-[fill-opacity,stroke-width] duration-200 hover:brightness-110 focus:outline-none"
                data-testid={`territory-${e.id}`}
                data-conquered={conquered}
                data-playable={playable}
                tabIndex={0}
                role="button"
                aria-label={`Saison ${e.num}: ${e.title}${playable ? "" : " – Überblick"}`}
                aria-pressed={selectedEraId === e.id}
                onPointerEnter={() => activate(e.id)}
                onPointerLeave={clear}
                onFocus={() => activate(e.id)}
                onBlur={clear}
                onClick={() => pick(e, playable)}
                onKeyDown={(ev) => {
                  if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    pick(e, playable);
                  }
                }}
              />
            );
          })}
          {info.map(({ e, conquered, playable }) => {
            const t = TERRITORIES[e.num];
            const lines = TERRITORY_LABELS[e.num] || [e.title.toUpperCase()];
            const labelY = e.num === "11" ? 32 : 38;
            const isActive = activeId === e.id;
            return (
              <g
                key={`l-${e.id}`}
                transform={`translate(${t.cx} ${t.cy})`}
                className="cursor-pointer"
                data-testid={`territory-label-${e.id}`}
                onPointerEnter={() => activate(e.id)}
                onPointerLeave={clear}
                onClick={() => pick(e, playable)}
              >
                {conquered && (
                  <g transform="translate(-8 -54) scale(1.2)" className="pointer-events-none">
                    <line x1="0" y1="0" x2="0" y2="24" stroke="#2A1E14" strokeWidth="2.5" />
                    <path d="M1 1 H22 L17 7 L22 13 H1 Z" fill={player.banner} stroke="#2A1E14" strokeWidth="1.5" />
                  </g>
                )}
                <circle
                  r={isActive ? 22 : 18}
                  fill={conquered ? player.banner : playable ? "#F6ECD2" : "#BDAE8E"}
                  stroke="#E8C46A"
                  strokeWidth="3"
                />
                <text
                  y="5"
                  textAnchor="middle"
                  fontFamily="Grenze"
                  fontWeight="800"
                  fontSize="15"
                  fill={conquered ? "#F6ECD2" : "#2A1E14"}
                  className="pointer-events-none"
                >
                  {e.num}
                </text>
                <text
                  y={labelY}
                  textAnchor="middle"
                  fontFamily="Grenze"
                  fontWeight="800"
                  fontSize={lines.length > 1 ? 12 : 14}
                  fill="#2A1E14"
                  stroke="#F6ECD2"
                  strokeWidth="3.5"
                  paintOrder="stroke"
                  className="pointer-events-none"
                >
                  {lines.length === 1
                    ? lines[0]
                    : lines.map((line, i) => (
                      <tspan key={line} x="0" dy={i === 0 ? 0 : 14}>{line}</tspan>
                    ))}
                </text>
              </g>
            );
          })}
          <HomeMarker region={home} banner={player.banner} />
        </GermanyMap>
      </div>
    </div>
  );
};
