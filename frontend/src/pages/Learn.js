import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CampaignMap } from "@/components/CampaignMap";
import { Lock, Star, ChevronRight, Target } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/lib/store";
import { SEASON_STYLE, levelsFor, passed } from "@/lib/game";
import { Guide } from "@/components/Guide";
import { RankBar } from "@/components/Rank";
import { LevelPath } from "@/components/LevelPath";
import { LevelDialog } from "@/components/LevelDialog";
import { MissionList, StreakWeek } from "@/components/Daily";
import { ChestShelf } from "@/components/ChestDialog";

const SeasonBanner = ({ era, levels, results }) => {
  const s = SEASON_STYLE[era.num];
  const got = levels.reduce((a, l) => a + (results[l.quest.id]?.stars || 0), 0);
  return (
    <div className="plaque rounded-xl p-5 text-white flex items-center justify-between gap-4" style={{ background: s.c, backgroundImage: `linear-gradient(100deg, ${s.c} 35%, ${s.c}8C 75%, transparent), url(${era.image})`, backgroundSize: "cover", backgroundPosition: "center", boxShadow: `0 5px 0 ${s.d}` }} data-testid={`season-banner-${era.id}`}>
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest opacity-90">Saison {era.num} · {era.period}</p>
        <p className="font-display font-extrabold text-2xl leading-tight">{era.title}</p>
        <p className="text-sm font-bold flex items-center gap-1 mt-1"><Star className="w-4 h-4 fill-white" stroke="none" />{got} / {levels.length * 3} Sterne</p>
      </div>
      <Link to={`/spiel/epoche/${era.id}`} data-testid={`season-overview-${era.id}`} className="shrink-0 rounded-lg border-2 border-white/60 px-3 py-2 text-xs font-extrabold uppercase hover:bg-white/15">Überblick</Link>
    </div>
  );
};

const Island = ({ era }) => (
  <Link to={`/spiel/epoche/${era.id}`} data-testid={`season-island-${era.id}`} className="flex items-center gap-4 rounded-xl border-2 border-dashed border-[#A8926A] bg-[#E3D4B0] p-4 hover:bg-[#E3D4B0] transition-colors">
    <span className="w-12 h-12 rounded-lg bg-[#BDAE8E] flex items-center justify-center shrink-0"><Lock className="w-5 h-5 text-[#8F7C62]" /></span>
    <div className="flex-1 min-w-0">
      <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#8F7C62]">Saison {era.num} · {era.period}</p>
      <p className="font-display font-extrabold text-lg text-[#6B5A45] leading-tight">{era.title}</p>
    </div>
    <span className="text-[11px] font-extrabold text-[#8F7C62] uppercase">Demnächst</span>
  </Link>
);

export default function Learn() {
  const { eras, player, stats, missions } = useStore();
  const [sel, setSel] = useState(null);
  const navigate = useNavigate();
  const pickTerritory = (e, playable) => (playable ? document.getElementById(`season-${e.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }) : navigate(`/spiel/epoche/${e.id}`));
  const current = useMemo(() => {
    for (const e of eras) for (const l of levelsFor(e)) if (!passed(player.results[l.quest.id])) return { era: e, level: l, unlocked: true };
    return null;
  }, [eras, player.results]);
  const go = () => {
    if (!current) return toast("Alle verfügbaren Level sind erobert – neue Saisons folgen bald!");
    document.getElementById(`level-${current.level.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => setSel(current), 450);
  };
  const greet = !stats.securedToday ? `Hallo ${player.name}! Spiel heute ein Level, damit deine Serie weiterbrennt.` : `Stark, ${player.name}! Deine Serie ist für heute gesichert.`;
  const done = missions.list.filter((m) => m.done).length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 grid lg:grid-cols-[1fr_300px] gap-8">
      <div className="min-w-0">
        <section className="card-game p-5 sm:p-6 dots-bg" data-testid="learn-hero">
          <Guide pose="happy" size={132} text={greet} testId="home-guide" />
          <div className="mt-5"><RankBar xp={stats.xp} /></div>
          <button data-testid="continue-button" onClick={go} className="btn3d w-full mt-5 py-4 text-lg bg-[#4F7A3A] [--edge:#34522A] text-white">
            {current ? `Weiterspielen · ${current.level.title}` : "Alles erobert!"}
          </button>
          <Link to="/spiel/missionen" data-testid="home-missions-link" className="lg:hidden mt-4 flex items-center justify-between rounded-lg bg-[#E3D0A8] px-4 py-3 font-extrabold text-sm text-[#844A1A]">
            <span className="flex items-center gap-2"><Target className="w-4 h-4" />Tagesmissionen {done}/3</span><ChevronRight className="w-4 h-4" />
          </Link>
        </section>
        <div className="mt-8"><CampaignMap onSelect={pickTerritory} /></div>
        <div className="mt-10 space-y-8">
          {eras.map((e) => {
            const levels = levelsFor(e);
            if (!levels.length) return <Island key={e.id} era={e} />;
            return (
              <section key={e.id} id={`season-${e.id}`} className="scroll-mt-24">
                <SeasonBanner era={e} levels={levels} results={player.results} />
                <LevelPath era={e} onOpen={(level, unlocked) => setSel({ era: e, level, unlocked })} />
              </section>
            );
          })}
        </div>
      </div>
      <aside className="hidden lg:block space-y-5 sticky top-24 self-start">
        <div className="card-game p-5"><p className="font-display font-extrabold text-xl mb-3">Tagesmissionen</p><MissionList compact /></div>
        <div className="card-game p-5"><StreakWeek /></div>
        <div className="card-game p-5"><p className="font-display font-extrabold text-xl mb-3">Truhen</p><ChestShelf /></div>
      </aside>
      <LevelDialog era={sel?.era} level={sel?.level} unlocked={sel?.unlocked} onClose={() => setSel(null)} />
    </div>
  );
}
