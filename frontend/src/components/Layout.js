import { useEffect } from "react";
import { NavLink, Link, Outlet, useLocation } from "react-router-dom";
import { Map, Target, Swords, Trophy, User, Settings, Flame, Volume2, VolumeX, Zap, Crown, Home, ShoppingBag } from "lucide-react";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { SHOP_ENABLED } from "@/lib/features";
import { FeedbackDialog } from "@/components/FeedbackDialog";
import { CartButton, CartDrawer } from "@/components/shop/CartDrawer";

const NAV = [
  { to: "/spiel", label: "Feldzug", Icon: Map, id: "lernen" },
  { to: "/spiel/missionen", label: "Missionen", Icon: Target, id: "missionen" },
  { to: "/spiel/duell", label: "Duell", Icon: Swords, id: "duell" },
  ...(SHOP_ENABLED ? [{ to: "/spiel/shop", label: "Shop", Icon: ShoppingBag, id: "shop" }] : []),
  { to: "/spiel/profil", label: "Profil", Icon: User, id: "profil" },
];

const SIDE_NAV = [
  { to: "/spiel", label: "Feldzug", Icon: Map, id: "lernen" },
  { to: "/spiel/missionen", label: "Missionen", Icon: Target, id: "missionen" },
  { to: "/spiel/duell", label: "Duell", Icon: Swords, id: "duell" },
  { to: "/spiel/rangliste", label: "Rangliste", Icon: Trophy, id: "rangliste" },
  ...(SHOP_ENABLED ? [{ to: "/spiel/shop", label: "Shop", Icon: ShoppingBag, id: "shop" }] : []),
  { to: "/spiel/profil", label: "Profil", Icon: User, id: "profil" },
];

const Stats = () => {
  const { stats, muted, toggleMute, player } = useStore();
  return (
    <div className="flex items-center gap-2 sm:gap-4">
      <span data-testid="header-streak" title="Serie" className={`flex items-center gap-1 font-extrabold ${stats.streak ? "text-[#F0A860]" : "text-[#8F7C62]"}`}><Flame className={`w-5 h-5 ${stats.streak ? "fill-[#E8C46A]" : ""}`} />{stats.streak}</span>
      <span data-testid="header-xp" title="Erfahrung" className="flex items-center gap-1 font-extrabold text-[#E8C46A]"><Zap className="w-5 h-5 fill-[#E8C46A]" />{stats.xp}</span>
      {player.chests.length > 0 && <Link to="/spiel/missionen" data-testid="header-chests" className="text-xs font-extrabold bg-[#8A2F2F] border border-[#E8C46A] text-[#F6ECD2] rounded px-2 py-0.5">{player.chests.length} Truhe{player.chests.length > 1 ? "n" : ""}</Link>}
      {SHOP_ENABLED ? <CartButton /> : null}
      <button data-testid="mute-toggle" onClick={toggleMute} className="flex items-center gap-1.5 h-9 px-2.5 rounded-md border-2 border-[#8A6A3C] text-[#D9C7A0] hover:bg-[#4A3524] text-xs font-extrabold" aria-label={muted ? "Musik einschalten" : "Musik ausschalten"} title={muted ? "Musik an" : "Musik aus"}>
        {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        <span className="hidden sm:inline">{muted ? "Stumm" : "Musik"}</span>
      </button>
    </div>
  );
};

const Logo = () => (
  <Link to="/spiel" data-testid="nav-logo-link" className="flex items-center gap-3">
    <span className="w-10 h-10 rounded-md bg-[#8A2F2F] border-2 border-[#E8C46A] flex items-center justify-center shadow-[0_3px_0_#1A110A]"><Crown className="w-5 h-5 text-[#E8C46A]" strokeWidth={2.5} /></span>
    <span className="font-display font-extrabold text-[15px] leading-tight text-[#F0DCA0] tracking-wide">DEUTSCHE<br /><span className="text-[#D9C7A0] text-xs tracking-[0.3em]">EROBERUNG</span></span>
  </Link>
);

export default function Layout() {
  const { pathname } = useLocation();
  const { user, isAdmin } = useAuth();
  const { player, setName } = useStore();

  useEffect(() => {
    if (!user?.displayName) return;
    if (!player.name || player.name === "Gast") setName(user.displayName);
  }, [user?.displayName, player.name, setName]);

  return (
    <div className="min-h-screen">
      <aside className="wood hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col border-r-[3px] border-[#8A6A3C] px-5 py-6 z-40 shadow-[4px_0_20px_rgba(0,0,0,.35)]">
        <Logo />
        <div className="h-px bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent mt-6" />
        <nav className="mt-6 space-y-2 flex-1">
          {SIDE_NAV.map(({ to, label, Icon, id }) => (
            <NavLink key={to} to={to} end={to === "/spiel"} data-testid={`nav-${id}-link`}
              className={({ isActive }) => `flex items-center gap-4 px-4 py-3 rounded-md font-display font-bold tracking-wider text-sm border-2 transition-colors ${isActive ? "bg-[#4A3524] border-[#C9A45C] text-[#F0DCA0] shadow-[inset_0_0_12px_rgba(0,0,0,.4)]" : "border-transparent text-[#CDB98F] hover:bg-[#3A2A1C] hover:text-[#F0DCA0]"}`}>
              <Icon className="w-5 h-5" />{label}
            </NavLink>
          ))}
        </nav>
        {isAdmin && (
          <NavLink to="/spiel/redaktion" data-testid="nav-admin-link" className="flex items-center gap-3 px-4 py-2 rounded-md text-sm font-bold text-[#A8926A] hover:text-[#F0DCA0]"><Settings className="w-4 h-4" />Redaktion</NavLink>
        )}
        <Link to="/" data-testid="nav-home-link" className="flex items-center gap-3 px-4 py-2 rounded-md text-sm font-bold text-[#A8926A] hover:text-[#F0DCA0]"><Home className="w-4 h-4" />Startseite</Link>
      </aside>
      <header className="wood sticky top-0 z-30 border-b-[3px] border-[#8A6A3C] lg:ml-64 shadow-[0_4px_14px_rgba(0,0,0,.3)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="lg:hidden"><Logo /></div>
          <p className="hidden lg:block text-sm font-bold italic text-[#A8926A]">Prototyp · Fortschritt wird lokal gespeichert</p>
          <Stats />
        </div>
      </header>
      <main key={pathname} className="lg:ml-64 pb-28 lg:pb-16 pop-in overflow-x-hidden"><Outlet /></main>
      <nav className={`wood lg:hidden fixed bottom-0 inset-x-0 z-40 border-t-[3px] border-[#8A6A3C] grid pb-[env(safe-area-inset-bottom)] ${SHOP_ENABLED ? "grid-cols-5" : "grid-cols-4"}`}>
        {NAV.map(({ to, label, Icon, id }) => (
          <NavLink key={to} to={to} end={to === "/spiel"} data-testid={`tab-${id}`}
            className={({ isActive }) => `flex flex-col items-center gap-0.5 py-2.5 text-[10px] font-extrabold uppercase tracking-wide ${isActive ? "text-[#F0DCA0]" : "text-[#9C8763]"}`}>
            <Icon className="w-6 h-6" />{label}
          </NavLink>
        ))}
      </nav>
      {SHOP_ENABLED ? <CartDrawer checkoutPath="/spiel/shop/checkout" /> : null}
      <FeedbackDialog />
    </div>
  );
}
