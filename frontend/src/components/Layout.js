import { useEffect } from "react";
import { NavLink, Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { GiTreasureMap, GiScrollUnfurled, GiCrossedSwords, GiTrophyCup, GiVisoredHelm, GiScrollQuill, GiFlame, GiSpeaker, GiSpeakerOff, GiPowerLightning, GiCastle, GiSwapBag, GiChest, GiExitDoor } from "react-icons/gi";
import { toast } from "sonner";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { REDAKTION_ENABLED, SHOP_ENABLED } from "@/lib/features";
import { useWarmGameArt } from "@/lib/preload";
import { SceneHost } from "@/components/SceneBackdrop";
import { FeedbackDialog } from "@/components/FeedbackDialog";
import { SiteLogo } from "@/components/site/brand";
import { CartButton, CartDrawer } from "@/components/shop/CartDrawer";

/* Phone tabs stay five; Shop is desktop-sidebar only if enabled later. */
const NAV = [
  { to: "/spiel", label: "Feldzug", Icon: GiTreasureMap, id: "lernen" },
  { to: "/spiel/missionen", label: "Missionen", Icon: GiScrollUnfurled, id: "missionen" },
  { to: "/spiel/duell", label: "Duell", Icon: GiCrossedSwords, id: "duell" },
  { to: "/spiel/rangliste", label: "Rangliste", Icon: GiTrophyCup, id: "rangliste" },
  { to: "/spiel/profil", label: "Profil", Icon: GiVisoredHelm, id: "profil" },
];

const SIDE_NAV = [
  ...NAV.slice(0, 4),
  ...(SHOP_ENABLED ? [{ to: "/spiel/shop", label: "Shop", Icon: GiSwapBag, id: "shop" }] : []),
  NAV[4],
];

const STAT_CHIP = "flex items-center gap-1 rounded-full border border-white/10 bg-[#1A1613]/45 py-0.5 pl-1.5 pr-2.5 font-display text-lg font-extrabold leading-none tabular-nums shadow-[inset_0_1px_2px_rgba(0,0,0,.4)]";

const Stats = () => {
  const { stats, muted, toggleMute, player } = useStore();
  return (
    <div className="flex items-center gap-1.5 sm:gap-3">
      <span data-testid="header-streak" title="Serie" className={`${STAT_CHIP} ${stats.streak ? "text-[#FFB25A]" : "text-[#A79E90]"}`}><GiFlame className="icon-glint h-[22px] w-[22px]" />{stats.streak}</span>
      <span data-testid="header-xp" title="Erfahrung" className={`${STAT_CHIP} text-[#F2D27A]`}><GiPowerLightning className="icon-glint h-[22px] w-[22px]" />{stats.xp}</span>
      {player.chests.length > 0 && <Link to="/spiel/missionen" data-testid="header-chests" title={`${player.chests.length} Truhe${player.chests.length > 1 ? "n" : ""}`} className="flex items-center gap-1 rounded-full border border-[#F2D27A] bg-gradient-to-b from-[#C2453A] to-[#8A2420] py-0.5 pl-1.5 pr-2 text-sm font-bold text-[#FFF4D6] shadow-[0_2px_0_#4A120F]"><GiChest className="icon-glint h-[18px] w-[18px]" />{player.chests.length}<span className="hidden sm:inline">&nbsp;Truhe{player.chests.length > 1 ? "n" : ""}</span></Link>}
      {SHOP_ENABLED ? <CartButton /> : null}
      <button
        type="button"
        data-testid="mute-toggle"
        onClick={toggleMute}
        className="chrome-btn h-8 w-8 min-h-8 min-w-8 text-xs font-bold sm:h-9 sm:w-auto sm:min-h-9 sm:px-2.5"
        aria-label={muted ? "Musik einschalten" : "Musik ausschalten"}
        title={muted ? "Musik an" : "Musik aus"}
      >
        {muted ? <GiSpeakerOff className="h-[18px] w-[18px]" /> : <GiSpeaker className="h-[18px] w-[18px]" />}
        <span className="hidden sm:inline">{muted ? "Stumm" : "Musik"}</span>
      </button>
      <FeedbackDialog />
    </div>
  );
};

const Logo = ({ size }) => <SiteLogo to="/spiel" testId="nav-logo-link" size={size} />;

export default function Layout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, isAdmin, signOut } = useAuth();
  const { player, setName } = useStore();
  useWarmGameArt();

  useEffect(() => {
    if (!user?.displayName) return;
    if (!player.name || player.name === "Gast") setName(user.displayName);
  }, [user?.displayName, player.name, setName]);

  const onSignOut = () => {
    signOut();
    toast.success("Abgemeldet");
    navigate("/");
  };

  return (
    <SceneHost>
    <div className="isolate min-h-screen">
      <aside className="chrome chrome-trim-r hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col px-4 py-6 z-40">
        <div className="px-1"><Logo size="lg" /></div>
        <div className="h-px bg-gradient-to-r from-transparent via-[#D9B45E] to-transparent mt-6" />
        <nav className="mt-5 space-y-1.5 flex-1">
          {SIDE_NAV.map(({ to, label, Icon, id }) => (
            <NavLink key={to} to={to} end={to === "/spiel"} data-testid={`nav-${id}-link`}
              className={({ isActive }) => `group flex items-center gap-3.5 rounded-xl border-2 px-3 py-2.5 font-display text-[19px] font-bold uppercase tracking-[0.06em] transition-colors ${isActive ? "chrome-active" : "border-transparent text-[#D8D0C2] hover:bg-white/[.07] hover:text-[#F3E3B5]"}`}>
              {({ isActive }) => (
                <>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${isActive ? "bg-[#2A1E14]/10" : "bg-[#1A1613]/40 text-[#E8C46A] group-hover:text-[#F7DA8A]"}`}><Icon className="icon-glint h-6 w-6" /></span>
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        {REDAKTION_ENABLED && isAdmin && (
          <NavLink to="/spiel/redaktion" data-testid="nav-admin-link" className="flex items-center gap-3 rounded-md px-4 py-2 text-sm font-semibold text-[#A79E90] hover:text-[#F3E3B5]"><GiScrollQuill className="h-[18px] w-[18px]" />Redaktion</NavLink>
        )}
        <Link to="/" data-testid="nav-home-link" className="flex items-center gap-3 rounded-md px-4 py-2 text-sm font-semibold text-[#A79E90] hover:text-[#F3E3B5]"><GiCastle className="h-[18px] w-[18px]" />Startseite</Link>
        <button
          type="button"
          data-testid="nav-logout-button"
          onClick={onSignOut}
          className="flex items-center gap-3 rounded-md px-4 py-2 text-sm font-semibold text-[#A79E90] hover:text-[#F3E3B5]"
        >
          <GiExitDoor className="h-[18px] w-[18px]" />Abmelden
        </button>
      </aside>
      <header className="chrome chrome-trim-b sticky top-0 z-30 lg:ml-64">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="lg:hidden"><Logo /></div>
          <p className="hidden lg:block text-sm font-medium italic text-[#A79E90]">Prototyp · Fortschritt wird lokal gespeichert</p>
          <Stats />
        </div>
      </header>
      <main key={pathname} className="lg:ml-64 pb-28 lg:pb-16 pop-in overflow-x-clip"><Outlet /></main>
      <nav className="chrome chrome-trim-t lg:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-5 px-1 pb-[env(safe-area-inset-bottom)]" data-testid="phone-tab-bar">
        {NAV.map(({ to, label, Icon, id }) => (
          <NavLink key={to} to={to} end={to === "/spiel"} data-testid={`tab-${id}`}
            className={({ isActive }) => `flex flex-col items-center justify-center gap-1 min-h-11 pb-2 pt-1.5 font-display text-[13px] font-bold uppercase leading-none tracking-[0.04em] ${isActive ? "text-[#F7DA8A]" : "text-[#A79E90]"}`}>
            {({ isActive }) => (
              <>
                <span className={`grid h-8 w-12 place-items-center rounded-lg border-2 transition-transform ${isActive ? "chrome-active -translate-y-0.5" : "border-transparent"}`}><Icon className="icon-glint h-6 w-6" /></span>
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      {SHOP_ENABLED ? <CartDrawer checkoutPath="/spiel/shop/checkout" /> : null}
    </div>
    </SceneHost>
  );
}
