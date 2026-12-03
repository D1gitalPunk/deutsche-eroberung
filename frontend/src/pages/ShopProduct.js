import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { CartButton, CartDrawer } from "@/components/shop/CartDrawer";
import { formatMoney } from "@/data/shop-catalog";
import { useCart } from "@/lib/cart";
import { fetchShopProduct } from "@/lib/shop-api";

export default function ShopProduct({ embedded = false, basePath }) {
  const path = basePath || (embedded ? "/spiel/shop" : "/shop");
  const { slug } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(null);
  const [image, setImage] = useState(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      const data = await fetchShopProduct(slug);
      if (!alive) return;
      const p = data.product;
      setProduct(p);
      if (p?.variants?.length) {
        setSize(p.variants[0].size || null);
        setColor(p.variants[0].color || null);
        setImage(p.variants[0].image || p.image);
      } else if (p) {
        setImage(p.image);
      }
      setLoading(false);
    })();
    return () => { alive = false; };
  }, [slug]);

  const sizes = useMemo(() => [...new Set((product?.variants || []).map((v) => v.size).filter(Boolean))], [product]);
  const colors = useMemo(() => {
    const pool = (product?.variants || []).filter((v) => !size || v.size === size);
    return [...new Set(pool.map((v) => v.color).filter(Boolean))];
  }, [product, size]);

  const selected = useMemo(() => {
    if (!product?.variants?.length) return null;
    return (
      product.variants.find((v) => (!size || v.size === size) && (!color || v.color === color)) ||
      product.variants.find((v) => !size || v.size === size) ||
      product.variants[0]
    );
  }, [product, size, color]);

  const onAdd = () => {
    if (!product || !selected) return;
    addItem({ product, variant: selected, quantity: 1 });
    toast.success("Zum Warenkorb hinzugefügt");
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center gap-2 text-[#6B5A45]">
        <Loader2 className="h-5 w-5 animate-spin" /> Produkt wird geladen…
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p className="font-display text-2xl font-extrabold">Produkt nicht gefunden</p>
        <Link to={path} className="mt-4 inline-block font-extrabold text-[#8A2F2F]">Zurück zum Shop</Link>
      </div>
    );
  }

  return (
    <div className={embedded ? "" : "min-h-screen bg-[#F0E5C9] text-[#2A1E14]"}>
      {!embedded && (
        <header className="sticky top-0 z-20 border-b-[3px] border-[#8A6A3C] bg-[#1A110A]/92 backdrop-blur">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
            <Link to={path} className="inline-flex items-center gap-2 text-sm font-bold text-[#D9C7A0] hover:text-[#F0DCA0]">
              <ArrowLeft className="h-4 w-4" /> Shop
            </Link>
            <CartButton />
          </div>
          <CartDrawer checkoutPath={`${path}/checkout`} />
        </header>
      )}
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-12">
        <div className="overflow-hidden rounded-2xl border border-[#D4C4A0] bg-[#E8DCC0]">
          <img src={image || product.image} alt={product.name} className="aspect-square w-full object-cover" />
        </div>

        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#8F7C62]">{product.category}</p>
          <h1 className="mt-2 font-display text-3xl font-black leading-tight sm:text-4xl">{product.name}</h1>
          <p className="mt-3 text-2xl font-extrabold text-[#8A2F2F]">
            {formatMoney(selected?.price ?? product.fromPrice, selected?.currency || product.currency)}
          </p>
          <p className="mt-4 font-semibold leading-relaxed text-[#6B5A45]">{product.description}</p>

          {sizes.length > 0 && (
            <div className="mt-8">
              <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-[#8F7C62]">Größe</p>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`min-w-12 rounded-md border-2 px-3 py-2 text-sm font-extrabold ${
                      size === s ? "border-[#8A2F2F] bg-[#8A2F2F] text-white" : "border-[#B89B6A] bg-[#FBF6E8]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {colors.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-[#8F7C62]">Farbe</p>
              <div className="flex flex-wrap gap-2">
                {colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setColor(c);
                      const v = product.variants.find((x) => x.color === c && (!size || x.size === size));
                      if (v?.image) setImage(v.image);
                    }}
                    className={`rounded-md border-2 px-3 py-2 text-sm font-extrabold ${
                      color === c ? "border-[#8A2F2F] bg-[#8A2F2F] text-white" : "border-[#B89B6A] bg-[#FBF6E8]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onAdd}
            disabled={!selected}
            className="btn3d mt-8 inline-flex w-full items-center justify-center gap-2 bg-[#8A2F2F] [--edge:#5E1E1E] py-4 text-base text-white disabled:opacity-50 sm:w-auto sm:px-10"
            data-testid="add-to-cart"
          >
            <Check className="h-5 w-5" /> In den Warenkorb
          </button>
          <p className="mt-3 text-xs font-semibold text-[#8F7C62]">On-demand gefertigt · Versand nach Bestellung · Printful-Fulfillment</p>
        </div>
      </div>
    </div>
  );
}
