import { Flame, Snowflake, Check, Target, Gift } from "lucide-react";
import { useStore } from "@/lib/store";
import { localDate, today } from "@/lib/game";

const WD = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];

export const StreakWeek = () => {
  const { player, stats } = useStore();
  const days = Array.from({ length: 7 }, (_, k) => { const d = new Date(); d.setDate(d.getDate() - (6 - k)); return d; });
  return (
    <div data-testid="streak-week">
      <div className="flex items-center gap-3">
        <Flame className={`w-8 h-8 sm:w-10 sm:h-10 ${stats.streak ? "text-[#B8692A] fill-[#D4A648]" : "text-[#A8926A]"}`} />
        <div>
          <p className="font-display font-extrabold text-2xl sm:text-3xl leading-none" data-testid="streak-counter-value">{stats.streak} {stats.streak === 1 ? "Tag" : "Tage"}</p>
          <p className="text-xs font-bold text-[#7D6A52] mt-1 flex items-center gap-1"><Snowflake className="w-3 h-3 text-[#2F5D8A]" />{player.freezes} Serien-Schutz</p>
        </div>
      </div>
      <div className="flex justify-between mt-2.5 sm:mt-4">
        {days.map((d) => {
          const key = localDate(d); const on = player.days.includes(key); const isToday = key === today();
          return (
            <div key={key} className="flex flex-col items-center gap-1">
              <span className={`text-[11px] font-extrabold ${isToday ? "text-[#B8692A]" : "text-[#7D6A52]"}`}>{WD[d.getDay()]}</span>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center ${on ? "bg-[#B8692A]" : "bg-[#D9C7A0]"} ${isToday && !on ? "ring-2 ring-[#B8692A] ring-offset-2" : ""}`}>
                {on ? <Flame className="w-4 h-4 text-white fill-white" /> : null}
              </span>
            </div>
          );
        })}
      </div>
      {!stats.securedToday && <p data-testid="streak-reminder" className="mt-2.5 sm:mt-4 text-sm font-bold text-[#844A1A] bg-[#E3D0A8] rounded-xl px-3 py-1.5 sm:py-2">Spiele heute ein Level, um deine Serie zu sichern!</p>}
    </div>
  );
};

export const MissionList = () => {
  const { missions } = useStore();
  return (
    <div className="space-y-2 sm:space-y-2.5" data-testid="mission-list">
      {missions.list.map((m) => (
        <div key={m.id} data-testid={`mission-${m.id}`} className={`flex items-center gap-3 rounded-lg border-2 px-3 py-1.5 sm:py-2.5 ${m.done ? "border-[#4F7A3A]/60 bg-[#E4EAD2]" : "border-[#C9A45C]/70 bg-[#FBF4E2]"}`}>
          <div className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${m.done ? "bg-[#4F7A3A]" : "bg-[#E3D0A8]"}`}>
            {m.done ? <Check className="w-6 h-6 text-white" strokeWidth={3} /> : <Target className="w-6 h-6 text-[#B8692A]" />}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between gap-2"><p className="font-extrabold text-sm leading-tight">{m.label}</p><span className="text-xs font-extrabold text-[#B8692A] shrink-0">+{m.xp} XP</span></div>
            <div className="h-3 rounded-full bg-[#D9C7A0] mt-1.5 sm:mt-2 overflow-hidden">
              <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${(m.progress / m.goal) * 100}%`, background: m.done ? "#4F7A3A" : "#D4A648" }} />
            </div>
            <p className="text-[11px] font-bold text-[#7D6A52] mt-1" data-testid={`mission-progress-${m.id}`}>{m.progress} / {m.goal}</p>
          </div>
        </div>
      ))}
      <p className="pt-1 text-xs font-bold text-[#6B5A45] flex items-center gap-1.5" data-testid="mission-chest-status">
        <Gift className="w-4 h-4 text-[#B5651D]" />{missions.chest ? "Tagestruhe verdient!" : "Alle drei erfüllen = Schatztruhe"}
      </p>
    </div>
  );
};
