import { useEffect, useMemo, useState } from "react";
import { Flame, Star, Trophy, Zap } from "lucide-react";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { RANKS, rankIndex } from "@/lib/game";
import { fetchLeaderboardRows } from "@/lib/player-sync";
import { PageHead } from "@/components/PageHead";
import { RankEmblem } from "@/components/Rank";

const MEDAL = ["#D4A648", "#B8C4D6", "#D2802E"];

export default function Leaderboard() {
  const { user } = useAuth();
  const { player, stats } = useStore();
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
        if (alive) setError(err?.message || "Rangliste konnte nicht geladen werden.");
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
    <>
      <PageHead eyebrow="Saison Sommer 2026" title="Rangliste">
        XP aus Levels, Missionen, Herausforderungen und Duellen – live aus den Spielerprofilen.
      </PageHead>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap gap-2 mb-5">
          {regions.map((r) => (
            <button key={r} onClick={() => setRegion(r)} data-testid={`leaderboard-filter-${r.toLowerCase()}`}
              className={`text-xs font-extrabold px-3 py-1.5 rounded-xl border-2 transition-colors ${region === r ? "border-[#2F5D8A] bg-[#D3D9DC] text-[#1F4266]" : "border-[#B89B6A] bg-[#F5EAD0] text-[#6B5A45]"}`}>{r}</button>
          ))}
        </div>
        {loading && <p className="mb-4 text-sm font-semibold text-[#7D6A52]">Rangliste wird geladen…</p>}
        {error && <p className="mb-4 text-sm font-semibold text-[#9E2F2A]">{error}</p>}
        <div className="space-y-3" data-testid="leaderboard-table">
          {rows.map((r, i) => (
            <div key={r.me ? "me" : r.id || r.name} data-testid={r.me ? "leaderboard-row-me" : `leaderboard-row-${i}`}
              className={`card-game flex items-center gap-3 sm:gap-4 px-4 py-3 ${r.me ? "!border-[#4F7A3A] !shadow-[0_4px_0_#4F7A3A] bg-[#DCE3C8]" : ""}`}>
              <span className="w-9 h-9 rounded-full flex items-center justify-center font-display font-extrabold text-lg shrink-0" style={{ background: MEDAL[i] || "#D9C7A0", color: MEDAL[i] ? "#fff" : "#7D6A52" }}>{i + 1}</span>
              <RankEmblem index={rankIndex(r.xp)} size={36} />
              <div className="flex-1 min-w-0">
                <p className="font-extrabold truncate">{r.name}{r.me && <span className="ml-2 text-[10px] uppercase text-[#4F7A3A]">Du</span>}</p>
                <p className="text-xs font-bold text-[#7D6A52]">{RANKS[rankIndex(r.xp)].name} · {r.region}</p>
              </div>
              <span className="hidden sm:flex items-center gap-1 text-sm font-extrabold text-[#9C7424]"><Star className="w-4 h-4 fill-[#D4A648]" stroke="none" />{r.stars}</span>
              <span className="hidden sm:flex items-center gap-1 text-sm font-extrabold text-[#D2802E]"><Trophy className="w-4 h-4" />{r.trophies}</span>
              <span className="hidden md:flex items-center gap-1 text-sm font-extrabold text-[#B8692A]"><Flame className="w-4 h-4" />{r.streak}</span>
              <span className="flex items-center gap-1 font-extrabold text-[#2A1E14] w-20 justify-end"><Zap className="w-4 h-4 text-[#D4A648] fill-[#D4A648]" />{r.xp.toLocaleString("de-DE")}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
