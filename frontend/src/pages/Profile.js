import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Award, Lock, Star, Trophy, Flame, Zap, ShieldCheck, Layers, MapPin, LogOut } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { BADGES, CARDS } from "@/lib/game";
import { RankBar } from "@/components/Rank";
import { HistoryCard } from "@/components/Collectibles";
import { HomeRegionMap } from "@/components/HomeRegionMap";
import { Input } from "@/components/ui/input";

const Tile = ({ Icon, label, value, color, id }) => (
  <div className="card-game p-4 flex items-center gap-3">
    <Icon className="w-7 h-7 shrink-0" style={{ color }} />
    <div><p data-testid={id} className="font-display font-extrabold text-2xl leading-none">{value}</p><p className="text-xs font-bold text-[#7D6A52] mt-1">{label}</p></div>
  </div>
);

const BANNERS = [["#8A2F2F", "Karmesin"], ["#2F5D8A", "Königsblau"], ["#3E6B52", "Waldgrün"], ["#B8862A", "Gold"], ["#2A1E14", "Schwarz"], ["#7A5232", "Umbra"]];

const RESULT = { won: ["Sieg", "#4F7A3A"], lost: ["Niederlage", "#9E2F2A"], draw: ["Remis", "#B8692A"] };

export default function Profile() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { player, stats, eras, setName, setBanner, resetPlayer } = useStore();
  const [name, setLocal] = useState(player.name);
  const d = player.duels;

  const onSignOut = () => {
    signOut();
    toast.success("Abgemeldet");
    navigate("/");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 space-y-10">
      <section className="card-game p-6 dots-bg">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#B8692A]">Spielerprofil</p>
        <h1 className="font-display font-extrabold text-4xl mb-1" data-testid="profile-name">{player.name}</h1>
        {user?.email && <p className="mb-4 text-sm font-bold text-[#7D6A52]" data-testid="profile-email">{user.email}</p>}
        <RankBar xp={stats.xp} />
        <p className="flex items-center gap-2 mt-4 font-extrabold text-sm" data-testid="profile-home-region">
          <MapPin className="w-4 h-4 text-[#8A2F2F]" />
          {player.homeRegion ? <>Heimat: <span style={{ color: player.banner }}>{player.homeRegion}</span></> : <span className="text-[#7D6A52]">Heimat noch nicht gewählt – unten auf der Karte tippen.</span>}
        </p>
      </section>
      <section>
        <h2 className="font-display font-extrabold text-2xl mb-1">Deine Heimat</h2>
        <p className="text-sm font-semibold text-[#7D6A52] mb-4">Dieselbe Reichskarte wie im Feldzug – hier setzt du deinen Heimat-Marker. Er steht danach auch zwischen deinen Eroberungen und in der Rangliste.</p>
        <HomeRegionMap />
      </section>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <Tile Icon={Zap} label="Erfahrung (XP)" value={stats.xp} color="#D4A648" id="profile-xp" />
        <Tile Icon={Flame} label={`Serie · Rekord ${stats.bestStreak}`} value={stats.streak} color="#B8692A" id="profile-streak" />
        <Tile Icon={Star} label="Sterne" value={stats.stars} color="#9C7424" id="profile-stars" />
        <Tile Icon={ShieldCheck} label="Saisons erobert" value={`${stats.conquered}/${eras.length}`} color="#4F7A3A" id="profile-conquered" />
        <Tile Icon={Trophy} label="Duell-Trophäen" value={d.trophies} color="#D2802E" id="profile-trophies" />
        <Tile Icon={Layers} label="Geschichtskarten" value={`${player.cards.length}/${CARDS.length}`} color="#2F5D8A" id="profile-cards" />
      </div>
      <section>
        <h2 className="font-display font-extrabold text-2xl mb-1">Dein Banner</h2>
        <p className="text-sm font-semibold text-[#7D6A52] mb-4">Eroberte Territorien auf der Reichskarte tragen diese Farbe.</p>
        <div className="flex flex-wrap gap-3" data-testid="banner-picker">
          {BANNERS.map(([c, n]) => (
            <button key={c} onClick={() => setBanner(c)} data-testid={`banner-${n.toLowerCase()}`} aria-label={n}
              className={`flex flex-col items-center gap-1 rounded-lg border-2 px-3 py-2 ${player.banner === c ? "border-[#2A1E14] bg-[#F6ECD2]" : "border-transparent"}`}>
              <svg viewBox="0 0 30 40" className="w-8 h-11"><path d="M2 1 H28 V30 L15 38 L2 30 Z" fill={c} stroke="#E8C46A" strokeWidth="2" /></svg>
              <span className="text-[11px] font-extrabold">{n}</span>
            </button>
          ))}
        </div>
      </section>
      <section>
        <h2 className="font-display font-extrabold text-2xl mb-4">Kartensammlung</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4" data-testid="card-collection">
          {CARDS.map((c) => <HistoryCard key={c.id} card={c} owned={player.cards.includes(c.id)} />)}
        </div>
        <p className="text-xs font-bold text-[#7D6A52] mt-3">Karten findest du in Schatztruhen.</p>
      </section>
      <section>
        <h2 className="font-display font-extrabold text-2xl mb-4">Duell-Bilanz</h2>
        <div className="card-game p-5" data-testid="profile-duel-record">
          <p className="font-extrabold"><span className="text-[#4F7A3A]">{d.won} {d.won === 1 ? "Sieg" : "Siege"}</span> · <span className="text-[#B8692A]">{d.draw} Remis</span> · <span className="text-[#9E2F2A]">{d.lost} {d.lost === 1 ? "Niederlage" : "Niederlagen"}</span></p>
          <div className="mt-3 space-y-2">
            {d.history.length ? d.history.slice(0, 5).map((h, i) => (
              <p key={i} className="text-sm font-semibold flex justify-between gap-3" data-testid={`duel-history-${i}`}><span>vs. {h.opponent}</span><span style={{ color: RESULT[h.result][1] }} className="font-extrabold">{RESULT[h.result][0]} {h.me}:{h.them}</span></p>
            )) : <p className="text-sm font-semibold text-[#7D6A52]">Noch keine Duelle gespielt.</p>}
          </div>
        </div>
      </section>
      <section id="abzeichen">
        <h2 className="font-display font-extrabold text-2xl mb-4">Abzeichen</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {BADGES.map((b) => {
            const has = stats.badges.includes(b.id);
            return (
              <div key={b.id} data-testid={`badge-${b.id}`} data-unlocked={has} className={`card-game p-4 text-center ${has ? "" : "opacity-50"}`}>
                <span className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center ${has ? "bg-[#D4A648] shadow-[0_4px_0_#9C7424]" : "bg-[#D9C7A0]"}`}>
                  {has ? <Award className="w-7 h-7 text-white" /> : <Lock className="w-6 h-6 text-[#A8926A]" />}
                </span>
                <p className="font-extrabold text-sm mt-3">{b.title}</p><p className="text-[11px] font-semibold text-[#7D6A52]">{b.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
      <section className="max-w-md">
        <h2 className="font-display font-extrabold text-2xl mb-4">Einstellungen</h2>
        <div className="flex gap-2">
          <Input data-testid="profile-name-input" value={name} onChange={(e) => setLocal(e.target.value)} className="rounded-lg border-2 h-12 font-bold" />
          <button data-testid="profile-name-save" onClick={() => { setName(name.trim() || "Gast"); toast.success("Name gespeichert"); }} className="btn3d px-5 bg-[#4F7A3A] [--edge:#34522A] text-white text-sm">Speichern</button>
        </div>
        <button data-testid="profile-reset-button" onClick={() => { resetPlayer(); setLocal("Gast"); toast("Fortschritt zurückgesetzt"); }} className="btn3d mt-4 px-5 py-3 bg-[#F5EAD0] border-2 border-[#B98377] [--edge:#B98377] text-[#6E1F1B] text-sm">Fortschritt zurücksetzen</button>
        <button type="button" data-testid="profile-logout" onClick={onSignOut} className="btn3d mt-3 flex items-center gap-2 px-5 py-3 bg-[#2A1E14] [--edge:#1A110A] text-[#F0DCA0] text-sm">
          <LogOut className="w-4 h-4" /> Abmelden
        </button>
      </section>
    </div>
  );
}
