import { Link } from "react-router-dom";
import { Crown, Map as MapIcon } from "lucide-react";
import { SHOP_ENABLED } from "@/lib/features";

export function SiteLogo({ dark = false, to = "/", testId = "site-logo" }) {
  return (
    <Link to={to} className="flex items-center gap-3" data-testid={testId}>
      <span className="w-11 h-11 rounded-md bg-[#8A2F2F] border-2 border-[#E8C46A] flex items-center justify-center shadow-[0_3px_0_rgba(20,12,6,.8)]">
        <Crown className="w-6 h-6 text-[#E8C46A]" strokeWidth={2.5} />
      </span>
      <span className={`font-display font-extrabold leading-tight tracking-wide ${dark ? "text-[#2A1E14]" : "text-[#F0DCA0]"}`}>
        DEUTSCHE<br /><span className="text-xs tracking-[0.3em] opacity-80">EROBERUNG</span>
      </span>
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="wood border-t-[3px] border-[#8A6A3C] text-[#D9C7A0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <SiteLogo />
        <nav className="flex flex-wrap justify-center gap-5 text-sm font-bold">
          <Link to="/registrieren?next=%2Fspiel" className="hover:text-[#F0DCA0]">Registrieren</Link>
          {SHOP_ENABLED ? <Link to="/shop" className="hover:text-[#F0DCA0]">Shop</Link> : null}
          <Link to="/#epochen" className="hover:text-[#F0DCA0]">Epochen</Link>
          <Link to="/#faq" className="hover:text-[#F0DCA0]">FAQ</Link>
          <Link to="/impressum" className="hover:text-[#F0DCA0]">Impressum</Link>
          <Link to="/datenschutz" className="hover:text-[#F0DCA0]">Datenschutz</Link>
        </nav>
        <p className="text-xs font-semibold text-center sm:text-right">Prototyp · Fortschritt wird lokal gespeichert<br />© 2026 Deutsche Eroberung</p>
      </div>
      <p className="text-center text-[11px] pb-5 px-4 flex items-center justify-center gap-1">
        <MapIcon className="w-3 h-3" /> Originales Lernspiel – nicht mit InnoGames verbunden. Artwork: eigenes Spielmaterial.
      </p>
    </footer>
  );
}
