import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Award, Lock, Star, Trophy, Flame, Zap, ShieldCheck, Layers, LogOut, Pencil } from "lucide-react";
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
    <div>
      <p data-testid={id} className="font-display font-extrabold text-2xl leading-none">{value}</p>
      <p className="text-xs font-bold text-[#7D6A52] mt-1">{label}</p>
    </div>
  </div>
);

const BANNERS = [
  ["#8A2F2F", "Karmesin"],
  ["#2F5D8A", "Königsblau"],
  ["#3E6B52", "Waldgrün"],
  ["#B8862A", "Gold"],
  ["#2A1E14", "Schwarz"],
  ["#7A5232", "Umbra"],
];

const RESULT = { won: ["Sieg", "#4F7A3A"], lost: ["Niederlage", "#9E2F2A"], draw: ["Remis", "#B8692A"] };

const BannerFlag = ({ color, className = "w-5 h-7" }) => (
  <svg viewBox="0 0 30 40" className={className} aria-hidden>
    <path d="M2 1 H28 V30 L15 38 L2 30 Z" fill={color} stroke="#E8C46A" strokeWidth="2" />
  </svg>
);

const rowChangeClass =
  "shrink-0 min-h-11 px-1 font-display font-extrabold text-[13px] text-[#8A2F2F] hover:underline";

export default function Profile() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { player, stats, eras, setName, setBanner, resetPlayer } = useStore();
  const [name, setLocal] = useState(player.name);
  const [editingName, setEditingName] = useState(false);
  const [panel, setPanel] = useState(null); // "heimat" | "banner" | null
  const [showAllCards, setShowAllCards] = useState(false);
  const d = player.duels;
  const bannerName = BANNERS.find(([c]) => c === player.banner)?.[1] || "Karmesin";

  useEffect(() => {
    setLocal(player.name);
  }, [player.name]);

  const onSignOut = () => {
    signOut();
    toast.success("Abgemeldet");
    navigate("/");
  };

  const saveName = () => {
    setName(name.trim() || "Gast");
    toast.success("Name gespeichert");
    setEditingName(false);
  };

  const togglePanel = (next) => {
    setPanel((cur) => (cur === next ? null : next));
  };

  const onReset = () => {
    resetPlayer();
    setLocal("Gast");
    toast("Fortschritt zurückgesetzt");
  };

  const accountButtons = (idSuffix = "") => (
    <>
      <button
        type="button"
        data-testid={`profile-reset-button${idSuffix}`}
        onClick={onReset}
        className="btn3d w-full px-5 py-3 bg-[#F5EAD0] border-2 border-[#B98377] [--edge:#B98377] text-[#6E1F1B] text-sm"
      >
        Fortschritt zurücksetzen
      </button>
      <button
        type="button"
        data-testid={`profile-logout${idSuffix}`}
        onClick={onSignOut}
        className="btn3d w-full flex items-center justify-center gap-2 px-5 py-3 bg-[#2A1E14] [--edge:#1A110A] text-[#F0DCA0] text-sm"
      >
        <LogOut className="w-4 h-4" /> Abmelden
      </button>
    </>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-48 lg:pb-8">
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,430px)_1fr] lg:gap-x-8 lg:gap-y-10 lg:items-start">
        {/* Identity + collapsible panels — left on desktop */}
        <div className="order-1 lg:col-start-1 lg:row-start-1 space-y-6">
          <section className="card-game p-4 lg:p-6 dots-bg">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#B8692A]">Spielerprofil</p>

            <div className="mt-1 flex items-start gap-3">
              <h1 className="font-display font-extrabold text-4xl flex-1 min-w-0" data-testid="profile-name">
                {player.name}
              </h1>
              <button
                type="button"
                data-testid="profile-name-edit"
                onClick={() => setEditingName((v) => !v)}
                className="shrink-0 min-h-11 px-3 rounded-lg border-2 border-[#7A5A30] bg-[#F6ECD2] font-display font-extrabold text-[12px] sm:text-[13px] text-[#2A1E14] inline-flex items-center gap-1.5"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden />
                Ändern
              </button>
            </div>

            {editingName && (
              <div className="mt-3 flex gap-2" data-testid="profile-name-editor">
                <Input
                  data-testid="profile-name-input"
                  value={name}
                  onChange={(e) => setLocal(e.target.value)}
                  className="rounded-lg border-2 h-12 font-bold"
                />
                <button
                  type="button"
                  data-testid="profile-name-save"
                  onClick={saveName}
                  className="btn3d shrink-0 px-5 h-12 bg-[#4F7A3A] [--edge:#34522A] text-white text-sm"
                >
                  Speichern
                </button>
              </div>
            )}

            {user?.email && (
              <p className="mt-2 mb-4 text-sm font-bold text-[#7D6A52]" data-testid="profile-email">
                {user.email}
              </p>
            )}
            {!user?.email && <div className="mb-4" />}

            <RankBar xp={stats.xp} />

            <div className="mt-4 border-t-[1.5px] border-[rgba(122,90,48,0.35)]">
              <div className="flex items-center gap-3 min-h-11 py-2" data-testid="profile-home-region">
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#7D6A52]">Heimat</p>
                  <p className="font-extrabold text-base sm:text-lg leading-tight mt-0.5">
                    {player.homeRegion ? (
                      <span style={{ color: player.banner }}>{player.homeRegion}</span>
                    ) : (
                      <span className="text-[#7D6A52]">Noch nicht gewählt</span>
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  data-testid="profile-heimat-edit"
                  onClick={() => togglePanel("heimat")}
                  className={rowChangeClass}
                >
                  Ändern
                </button>
              </div>

              <div
                className="flex items-center gap-3 min-h-11 py-2 border-t-[1.5px] border-[rgba(122,90,48,0.35)]"
                data-testid="profile-banner-row"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#7D6A52]">Banner</p>
                  <p className="font-extrabold text-base sm:text-lg leading-tight mt-0.5 flex items-center gap-2">
                    <BannerFlag color={player.banner} />
                    <span>{bannerName}</span>
                  </p>
                </div>
                <button
                  type="button"
                  data-testid="profile-banner-edit"
                  onClick={() => togglePanel("banner")}
                  className={rowChangeClass}
                >
                  Ändern
                </button>
              </div>
            </div>
          </section>

          {panel === "heimat" && (
            <section data-testid="profile-heimat-panel">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h2 className="font-display font-extrabold text-2xl">Deine Heimat</h2>
                <button
                  type="button"
                  data-testid="profile-heimat-close"
                  onClick={() => setPanel(null)}
                  className="min-h-11 px-2 font-display font-extrabold text-[13px] text-[#8A2F2F] hover:underline shrink-0"
                >
                  Schließen
                </button>
              </div>
              <p className="text-sm font-semibold text-[#7D6A52] mb-4">
                Dieselbe Reichskarte wie im Feldzug – hier setzt du deinen Heimat-Marker. Er steht danach auch zwischen deinen Eroberungen und in der Rangliste.
              </p>
              <HomeRegionMap />
            </section>
          )}

          {panel === "banner" && (
            <section data-testid="profile-banner-panel">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h2 className="font-display font-extrabold text-2xl">Dein Banner</h2>
                <button
                  type="button"
                  data-testid="profile-banner-close"
                  onClick={() => setPanel(null)}
                  className="min-h-11 px-2 font-display font-extrabold text-[13px] text-[#8A2F2F] hover:underline shrink-0"
                >
                  Schließen
                </button>
              </div>
              <p className="text-sm font-semibold text-[#7D6A52] mb-4">
                Eroberte Territorien auf der Reichskarte tragen diese Farbe.
              </p>
              <div className="flex flex-wrap gap-3" data-testid="banner-picker">
                {BANNERS.map(([c, n]) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setBanner(c)}
                    data-testid={`banner-${n.toLowerCase()}`}
                    aria-label={n}
                    className={`flex flex-col items-center gap-1 rounded-lg border-2 px-3 py-2 ${
                      player.banner === c ? "border-[#2A1E14] bg-[#F6ECD2]" : "border-transparent"
                    }`}
                  >
                    <BannerFlag color={c} className="w-8 h-11" />
                    <span className="text-[11px] font-extrabold">{n}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Desktop: directly under identity card / open panels */}
          <section className="hidden lg:block space-y-3" data-testid="profile-account-actions">
            {accountButtons()}
          </section>
        </div>

        {/* Stats + cards — right on desktop */}
        <div className="order-2 lg:col-start-2 lg:row-start-1 space-y-10">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <Tile Icon={Zap} label="Erfahrung (XP)" value={stats.xp} color="#D4A648" id="profile-xp" />
            <Tile Icon={Flame} label={`Serie · Rekord ${stats.bestStreak}`} value={stats.streak} color="#B8692A" id="profile-streak" />
            <Tile Icon={Star} label="Sterne" value={stats.stars} color="#9C7424" id="profile-stars" />
            <Tile Icon={ShieldCheck} label="Saisons erobert" value={`${stats.conquered}/${eras.length}`} color="#4F7A3A" id="profile-conquered" />
            <Tile Icon={Trophy} label="Duell-Trophäen" value={d.trophies} color="#D2802E" id="profile-trophies" />
            <Tile Icon={Layers} label="Geschichtskarten" value={`${player.cards.length}/${CARDS.length}`} color="#2F5D8A" id="profile-cards" />
          </div>

          <section>
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display font-extrabold text-2xl">Kartensammlung</h2>
              <button
                type="button"
                data-testid="profile-cards-toggle"
                onClick={() => setShowAllCards((v) => !v)}
                className="min-h-11 px-2 font-display font-extrabold text-[13px] text-[#8A2F2F] hover:underline shrink-0"
              >
                {showAllCards ? "Weniger anzeigen" : "Alle anzeigen"}
              </button>
            </div>

            {showAllCards ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4" data-testid="card-collection">
                {CARDS.map((c) => (
                  <HistoryCard key={c.id} card={c} owned={player.cards.includes(c.id)} />
                ))}
              </div>
            ) : (
              <div
                className="flex gap-3 overflow-x-auto pb-1 lg:overflow-visible lg:grid lg:grid-cols-6 lg:gap-4"
                data-testid="card-collection-preview"
              >
                {CARDS.slice(0, 6).map((c) => (
                  <div key={c.id} className="w-[86px] shrink-0 lg:w-auto">
                    <HistoryCard card={c} owned={player.cards.includes(c.id)} />
                  </div>
                ))}
              </div>
            )}
            <p className="text-xs font-bold text-[#7D6A52] mt-3">Karten findest du in Schatztruhen.</p>
          </section>
        </div>

        {/* Phone: duels before badges. Desktop: badges then duels. */}
        <section className="order-3 lg:col-start-2 lg:row-start-3">
          <h2 className="font-display font-extrabold text-2xl mb-4">Duell-Bilanz</h2>
          <div className="card-game p-5" data-testid="profile-duel-record">
            <p className="font-extrabold">
              <span className="text-[#4F7A3A]">
                {d.won} {d.won === 1 ? "Sieg" : "Siege"}
              </span>{" "}
              · <span className="text-[#B8692A]">{d.draw} Remis</span> ·{" "}
              <span className="text-[#9E2F2A]">
                {d.lost} {d.lost === 1 ? "Niederlage" : "Niederlagen"}
              </span>
            </p>
            <div className="mt-3 space-y-2">
              {d.history.length ? (
                d.history.slice(0, 5).map((h, i) => (
                  <p key={i} className="text-sm font-semibold flex justify-between gap-3" data-testid={`duel-history-${i}`}>
                    <span>vs. {h.opponent}</span>
                    <span style={{ color: RESULT[h.result][1] }} className="font-extrabold">
                      {RESULT[h.result][0]} {h.me}:{h.them}
                    </span>
                  </p>
                ))
              ) : (
                <p className="text-sm font-semibold text-[#7D6A52]">Noch keine Duelle gespielt.</p>
              )}
            </div>
          </div>
        </section>

        <section id="abzeichen" className="order-4 lg:col-start-2 lg:row-start-2">
          <h2 className="font-display font-extrabold text-2xl mb-4">Abzeichen</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {BADGES.map((b) => {
              const has = stats.badges.includes(b.id);
              return (
                <div
                  key={b.id}
                  data-testid={`badge-${b.id}`}
                  data-unlocked={has}
                  className={`card-game min-w-0 p-3 sm:p-4 text-center overflow-hidden ${has ? "" : "opacity-50"}`}
                >
                  <span
                    className={`w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-full flex items-center justify-center ${
                      has ? "bg-[#D4A648] shadow-[0_4px_0_#9C7424]" : "bg-[#D9C7A0]"
                    }`}
                  >
                    {has ? <Award className="w-6 h-6 sm:w-7 sm:h-7 text-white" /> : <Lock className="w-5 h-5 sm:w-6 sm:h-6 text-[#A8926A]" />}
                  </span>
                  <p className="font-extrabold text-xs sm:text-sm mt-3 leading-snug break-words hyphens-auto [overflow-wrap:anywhere]">
                    {b.title}
                  </p>
                  <p className="text-[10px] sm:text-[11px] font-semibold text-[#7D6A52] mt-1 leading-snug break-words [overflow-wrap:anywhere]">
                    {b.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Phone only — after badges; pb-48 clears floating music/feedback */}
        <section className="order-5 space-y-3 lg:hidden" data-testid="profile-account-actions-mobile">
          {accountButtons("-mobile")}
        </section>
      </div>
    </div>
  );
}
