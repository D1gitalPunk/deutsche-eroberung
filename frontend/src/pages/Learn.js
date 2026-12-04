import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Flame, Hourglass, Target } from "lucide-react";
import { useStore } from "@/lib/store";
import { levelsFor, passed } from "@/lib/game";
import { seasonArt } from "@/assets/seasons";
import { preloadScene, useScene } from "@/components/SceneBackdrop";
import { rankProgress } from "@/components/Rank";
import { LevelPath } from "@/components/LevelPath";
import { LevelDialog } from "@/components/LevelDialog";
import { ReichskartePanel } from "@/components/ReichskartePanel";
import { CampaignBar } from "@/components/CampaignBar";

const SWIPE_MIN_PX = 60;

function defaultSelectedEraId(eras, results) {
  for (const e of eras) {
    const levels = levelsFor(e);
    if (!levels.length) continue;
    for (const l of levels) if (!passed(results[l.quest.id])) return e.id;
  }
  const firstPlayable = eras.find((e) => levelsFor(e).length > 0);
  return firstPlayable?.id || eras[0]?.id || null;
}

function seasonShortTitle(title) {
  return title.split(" & ")[0].split(" (")[0];
}

function seasonEraEyebrow(era) {
  const tail = era.period.includes("–")
    ? era.period.split("–").pop().trim()
    : era.period.includes("-")
      ? era.period.split("-").pop().trim()
      : era.period;
  return `Saison ${era.num} · ${tail}`;
}

const pillClass =
  "rounded-[10px] border-2 border-[#7A5A30] bg-[#F6ECD2]/[0.96] px-3 py-2 shadow-[0_3px_0_#5A3E1E]";

function TopStrip({ era, stats, missionDone, onOpenMap, eras, results }) {
  const { current, next, pct } = rankProgress(stats.xp);
  return (
    <div
      className="sticky top-16 z-20 mx-auto flex max-w-5xl flex-wrap items-stretch gap-2 px-4 py-3 sm:gap-3 sm:px-6"
      data-testid="feldzug-top-strip"
    >
      <div className={`${pillClass} min-w-0 flex-1 sm:flex-none`} data-testid="season-pill">
        <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#8A2F2F]">{seasonEraEyebrow(era)}</p>
        <p className="truncate font-display text-sm font-extrabold leading-tight text-[#2A1E14] sm:text-base">
          <span className="lg:hidden">{seasonShortTitle(era.title)}</span>
          <span className="hidden lg:inline">{era.title}</span>
        </p>
      </div>

      <button
        type="button"
        data-testid="reichskarte-open"
        onClick={onOpenMap}
        className={`${pillClass} shrink-0 px-4 font-display text-sm font-extrabold uppercase tracking-wide text-[#2A1E14] hover:brightness-105`}
      >
        Reichskarte
      </button>

      <div className={`${pillClass} hidden min-w-[220px] flex-1 items-center gap-3 lg:flex`} data-testid="rank-pill">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-display text-base font-extrabold text-[#2A1E14]" data-testid="rank-name">{current.name}</p>
            <p className="text-[11px] font-bold text-[#5A3E1E]" data-testid="rank-xp">
              {next ? `${stats.xp} / ${next.xp} XP` : `${stats.xp} XP`}
            </p>
          </div>
          <div className="mt-1 h-2.5 overflow-hidden rounded-sm border border-[#7A5A30] bg-[#3A2A1C]">
            <div className="h-full" style={{ width: `${pct}%`, background: "linear-gradient(180deg,#F0D58A,#C99A2E 60%,#9C7424)" }} />
          </div>
          {next && <p className="mt-0.5 text-[10px] font-bold text-[#7D6A52]">Nächster Rang: {next.name}</p>}
        </div>
      </div>

      <Link
        to="/spiel/missionen"
        data-testid="status-pill"
        className={`${pillClass} flex shrink-0 items-center gap-3 text-[#2A1E14] hover:brightness-105`}
      >
        <span className="flex items-center gap-1 text-sm font-extrabold">
          <Flame className={`h-4 w-4 ${stats.streak ? "fill-[#E8C46A] text-[#F0A860]" : "text-[#8F7C62]"}`} />
          Serie {stats.streak}
        </span>
        <span className="flex items-center gap-1 text-sm font-extrabold">
          <Target className="h-4 w-4 text-[#844A1A]" />
          Missionen {missionDone}/3
        </span>
      </Link>

      <CampaignBar eras={eras} results={results} className="basis-full" />
    </div>
  );
}

export function ComingSoonPlaque({ era }) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center px-5 py-16 sm:py-24" data-testid={`season-coming-soon-${era.id}`}>
      <div className="card-game w-full space-y-3 p-5 text-center">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#8A2F2F]">Saison {era.num} · {era.period}</p>
        <p className="font-display text-2xl font-extrabold leading-tight text-[#2A1E14] sm:text-3xl">{era.title}</p>
        <p className="mx-auto inline-flex items-center gap-1.5 rounded-full border-2 border-[#7A5A30] bg-[#EADBB5] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#5A3E1E]">
          <Hourglass className="h-3.5 w-3.5" />
          Demnächst
        </p>
        <p className="text-sm font-semibold text-[#5A3E1E]">
          Die Folgen dieser Saison erscheinen, sobald alle Artikel und Quizfragen fertig sind.
        </p>
        <Link
          to={`/spiel/epoche/${era.id}`}
          data-testid={`season-overview-${era.id}`}
          className="block text-sm font-extrabold text-[#2F5D8A] underline underline-offset-2"
        >
          Überblick
        </Link>
      </div>
    </div>
  );
}

function SeasonArrow({ era, direction, onClick }) {
  if (!era) return null;
  const isNext = direction === "next";
  const Icon = isNext ? ChevronRight : ChevronLeft;
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={`season-${direction}`}
      aria-label={`${isNext ? "Nächste" : "Vorherige"} Saison: ${era.title}`}
      className={`fixed top-1/2 z-30 flex -translate-y-1/2 items-center gap-1 rounded-[10px] border-2 border-[#7A5A30] bg-[#F6ECD2]/[0.92] px-1.5 py-3 text-[#2A1E14] shadow-[0_3px_0_#5A3E1E] hover:brightness-105 sm:px-2.5 ${isNext ? "right-1 flex-row-reverse sm:right-3" : "left-1 sm:left-3 lg:left-[16.75rem]"}`}
    >
      <Icon className="h-5 w-5" strokeWidth={3} />
      <span className="hidden text-left lg:block">
        <span className="block text-[10px] font-extrabold uppercase tracking-widest text-[#8A2F2F]">Saison {era.num}</span>
        <span className="block max-w-[9rem] truncate font-display text-sm font-extrabold">{seasonShortTitle(era.title)}</span>
      </span>
    </button>
  );
}

export default function Learn() {
  const { eras, player, stats, missions } = useStore();
  const [sel, setSel] = useState(null);
  const [selectedEraId, setSelectedEraId] = useState(() => defaultSelectedEraId(eras, player.results));
  const [direction, setDirection] = useState(1);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [pickId, setPickId] = useState(null);
  const touchStart = useRef(null);

  useEffect(() => {
    if (!eras.length || eras.some((e) => e.id === selectedEraId)) return;
    setSelectedEraId(defaultSelectedEraId(eras, player.results));
  }, [eras, player.results, selectedEraId]);

  useEffect(() => {
    if (isMapOpen) setPickId(selectedEraId);
  }, [isMapOpen, selectedEraId]);

  const current = useMemo(() => {
    for (const e of eras) for (const l of levelsFor(e)) if (!passed(player.results[l.quest.id])) return { era: e, level: l, unlocked: true };
    return null;
  }, [eras, player.results]);

  const selectedIndex = eras.findIndex((e) => e.id === selectedEraId);
  const selectedEra = eras[selectedIndex] || eras.find((e) => levelsFor(e).length > 0) || null;
  const prevEra = selectedIndex > 0 ? eras[selectedIndex - 1] : null;
  const nextEra = selectedIndex >= 0 ? eras[selectedIndex + 1] || null : null;
  const hasLevels = selectedEra ? levelsFor(selectedEra).length > 0 : false;
  const missionDone = missions.list.filter((m) => m.done).length;

  useScene(selectedEra ? seasonArt(selectedEra.num) : null, selectedEra ? `season-art-${selectedEra.num}` : undefined);

  useEffect(() => {
    if (prevEra) preloadScene(seasonArt(prevEra.num));
    if (nextEra) preloadScene(seasonArt(nextEra.num));
  }, [prevEra, nextEra]);

  useEffect(() => {
    const picked = eras.find((e) => e.id === pickId);
    if (picked) preloadScene(seasonArt(picked.num));
  }, [eras, pickId]);

  const goToEra = useCallback((eraId) => {
    const from = eras.findIndex((e) => e.id === selectedEraId);
    const to = eras.findIndex((e) => e.id === eraId);
    if (to < 0 || to === from) return;
    setDirection(to > from ? 1 : -1);
    setSelectedEraId(eraId);
    window.scrollTo({ top: 0 });
  }, [eras, selectedEraId]);

  const step = useCallback((delta) => {
    const target = eras[selectedIndex + delta];
    if (target) goToEra(target.id);
  }, [eras, selectedIndex, goToEra]);

  useEffect(() => {
    if (isMapOpen || sel) return undefined;
    const onKey = (event) => {
      if (event.target.closest?.("input, textarea, [contenteditable]")) return;
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMapOpen, sel, step]);

  const onTouchStart = (event) => {
    const t = event.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (event) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = event.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    step(dx < 0 ? 1 : -1);
  };

  return (
    <div
      className="relative isolate -mb-28 min-h-[calc(100vh-4rem)] overflow-x-clip pb-28 lg:-mb-16 lg:pb-16"
      data-testid="feldzug-path-screen"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {selectedEra && (
        <TopStrip
          era={selectedEra}
          stats={stats}
          missionDone={missionDone}
          onOpenMap={() => setIsMapOpen(true)}
          eras={eras}
          results={player.results}
        />
      )}

      <AnimatePresence initial={false} mode="wait" custom={direction}>
        {selectedEra && (
          <motion.div
            key={selectedEra.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -80 }}
            transition={{ duration: 0.22 }}
          >
            {hasLevels ? (
              <>
                <LevelPath
                  era={selectedEra}
                  onOpen={(level, unlocked) => setSel({ era: selectedEra, level, unlocked })}
                />
                {!current && (
                  <p className="px-4 pb-8 text-center text-sm font-bold text-[#5A3E1E]">Alles erobert in dieser Saison.</p>
                )}
              </>
            ) : (
              <ComingSoonPlaque era={selectedEra} />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <SeasonArrow era={prevEra} direction="prev" onClick={() => step(-1)} />
      <SeasonArrow era={nextEra} direction="next" onClick={() => step(1)} />

      <ReichskartePanel
        open={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        selectedEraId={selectedEraId}
        onSelectEra={goToEra}
        pickId={pickId}
        onPick={setPickId}
      />

      <LevelDialog era={sel?.era} level={sel?.level} unlocked={sel?.unlocked} onClose={() => setSel(null)} />
    </div>
  );
}
