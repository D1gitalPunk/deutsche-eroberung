import { Link } from "react-router-dom";
import { Check, Play } from "lucide-react";
import { useStore } from "@/lib/store";
import { QUIZ_TYPES, periodKey } from "@/lib/game";
import { PageHead } from "@/components/PageHead";
import { Guide } from "@/components/Guide";
import { MissionList, StreakWeek } from "@/components/Daily";
import { ChestShelf } from "@/components/ChestDialog";

export default function Missions() {
  const { playedPeriod, missions } = useStore();
  const open = missions.list.filter((m) => !m.done).length;
  return (
    <>
      <PageHead eyebrow="Jeden Tag neu" title="Missionen" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        <Guide pose="thinking" size={110} text={open ? `Noch ${open} ${open === 1 ? "Mission" : "Missionen"} heute – schaffst du alle drei, gibt's eine Truhe!` : "Alle Missionen erfüllt! Hol dir deine Truhe."} testId="missions-guide" />
        <div className="grid md:grid-cols-2 gap-6">
          <section><h2 className="font-display font-extrabold text-2xl mb-3">Tagesmissionen</h2><MissionList /></section>
          <section className="space-y-6">
            <div><h2 className="font-display font-extrabold text-2xl mb-3">Serie</h2><div className="card-game p-5"><StreakWeek /></div></div>
            <div><h2 className="font-display font-extrabold text-2xl mb-3">Truhen</h2><div className="card-game p-5"><ChestShelf /></div></div>
          </section>
        </div>
        <section>
          <h2 className="font-display font-extrabold text-2xl mb-3">Herausforderungen</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {Object.entries(QUIZ_TYPES).map(([k, t]) => {
              const done = playedPeriod(`${k}-${periodKey(k)}`);
              return (
                <Link key={k} to={`/spiel/quiz/${k}`} data-testid={`challenge-${k}`} className="plaque rounded-xl p-5 text-white block hover:-translate-y-1 transition-transform" style={{ background: t.color, boxShadow: `0 6px 0 ${t.edge}` }}>
                  <p className="font-display font-extrabold text-2xl">{t.label}</p>
                  <p className="font-bold text-sm opacity-95">{t.count} Fragen · {t.reward}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 bg-[#F5EAD0] rounded-xl px-3 py-1.5 text-xs font-extrabold uppercase" style={{ color: t.edge }} data-testid={`challenge-status-${k}`}>
                    {done ? <><Check className="w-4 h-4" strokeWidth={3} />Gespielt</> : <><Play className="w-4 h-4" />Spielen</>}
                  </span>
                </Link>
              );
            })}
          </div>
          <p className="text-xs font-bold text-[#7D6A52] mt-3">Saisonfinale: in den letzten zwei Wochen jeder Saison – demnächst.</p>
        </section>
      </div>
    </>
  );
}
