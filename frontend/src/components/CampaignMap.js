import { useState } from "react";
import { Link } from "react-router-dom";
import { Flag, ChevronRight, MapPin } from "lucide-react";
import { GermanyMap, HomeMarker } from "@/components/GermanyMap";
import { homeRegionByName } from "@/data/home-regions";
import { useStore } from "@/lib/store";
import { levelsFor, passed } from "@/lib/game";
import { TERRITORIES } from "@/data/territories";

const short = (t) => t.split(" & ")[0].split(" (")[0];

export const CampaignMap = ({ onSelect }) => {
  const { eras, player } = useStore();
  const [hover, setHover] = useState(null);
  const info = eras.map((e) => {
    const levels = levelsFor(e);
    const done = levels.filter((l) => passed(player.results[l.quest.id])).length;
    return { e, levels, done, conquered: levels.length > 0 && done === levels.length };
  });
  const count = info.filter((x) => x.conquered).length;
  const sel = info.find((x) => x.e.id === hover) || info.find((x) => x.levels.length && !x.conquered) || info[0];
  const home = homeRegionByName(player.homeRegion);
  return (
    <section className="card-game p-4 sm:p-6" data-testid="campaign-map">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-3">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#8A2F2F]">Reichskarte</p>
          <h2 className="font-display font-extrabold text-2xl">Deine Eroberungen</h2>
        </div>
        <p className="font-display font-bold text-lg" data-testid="map-conquered-count"><span style={{ color: player.banner }}>{count}</span> / {eras.length} Territorien</p>
      </div>
      <div className="space-y-4">
        <div className="mx-auto w-full max-w-[640px]">
        <GermanyMap idPrefix="campaign" label="Karte der eroberten Saisons"
          extraDefs={<pattern id="campaign-hatch" width="9" height="9" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#CDBB92" /><line x1="0" y1="0" x2="0" y2="9" stroke="#A8926A" strokeWidth="2.5" /></pattern>}>
          {info.map(({ e, levels, done, conquered }) => {
            const t = TERRITORIES[e.num];
            const fill = !levels.length ? "url(#campaign-hatch)" : done ? player.banner : "#F6ECD2";
            const op = !levels.length ? 0.75 : conquered ? 0.85 : done ? 0.25 + (0.45 * done) / levels.length : 0.35;
            return (
              <path key={e.id} d={t.d} fill={fill} fillOpacity={op} stroke="#5A3E1E" strokeWidth={hover === e.id ? 4 : 2}
                className="cursor-pointer transition-[fill-opacity] duration-300 hover:brightness-110" data-testid={`territory-${e.id}`} data-conquered={conquered}
                onMouseEnter={() => setHover(e.id)} onClick={() => onSelect(e, levels.length > 0)} />
            );
          })}
          {info.map(({ e, conquered, levels }) => {
            const t = TERRITORIES[e.num];
            return (
              <g key={`l-${e.id}`} transform={`translate(${t.cx} ${t.cy})`} className="pointer-events-none">
                {conquered && <g transform="translate(-8 -58) scale(1.3)"><line x1="0" y1="0" x2="0" y2="26" stroke="#2A1E14" strokeWidth="2.5" /><path d="M1 1 H22 L17 7 L22 13 H1 Z" fill={player.banner} stroke="#2A1E14" strokeWidth="1.5" /></g>}
                <circle r="20" fill={conquered ? player.banner : levels.length ? "#F6ECD2" : "#BDAE8E"} stroke="#E8C46A" strokeWidth="3" />
                <text y="6" textAnchor="middle" fontFamily="Cinzel" fontWeight="800" fontSize="17" fill={conquered ? "#F6ECD2" : "#2A1E14"}>{e.num}</text>
                <text y="40" textAnchor="middle" fontFamily="Cinzel" fontWeight="800" fontSize="17" fill="#2A1E14" stroke="#F6ECD2" strokeWidth="4.5" paintOrder="stroke">{short(e.title)}</text>
              </g>
            );
          })}
          <HomeMarker region={home} banner={player.banner} />
        </GermanyMap>
        </div>
        <div className="rounded-lg border-2 border-[#B89B6A] bg-[#F6ECD2]/80 p-4" data-testid="map-territory-info">
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#7D6A52]">Saison {sel.e.num} · {sel.e.period}</p>
          <p className="font-display font-extrabold text-lg leading-tight mt-1">{sel.e.title}</p>
          <p className="text-sm font-bold mt-2 flex items-center gap-2" style={{ color: sel.conquered ? player.banner : "#6B5A45" }}>
            <Flag className="w-4 h-4" />{!sel.levels.length ? "Noch nicht erkundet" : sel.conquered ? "Erobert" : `${sel.done} / ${sel.levels.length} Folgen`}
          </p>
          <button data-testid="map-go-button" onClick={() => onSelect(sel.e, sel.levels.length > 0)} className="btn3d mt-4 w-full py-2.5 text-sm text-[#F6ECD2] flex items-center justify-center gap-1" style={{ background: player.banner, "--edge": "#2A1E14" }}>
            {sel.levels.length ? "Zum Feldzug" : "Überblick"}<ChevronRight className="w-4 h-4" />
          </button>
          {home ? (
            <p className="text-sm font-bold mt-3 flex items-center gap-2" data-testid="map-home-line">
              <MapPin className="w-4 h-4 shrink-0" style={{ color: player.banner }} />
              Deine Heimat: {home.name} · {home.capital}
              <Link to="/spiel/profil" className="underline underline-offset-2 font-extrabold" style={{ color: player.banner }}>Ändern</Link>
            </p>
          ) : (
            <p className="text-sm font-bold mt-3 flex items-center gap-2 text-[#6B5A45]" data-testid="map-home-line">
              <MapPin className="w-4 h-4 shrink-0 text-[#8A2F2F]" />
              Noch keine Heimat gesetzt.
              <Link to="/spiel/profil" className="underline underline-offset-2 font-extrabold text-[#8A2F2F]">Im Profil wählen</Link>
            </p>
          )}
          <p className="text-[11px] font-semibold italic text-[#7D6A52] mt-3">Eroberte Gebiete tragen dein Banner. Farbe im Profil wählen.</p>
        </div>
      </div>
    </section>
  );
};
