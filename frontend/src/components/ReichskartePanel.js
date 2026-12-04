import { Link, useNavigate } from "react-router-dom";
import { MapPin, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { CampaignMap } from "@/components/CampaignMap";
import { homeRegionByName } from "@/data/home-regions";
import { useStore } from "@/lib/store";
import { levelsFor, passed } from "@/lib/game";

function seasonProgress(era, results) {
  const levels = levelsFor(era);
  const done = levels.filter((l) => passed(results[l.quest.id])).length;
  if (!levels.length) return "Noch nicht erkundet";
  if (done === levels.length) return "Erobert";
  return `${done} / ${levels.length} Folgen`;
}

export function ReichskartePanel({ open, onClose, selectedEraId, onSelectEra, pickId, onPick }) {
  const navigate = useNavigate();
  const { eras, player } = useStore();
  const conquered = eras.filter((e) => {
    const levels = levelsFor(e);
    return levels.length > 0 && levels.every((l) => passed(player.results[l.quest.id]));
  }).length;
  const picked = eras.find((e) => e.id === pickId) || eras.find((e) => e.id === selectedEraId) || eras[0];
  const home = homeRegionByName(player.homeRegion);
  const pickedPlayable = picked ? levelsFor(picked).length > 0 : false;

  const onTerritory = (era, isPlayable) => {
    onPick(era.id);
    if (!isPlayable) {
      onClose();
      navigate(`/spiel/epoche/${era.id}`);
    }
  };

  const goFeldzug = () => {
    if (!picked) return;
    if (!pickedPlayable) {
      onClose();
      navigate(`/spiel/epoche/${picked.id}`);
      return;
    }
    onSelectEra(picked.id);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="flex max-h-[min(92vh,900px)] w-[min(96vw,1080px)] max-w-none flex-col overflow-hidden rounded-xl border-2 border-[#7A5A30] bg-[#F6ECD2] p-0 shadow-[0_8px_0_#5A3E1E] [&>button.absolute]:hidden"
        data-testid="reichskarte-panel"
      >
        <div className="relative shrink-0 border-b-2 border-[#C9A45C] px-4 pb-3 pt-4 sm:px-6">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#8A2F2F]">Reichskarte</p>
          <div className="mt-1 flex flex-col gap-1 pr-10 lg:flex-row lg:items-end lg:justify-between lg:gap-4">
            <DialogTitle className="font-display text-2xl font-extrabold text-[#2A1E14] sm:text-3xl">Deine Eroberungen</DialogTitle>
            <p className="font-display text-base font-bold text-[#8A2F2F] lg:shrink-0 lg:text-lg" data-testid="map-conquered-count">
              <span style={{ color: player.banner }}>{conquered}</span> / {eras.length} Territorien
            </p>
          </div>
          <button
            type="button"
            data-testid="reichskarte-close"
            onClick={onClose}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-md border-2 border-[#7A5A30] bg-[#EADBB5] text-[#2A1E14] hover:bg-[#E3D0A8]"
            aria-label="Schließen"
          >
            <X className="h-4 w-4" strokeWidth={3} />
          </button>
        </div>

        <div className="grid min-h-0 flex-1 gap-4 overflow-y-auto p-4 sm:p-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(260px,0.9fr)] lg:items-start lg:overflow-hidden">
          <CampaignMap onSelect={onTerritory} selectedEraId={picked?.id} compact />

          {picked && (
            <aside className="card-game sticky bottom-0 z-10 space-y-3 p-4 lg:static" data-testid="reichskarte-season-card">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#8A2F2F]">
                  Saison {picked.num} · {picked.period}
                </p>
                <p className="font-display text-xl font-extrabold leading-tight text-[#2A1E14] sm:text-2xl">{picked.title}</p>
                <p className="mt-1 text-sm font-bold text-[#5A3E1E]">{seasonProgress(picked, player.results)}</p>
              </div>

              <button
                type="button"
                data-testid="zum-feldzug"
                onClick={goFeldzug}
                className="btn3d w-full bg-[#8A2F2F] py-3.5 text-base text-white [--edge:#5E1E1E]"
              >
                {pickedPlayable ? "Zum Feldzug" : "Zum Überblick"}
              </button>

              <Link
                to={`/spiel/epoche/${picked.id}`}
                data-testid={`season-overview-${picked.id}`}
                className="block text-center text-sm font-extrabold text-[#2F5D8A] underline underline-offset-2"
              >
                Überblick
              </Link>

              {home ? (
                <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#2A1E14]" data-testid="map-home-line">
                  <MapPin className="h-4 w-4 shrink-0" style={{ color: player.banner }} />
                  Deine Heimat: {home.name} · {home.capital}
                  <Link to="/spiel/profil?panel=heimat" className="font-extrabold underline underline-offset-2" style={{ color: player.banner }}>Ändern</Link>
                </p>
              ) : (
                <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#6B5A45]" data-testid="map-home-line">
                  <MapPin className="h-4 w-4 shrink-0 text-[#8A2F2F]" />
                  Noch keine Heimat gesetzt.
                  <Link to="/spiel/profil?panel=heimat" className="font-extrabold text-[#8A2F2F] underline underline-offset-2">Im Profil wählen</Link>
                </p>
              )}

              <p className="hidden text-[11px] font-semibold italic text-[#7D6A52] lg:block" data-testid="reichskarte-legend">
                Schraffierte Gebiete sind noch nicht spielbar, ihre Karte kannst du schon ansehen. Eroberte Gebiete tragen dein Banner.
              </p>
            </aside>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
