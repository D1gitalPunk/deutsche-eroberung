import { Link } from "react-router-dom";
import { formatMoney } from "@/data/shop-catalog";

export function ProductCard({ product, basePath = "/shop" }) {
  const href = `${basePath}/${product.slug}`;
  return (
    <Link
      to={href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#D4C4A0] bg-[#FBF6E8] shadow-[0_8px_24px_-16px_rgba(42,30,20,.45)] transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8A2F2F]"
      data-testid={`shop-product-${product.slug}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#E8DCC0]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          loading="lazy"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-md bg-[#8A2F2F] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#F6ECD2]">
            {product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#8F7C62]">{product.category}</p>
        <h3 className="font-display text-lg font-extrabold leading-tight text-[#2A1E14]">{product.name}</h3>
        <p className="mt-auto pt-2 text-sm font-extrabold text-[#8A2F2F]">
          ab {formatMoney(product.fromPrice, product.currency)}
        </p>
      </div>
    </Link>
  );
}
