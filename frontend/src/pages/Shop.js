import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Crown, ArrowLeft, Loader2 } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import { CartButton, CartDrawer } from "@/components/shop/CartDrawer";
import { SHOP_CATEGORIES } from "@/data/shop-catalog";
import { fetchShopProducts } from "@/lib/shop-api";

function ShopHeader({ basePath, embedded }) {
  return (
    <header className={`sticky top-0 z-20 border-b-[3px] border-[#8A6A3C] ${embedded ? "wood" : "bg-[#1A110A]/92 backdrop-blur"}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          {!embedded && (
            <Link to="/" className="flex items-center gap-3 text-[#F0DCA0]">
              <span className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-[#E8C46A] bg-[#8A2F2F]">
                <Crown className="h-5 w-5 text-[#E8C46A]" strokeWidth={2.5} />
              </span>
              <span className="hidden font-display text-sm font-extrabold leading-tight tracking-wide sm:block">
                DEUTSCHE<br /><span className="text-xs tracking-[0.25em] text-[#D9C7A0]">SHOP</span>
              </span>
            </Link>
          )}
          {embedded && (
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#E8C46A]">Merch</p>
              <h1 className="font-display text-lg font-extrabold text-[#F0DCA0]">Webshop</h1>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {!embedded && (
            <Link to="/" className="hidden items-center gap-1 text-sm font-bold text-[#D9C7A0] hover:text-[#F0DCA0] sm:inline-flex">
              <ArrowLeft className="h-4 w-4" /> Startseite
            </Link>
          )}
          {!embedded && (
            <Link to="/spiel" className="btn3d bg-[#4F7A3A] [--edge:#34522A] px-4 py-2 text-sm text-white">Spielen</Link>
          )}
          {!embedded && <CartButton />}
        </div>
      </div>
      {!embedded && <CartDrawer checkoutPath={`${basePath}/checkout`} />}
    </header>
  );
}

export default function Shop({ embedded = false, basePath }) {
  const path = basePath || (embedded ? "/spiel/shop" : "/shop");
  const [products, setProducts] = useState([]);
  const [source, setSource] = useState("local");
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("Alle");

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      const data = await fetchShopProducts();
      if (!alive) return;
      setProducts(data.products || []);
      setSource(data.source || "local");
      setLoading(false);
    })();
    return () => { alive = false; };
  }, []);

  const filtered = useMemo(() => {
    if (category === "Alle") return products;
    return products.filter((p) => p.category === category);
  }, [products, category]);

  return (
    <div className={embedded ? "min-h-[70vh]" : "min-h-screen bg-[#F0E5C9] text-[#2A1E14]"}>
      <ShopHeader basePath={path} embedded={embedded} />

      <section className={`relative overflow-hidden ${embedded ? "px-4 pt-6 sm:px-6" : ""}`}>
        {!embedded && (
          <div className="wood border-b-[3px] border-[#8A6A3C]">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-[#E8C46A]">Print-on-demand</p>
              <h1 className="mt-2 max-w-2xl font-display text-4xl font-black leading-tight text-[#F0DCA0] sm:text-5xl">
                Offizielles Merch für den Feldzug
              </h1>
              <p className="mt-3 max-w-xl font-semibold text-[#D9C7A0]">
                Shirts, Hoodies, Poster und mehr – hergestellt nach Bestellung über Printful. Kein Lager, frischer Druck.
              </p>
            </div>
          </div>
        )}

        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {SHOP_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full border-2 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide transition-colors ${
                    category === cat
                      ? "border-[#8A2F2F] bg-[#8A2F2F] text-white"
                      : "border-[#B89B6A] bg-[#FBF6E8] text-[#6B5A45] hover:border-[#8A2F2F]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="text-xs font-bold text-[#8F7C62]">
              {source === "printful" ? "Live · Printful Sync" : "Katalog · lokal (Printful optional)"}
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-2 py-24 text-[#6B5A45]">
              <Loader2 className="h-5 w-5 animate-spin" /> Katalog wird geladen…
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} basePath={path} />
              ))}
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <p className="py-16 text-center font-bold text-[#6B5A45]">Keine Produkte in dieser Kategorie.</p>
          )}
        </div>
      </section>
    </div>
  );
}
