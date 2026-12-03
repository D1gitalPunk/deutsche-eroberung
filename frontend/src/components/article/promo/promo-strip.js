import { Link } from "react-router-dom";
import { formatMoney } from "@/data/shop-catalog";

export function PromoStrip({ product, basePath, slot = "top-strip" }) {
  if (!product) return null;
  return (
    <aside
      data-promo-slot={slot}
      data-testid={`promo-${slot}`}
      className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#C9A45C]/70 bg-[#FBF6E8] px-4 py-3"
    >
      <p className="text-sm font-semibold text-[#4A3A2A]">
        <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#8F7C62] mr-2">Aus unserem Shop</span>
        {product.name} · ab {formatMoney(product.fromPrice, product.currency)}
      </p>
      <Link
        to={`${basePath}/${product.slug}`}
        className="text-sm font-extrabold text-[#8A2F2F] hover:underline underline-offset-2"
      >
        Ansehen →
      </Link>
    </aside>
  );
}
