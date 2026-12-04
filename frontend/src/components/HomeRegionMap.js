import { useState } from "react";
import { Landmark } from "lucide-react";
import { GermanyMap } from "@/components/GermanyMap";
import { RegionEmblem, emblemBlazon } from "@/components/RegionEmblem";
import { HOME_REGIONS } from "@/data/home-regions";
import { useStore } from "@/lib/store";

/**
 * Heimatkarte. The painted map is a non-interactive SVG; region picks are real
 * HTML buttons overlaid by percentage (viewBox 600×796). That keeps React out
 * of SVG insertBefore/removeChild during hover/click — those crashes came from
 * mutating interactive <g> trees inside the map SVG.
 */
export const HomeRegionMap = () => {
  const { player, setHomeRegion } = useStore();
  const [hover, setHover] = useState(null);
  const selected = HOME_REGIONS.find((r) => r.name === player.homeRegion) || null;
  const active = HOME_REGIONS.find((r) => r.id === hover) || selected;

  const pick = (region) => setHomeRegion(region.name);

  return (
    <div className="card-game p-4 sm:p-6" data-testid="home-region-map">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-3">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#8A2F2F]">Reichskarte · Heimat</p>
          <h3 className="font-display font-extrabold text-2xl">Woher kommst du?</h3>
        </div>
        <p className="font-display font-bold text-lg" data-testid="home-region-current">
          {selected ? <span style={{ color: player.banner }}>{selected.name}</span> : <span className="text-[#8F7C62]">Noch nicht gewählt</span>}
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-[540px]" style={{ aspectRatio: "600 / 796" }}>
        <div className="absolute inset-0">
          <GermanyMap idPrefix="home" label="Karte Deutschlands zur Auswahl deiner Heimatregion" />
        </div>
        <div className="absolute inset-0" aria-label="Heimatregion auf der Karte wählen">
          {HOME_REGIONS.map((r) => {
            const isSel = selected?.id === r.id;
            const isActive = active?.id === r.id;
            return (
              <button
                key={r.id}
                type="button"
                data-testid={`home-region-pin-${r.id}`}
                aria-label={`Heimat ${r.name} wählen`}
                aria-pressed={isSel}
                onClick={() => pick(r)}
                onMouseEnter={() => setHover(r.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(r.id)}
                onBlur={() => setHover(null)}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-[#F6ECD2] p-0.5 shadow-[0_2px_4px_rgba(42,30,20,.35)] transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46A]"
                style={{
                  left: `${(r.x / 600) * 100}%`,
                  top: `${(r.y / 796) * 100}%`,
                  borderColor: isSel ? player.banner : "#E8C46A",
                  boxShadow: isSel ? `0 0 0 4px ${player.banner}55` : undefined,
                  zIndex: isSel || isActive ? 2 : 1,
                }}
              >
                <RegionEmblem id={r.id} uid={`pin-${r.id}`} className="w-7 h-8" title={emblemBlazon(r.id)} />
                <span
                  className="pointer-events-none absolute left-1/2 bottom-full mb-1 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#E8C46A] bg-[#2A1E14]/90 px-2 py-0.5 font-display text-[11px] font-extrabold text-[#F0DCA0] transition-opacity"
                  style={{ opacity: isSel || isActive ? 1 : 0 }}
                >
                  {r.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-lg border-2 border-[#B89B6A] bg-[#F6ECD2]/80 p-4 mt-4" data-testid="home-region-info">
        {active ? (
          <div className="flex gap-4 items-start">
            <RegionEmblem id={active.id} uid={`info-${active.id}`} className="w-12 h-14" title={`${active.name}: ${emblemBlazon(active.id)}`} />
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#7D6A52]">Deine Heimat · Hauptstadt {active.capital}</p>
              <p className="font-display font-extrabold text-lg leading-tight mt-1">{active.name}</p>
              <p className="text-sm font-semibold text-[#6B5A45] mt-1 italic">{emblemBlazon(active.id)}</p>
              <p className="text-sm font-bold mt-2 flex items-center gap-2" style={{ color: player.banner }}>
                <Landmark className="w-4 h-4 shrink-0" />
                {selected?.id === active.id
                  ? "Hier bist du zu Hause – dein Wappen steht auch auf der Reichskarte im Feldzug."
                  : "Tippe auf den Marker oder unten auf die Region, um deine Heimat hierher zu legen."}
              </p>
            </div>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#7D6A52]">Heimatkarte</p>
            <p className="font-display font-extrabold text-lg leading-tight mt-1">Noch keine Heimat gewählt</p>
            <p className="text-sm font-bold mt-2 text-[#6B5A45]">Tippe auf ein Landeswappen auf der Karte – deine Heimat erscheint dann in der Rangliste und auf der Reichskarte.</p>
          </>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mt-4" aria-label="Heimatregion wählen">
        {HOME_REGIONS.map((r) => {
          const isSel = selected?.id === r.id;
          return (
            <button key={r.id} type="button" onClick={() => pick(r)} data-testid={`home-region-option-${r.id}`} aria-pressed={isSel}
              className={`flex items-center gap-2 rounded-full border-2 pl-1.5 pr-3 py-1 text-[13px] font-extrabold transition-colors ${isSel ? "text-[#F6ECD2]" : "border-[#B89B6A] bg-[#F6ECD2]/80 text-[#4A3A2A] hover:bg-[#EFE3C4]"}`}
              style={isSel ? { background: player.banner, borderColor: "#2A1E14" } : undefined}>
              <RegionEmblem id={r.id} uid={`chip-${r.id}`} className="w-6 h-7" title={emblemBlazon(r.id)} />
              {r.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};
