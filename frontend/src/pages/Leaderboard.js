import { useEffect, useMemo, useState } from "react";
import { Flame, Star, Trophy, Zap } from "lucide-react";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { RANKS, rankIndex } from "@/lib/game";
import { fetchLeaderboardRows } from "@/lib/player-sync";
import { RankEmblem } from "@/components/Rank";
import { useScene } from "@/components/SceneBackdrop";
import { RANGLISTE_ART } from "@/assets/scenes";

const MEDAL = ["#D4A648", "#B8C4D6", "#D2802E"];

export default function Leaderboard() {
  const { user } = useAuth();
  const { player, stats } = useStore();
  useScene(RANGLISTE_ART, "leaderboard-backdrop");
  const [region, setRegion] = useState("Alle");
  const [remote, setRemote] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      setError("");
      try {
        const rows = await fetchLeaderboardRows({ limit: 50 });
        if (alive) setRemote(rows);
      } catch (err) {
        if (alive) {
          setRemote([]);
          setError(err?.message || "Rangliste konnte nicht geladen werden.");
        }
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [player.xp, player.duels.trophies, stats.stars, stats.streak, player.name, player.homeRegion]);

  const me = useMemo(() => ({
    id: user?.id || "me",
    name: player.name,
    region: player.homeRegion || "Du",
    xp: stats.xp,
    stars: stats.stars,
    trophies: player.duels.trophies,
    streak: stats.streak,
    me: true,
  }), [user?.id, player.name, player.homeRegion, player.duels.trophies, stats.xp, stats.stars, stats.streak]);

  const rows = useMemo(() => {
    const others = remote.filter((r) => r.id !== me.id);
    return [...others, me]
      .filter((r) => region === "Alle" || r.region === region || r.me)
      .sort((a, b) => b.xp - a.xp);
  }, [remote, me, region]);

  const regions = useMemo(() => {
    const set = new Set(remote.map((r) => r.region).filter(Boolean));
    if (player.homeRegion) set.add(player.homeRegion);
    return ["Alle", ...Array.from(set).sort((a, b) => a.localeCompare(b, "de"))];
  }, [remote, player.homeRegion]);

  return (
    <div className="mx-auto max-w-5xl space-y-3 px-4 pt-3 sm:px-6 md:space-y-6 md:pt-8" data-testid="leaderboard-screen">
      <div className="card-game px-3 pb-3 pt-2.5 sm:px-5 sm:pt-4" data-testid="leaderboard-head">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#B8692A]">Saison Sommer 2026</p>
            <h1 className="font-display text-4xl font-extrabold leading-none text-[#2A1E14] sm:text-5xl sm:leading-tight">Rangliste</h1>
          </div>
          <RankEmblem index={rankIndex(stats.xp)} size={52} />
        </div>
        <p className="mt-1.5 max-w-2xl text-sm font-semibold leading-snug text-[#6B5A45] sm:text-base">
          XP aus Levels, Missionen, Herausforderungen und Duellen – live aus den Spielerprofilen.
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2 border-t-2 border-[#C9A45C]/60 pt-2.5 sm:mt-3 sm:pt-3">
          {regions.map((r) => (
            <button key={r} onClick={() => setRegion(r)} data-testid={`leaderboard-filter-${r.toLowerCase()}`}
              className={`min-h-9 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-colors ${region === r ? "border-[#2F5D8A] bg-[#D3D9DC] text-[#1F4266]" : "border-[#B89B6A] bg-[#F5EAD0] text-[#6B5A45]"}`}>{r}</button>
          ))}
        </div>
      </div>

      <section className="card-game space-y-2 p-2.5 sm:space-y-2.5 sm:p-4" data-testid="leaderboard-table">
        {loading && <p className="px-1 text-sm font-semibold text-[#7D6A52]">Rangliste wird geladen…</p>}
        {!loading && error && <p className="px-1 text-sm font-semibold text-[#9E2F2A]">{error}</p>}
          {rows.map((r, i) => (
            <div key={r.me ? "me" : r.id || r.name} data-testid={r.me ? "leaderboard-row-me" : `leaderboard-row-${i}`}
              className={`flex items-center gap-3 rounded-lg border-2 px-3 py-2.5 sm:gap-4 sm:px-4 ${rowTone(r, i)}`}>
              <span className="w-9 h-9 rounded-full flex items-center justify-center font-display font-extrabold text-lg shrink-0" style={{ background: MEDAL[i] || "#D9C7A0", color: MEDAL[i] ? "#fff" : "#7D6A52" }}>{i + 1}</span>
              <RankEmblem index={rankIndex(r.xp)} size={36} />
              <div className="flex-1 min-w-0">
                <p className="font-extrabold truncate">{r.name}{r.me && <span className="ml-2 text-[10px] uppercase text-[#4F7A3A]">Du</span>}</p>
                <p className="text-xs font-bold text-[#7D6A52]">{RANKS[rankIndex(r.xp)].name} · {r.region}</p>
                {/* Below lg: stats under name. From lg: shown on the right. */}
                <p className="lg:hidden mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-extrabold text-[#6B5A45]" data-testid="leaderboard-row-stats-mobile">
                  <span className="inline-flex items-center gap-1 text-[#9C7424]"><Star className="w-3.5 h-3.5 fill-[#D4A648]" stroke="none" />{r.stars}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#D2802E]"><Trophy className="w-3.5 h-3.5" />{r.trophies}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#B8692A]"><Flame className="w-3.5 h-3.5" />{r.streak}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#2A1E14]"><Zap className="w-3.5 h-3.5 text-[#D4A648] fill-[#D4A648]" />{r.xp.toLocaleString("de-DE")}</span>
                </p>
              </div>
              <span className="hidden lg:flex items-center gap-1 text-sm font-extrabold text-[#9C7424]"><Star className="w-4 h-4 fill-[#D4A648]" stroke="none" />{r.stars}</span>
              <span className="hidden lg:flex items-center gap-1 text-sm font-extrabold text-[#D2802E]"><Trophy className="w-4 h-4" />{r.trophies}</span>
              <span className="hidden lg:flex items-center gap-1 text-sm font-extrabold text-[#B8692A]"><Flame className="w-4 h-4" />{r.streak}</span>
              <span className="hidden lg:flex items-center gap-1 font-extrabold text-[#2A1E14] w-20 justify-end"><Zap className="w-4 h-4 text-[#D4A648] fill-[#D4A648]" />{r.xp.toLocaleString("de-DE")}</span>
            </div>
          ))}
      </section>
    </div>
  );
}

function rowTone(row, index) {
  if (row.me) return "border-[#4F7A3A] bg-[#DCE3C8] shadow-[0_3px_0_#4F7A3A]";
  if (index < MEDAL.length) return "border-[#C9A45C] bg-[#F6ECD2] shadow-[0_3px_0_#B89B6A]";
  return "border-[#D9C7A0] bg-[#F6ECD2]/70";
}
