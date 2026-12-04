import { Link } from "react-router-dom";
import { Check, Flame, Gift, Play, Swords, Target } from "lucide-react";
import { useStore } from "@/lib/store";
import { QUIZ_TYPES, periodKey } from "@/lib/game";
import { MissionList, StreakWeek } from "@/components/Daily";
import { ChestShelf } from "@/components/ChestDialog";
import { useScene } from "@/components/SceneBackdrop";
import { GUIDE_IMG_CLASS } from "@/components/Guide";
import { GamePanel } from "@/components/GamePanel";
import { guideSrc, useGuideSeason } from "@/lib/guide";
import { MISSIONEN_ART } from "@/assets/scenes";

export default function Missions() {
  const { missions } = useStore();
  useScene(MISSIONEN_ART, "missions-backdrop");
  const open = missions.list.filter((m) => !m.done).length;
  const guideText = open
    ? `Noch ${open} ${open === 1 ? "Mission" : "Missionen"} heute – schaffst du alle drei, gibt's eine Truhe!`
    : "Alle Missionen erfüllt! Hol dir deine Truhe.";

  return (
    <div className="relative" data-testid="missions-screen">

      <div className="mx-auto max-w-5xl space-y-3 px-4 pt-3 sm:px-6 md:space-y-6 md:pt-8">
        <MissionsHead guideText={guideText} />

        <div className="grid gap-3 md:grid-cols-2 md:items-start md:gap-6" data-testid="missions-board">
          <GamePanel title="Serie" Icon={Flame} testId="missions-serie" className="md:col-start-2 md:row-start-1">
            <StreakWeek />
          </GamePanel>
          <GamePanel title="Tagesmissionen" Icon={Target} testId="missions-daily" className="md:col-start-1 md:row-span-2 md:row-start-1">
            <MissionList />
          </GamePanel>
          <GamePanel title="Truhen" Icon={Gift} testId="missions-chests" className="md:col-start-2 md:row-start-2">
            <ChestShelf />
          </GamePanel>
        </div>

        <GamePanel title="Herausforderungen" Icon={Swords} testId="missions-challenges">
          <ChallengeRows />
        </GamePanel>
      </div>
    </div>
  );
}

function MissionsHead({ guideText }) {
  const guide = useGuideSeason();
  return (
    <div className="card-game flex items-end gap-3 px-3 pt-2 sm:gap-4 sm:px-5 sm:pt-3" data-testid="missions-guide">
      <img
        src={guideSrc({ pose: "thinking", season: guide.season, episode: guide.episode })}
        alt="Dein Begleiter"
        className={`mb-2 h-16 sm:mb-3 sm:h-24 ${GUIDE_IMG_CLASS}`}
        data-testid="missions-guide-img"
      />
      <div className="min-w-0 flex-1 pb-2.5 sm:pb-3">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#B8692A]">Jeden Tag neu</p>
        <h1 className="font-display text-4xl font-extrabold leading-none text-[#2A1E14] sm:text-5xl sm:leading-tight">Missionen</h1>
        <p className="mt-1 text-sm font-semibold italic leading-snug text-[#5A3E1E] sm:text-base" data-testid="missions-guide-text">
          {guideText}
        </p>
      </div>
    </div>
  );
}

function ChallengeRows() {
  const { playedPeriod } = useStore();
  return (
    <>
      <div className="grid gap-3 md:grid-cols-3 md:gap-4">
        {Object.entries(QUIZ_TYPES).map(([k, t]) => {
          const done = playedPeriod(`${k}-${periodKey(k)}`);
          return (
            <Link
              key={k}
              to={`/spiel/quiz/${k}`}
              data-testid={`challenge-${k}`}
              className="plaque flex min-h-12 items-center gap-3 rounded-xl px-4 py-3 text-white transition-transform hover:-translate-y-1 md:flex-col md:items-start md:p-5"
              style={{ background: t.color, boxShadow: `0 6px 0 ${t.edge}` }}
            >
              <div className="min-w-0 flex-1">
                <p className="font-display text-xl font-extrabold leading-tight md:text-2xl">{t.label}</p>
                <p className="text-sm font-bold opacity-95">{t.count} Fragen · {t.reward}</p>
              </div>
              <span
                className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-[#F5EAD0] px-3 py-1.5 text-xs font-extrabold uppercase"
                style={{ color: t.edge }}
                data-testid={`challenge-status-${k}`}
              >
                {done ? <><Check className="h-4 w-4" strokeWidth={3} />Gespielt</> : <><Play className="h-4 w-4" />Spielen</>}
              </span>
            </Link>
          );
        })}
      </div>
      <p className="mt-4 text-xs font-bold text-[#7D6A52]">Saisonfinale: in den letzten zwei Wochen jeder Saison – demnächst.</p>
    </>
  );
}
