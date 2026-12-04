import { Link } from "react-router-dom";
import { Map as MapIcon } from "lucide-react";
import { SHOP_ENABLED } from "@/lib/features";

const EMBLEM_SRC = "/brand/emblem.webp";

/** The eagle shield: a game take on the Bundesadler. 72px tall source, so up to h-[72px] stays sharp on 2x screens. */
export function BrandEmblem({ className = "h-11" }) {
  return (
    <img
      src={EMBLEM_SRC}
      alt=""
      width={54}
      height={72}
      decoding="async"
      className={`w-auto shrink-0 select-none [filter:drop-shadow(0_3px_0_rgba(20,12,6,.75))] ${className}`}
      draggable={false}
    />
  );
}

const LOGO_SIZES = {
  md: { emblem: "h-11", word: "text-[27px]", sub: "text-[9.5px] tracking-[0.34em]", gap: "gap-2.5" },
  lg: { emblem: "h-[60px]", word: "text-[38px]", sub: "text-[11px] tracking-[0.36em]", gap: "gap-3" },
};

/** Emblem plus wordmark. `sub` replaces "Eroberung" for sub-brands such as the shop. */
export function SiteLogo({ dark = false, to = "/", testId = "site-logo", sub = "Eroberung", size = "md", className = "" }) {
  const s = LOGO_SIZES[size] || LOGO_SIZES.md;
  return (
    <Link to={to} className={`group inline-flex items-center ${s.gap} ${className}`} data-testid={testId} aria-label={`Deutsche ${sub}`}>
      <BrandEmblem className={`${s.emblem} transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-105`} />
      <span className="flex flex-col items-start leading-none">
        <span
          className={`font-gothic ${s.word} font-extrabold leading-[0.85] tracking-[0.01em] ${
            dark
              ? "text-[#2A1E14]"
              : "bg-gradient-to-b from-[#FBE7A6] via-[#E8C46A] to-[#B8862A] bg-clip-text text-transparent [filter:drop-shadow(0_2px_0_#140C06)]"
          }`}
        >
          Deutsche
        </span>
        <span className={`mt-1 flex w-full items-center gap-1.5 font-display ${s.sub} font-extrabold uppercase ${dark ? "text-[#7D6A52]" : "text-[#D9C7A0]"}`}>
          <span aria-hidden="true" className="h-px flex-1 bg-current opacity-60" />
          {sub}
          <span aria-hidden="true" className="h-px flex-1 bg-current opacity-60" />
        </span>
      </span>
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="chrome chrome-trim-t text-[#D8D0C2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <SiteLogo />
        <nav className="flex flex-wrap justify-center gap-5 text-sm font-bold">
          <Link to="/registrieren?next=%2Fspiel" className="hover:text-[#F7DA8A]">Registrieren</Link>
          {SHOP_ENABLED ? <Link to="/shop" className="hover:text-[#F7DA8A]">Shop</Link> : null}
          <Link to="/#epochen" className="hover:text-[#F7DA8A]">Epochen</Link>
          <Link to="/#faq" className="hover:text-[#F7DA8A]">FAQ</Link>
          <Link to="/impressum" className="hover:text-[#F7DA8A]">Impressum</Link>
          <Link to="/datenschutz" className="hover:text-[#F7DA8A]">Datenschutz</Link>
        </nav>
        <p className="text-xs font-semibold text-center sm:text-right">Prototyp · Fortschritt wird lokal gespeichert<br />© 2026 Deutsche Eroberung</p>
      </div>
      <p className="text-center text-[11px] pb-5 px-4 flex items-center justify-center gap-1">
        <MapIcon className="w-3 h-3" /> Originales Lernspiel – nicht mit InnoGames verbunden. Artwork: eigenes Spielmaterial. Icons: <a href="https://game-icons.net" target="_blank" rel="noreferrer" className="underline hover:text-[#F7DA8A]">game-icons.net</a> (CC BY 3.0).
      </p>
    </footer>
  );
}
