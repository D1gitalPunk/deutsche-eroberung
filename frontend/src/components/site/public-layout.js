import { Link, Outlet, useLocation } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { SiteFooter, SiteLogo } from "@/components/site/brand";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { SHOP_ENABLED } from "@/lib/features";
import { SceneHost } from "@/components/SceneBackdrop";

export function PublicLayout() {
  const { pathname } = useLocation();
  return (
    <div className="isolate min-h-screen bg-[#F0E5C9] text-[#2A1E14] flex flex-col">
      <SceneHost offsetClassName="">
      <PublicChrome pathname={pathname} />
      </SceneHost>
    </div>
  );
}

function PublicChrome({ pathname }) {
  return (
    <>
      <header className="chrome chrome-trim-b sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <SiteLogo to="/" testId="public-nav-logo" />
          <nav className="hidden md:flex items-center gap-5 font-extrabold text-sm text-[#D8D0C2]">
            <Link to="/#epochen" className="hover:text-[#F7DA8A]">Epochen</Link>
            {SHOP_ENABLED ? (
              <Link to="/shop" className="hover:text-[#F7DA8A] inline-flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4" /> Shop
              </Link>
            ) : null}
            <Link to="/anmelden" className="hover:text-[#F7DA8A]">Anmelden</Link>
          </nav>
          <Link
            to="/registrieren?next=%2Fspiel"
            data-testid="public-play-cta"
            className="btn3d bg-[#8A2F2F] [--edge:#5E1E1E] text-white px-4 py-2 text-sm"
          >
            Kostenlos spielen
          </Link>
        </div>
      </header>
      <main key={pathname} className="flex-1 pb-16 pop-in overflow-x-hidden">
        <Outlet />
      </main>
      <SiteFooter />
      {SHOP_ENABLED ? <CartDrawer checkoutPath="/shop/checkout" /> : null}
    </>
  );
}
