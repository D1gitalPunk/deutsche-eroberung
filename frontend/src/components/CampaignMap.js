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
    return { e, levels, done, conquered: levels.length > 0 && done === levels.length };
  });
  const home = homeRegionByName(player.homeRegion);
  const activeId = hover || selectedEraId;
  return (
    <div className={compact ? "w-full" : "mx-auto w-full max-w-[640px]"} data-testid="campaign-map">
      <GermanyMap idPrefix="campaign" label="Karte der eroberten Saisons"
        extraDefs={<pattern id="campaign-hatch" width="9" height="9" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#CDBB92" /><line x1="0" y1="0" x2="0" y2="9" stroke="#A8926A" strokeWidth="2.5" /></pattern>}>
        {info.map(({ e, levels, done, conquered }) => {
          const t = TERRITORIES[e.num];
          const fill = !levels.length ? "url(#campaign-hatch)" : done ? player.banner : "#F6ECD2";
          const op = !levels.length ? 0.75 : conquered ? 0.85 : done ? 0.25 + (0.45 * done) / levels.length : 0.35;
          return (
            <path key={e.id} d={t.d} fill={fill} fillOpacity={op} stroke="#5A3E1E" strokeWidth={activeId === e.id ? 4 : 2}
              className="cursor-pointer transition-[fill-opacity] duration-300 hover:brightness-110" data-testid={`territory-${e.id}`} data-conquered={conquered}
              onMouseEnter={() => setHover(e.id)} onMouseLeave={() => setHover(null)} onClick={() => onSelect(e, levels.length > 0)} />
          );
        })}
        {info.map(({ e, conquered, levels }) => {
          const t = TERRITORIES[e.num];
          const lines = TERRITORY_LABELS[e.num] || [e.title.toUpperCase()];
          const labelY = e.num === "11" ? 34 : 40;
          return (
            <g key={`l-${e.id}`} transform={`translate(${t.cx} ${t.cy})`} className="pointer-events-none">
              {conquered && <g transform="translate(-8 -58) scale(1.3)"><line x1="0" y1="0" x2="0" y2="26" stroke="#2A1E14" strokeWidth="2.5" /><path d="M1 1 H22 L17 7 L22 13 H1 Z" fill={player.banner} stroke="#2A1E14" strokeWidth="1.5" /></g>}
              <circle r="20" fill={conquered ? player.banner : levels.length ? "#F6ECD2" : "#BDAE8E"} stroke="#E8C46A" strokeWidth="3" />
              <text y="6" textAnchor="middle" fontFamily="Grenze" fontWeight="800" fontSize="17" fill={conquered ? "#F6ECD2" : "#2A1E14"}>{e.num}</text>
              <text y={labelY} textAnchor="middle" fontFamily="Grenze" fontWeight="800" fontSize={lines.length > 1 ? 14 : 17} fill="#2A1E14" stroke="#F6ECD2" strokeWidth="4.5" paintOrder="stroke">
                {lines.length === 1
                  ? lines[0]
                  : lines.map((line, i) => (
                    <tspan key={line} x="0" dy={i === 0 ? 0 : 16}>{line}</tspan>
                  ))}
              </text>
            </g>
          );
        })}
        <HomeMarker region={home} banner={player.banner} />
      </GermanyMap>
    </div>
  );
};
