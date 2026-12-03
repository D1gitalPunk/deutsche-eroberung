import { Link } from "react-router-dom";
import { formatMoney } from "@/data/shop-catalog";

export function PromoCard({ product, basePath, slot = "in-text" }) {
  if (!product) return null;
  return (
    <aside
      data-promo-slot={slot}
      data-testid={`promo-${slot}`}
      className="my-8 overflow-hidden rounded-xl border-2 border-[#B89B6A] bg-[#FBF6E8] sm:flex"
    >
      <Link to={`${basePath}/${product.slug}`} className="block sm:w-40 shrink-0 bg-[#E8DCC0]">
        <img src={product.image} alt={product.name} className="h-40 w-full object-cover sm:h-full" loading="lazy" />
      </Link>
      <div className="flex flex-1 flex-col justify-center gap-2 p-4 sm:p-5">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#8F7C62]">Aus unserem Shop</p>
        <Link to={`${basePath}/${product.slug}`} className="font-display text-xl font-extrabold leading-tight text-[#2A1E14] hover:text-[#8A2F2F]">
          {product.name}
        </Link>
        <p className="text-sm font-semibold text-[#6B5A45] line-clamp-2">{product.description}</p>
        <div className="mt-1 flex items-center justify-between gap-3">
          <span className="text-sm font-extrabold text-[#8A2F2F]">ab {formatMoney(product.fromPrice, product.currency)}</span>
          <Link
            to={`${basePath}/${product.slug}`}
            className="btn3d plain bg-[#8A2F2F] [--edge:#5E1E1E] px-4 py-2 text-sm text-white"
          >
            Zum Produkt
          </Link>
        </div>
      </div>
    </aside>
  );
}
