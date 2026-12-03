import { Link } from "react-router-dom";
import { formatMoney } from "@/data/shop-catalog";

export function PromoRow({ products, basePath, slot = "end-row" }) {
  if (!products?.length) return null;
  return (
    <aside data-promo-slot={slot} data-testid={`promo-${slot}`} className="my-10">
      <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#8F7C62] mb-3">Aus unserem Shop</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {products.slice(0, 3).map((product) => (
          <Link
            key={product.slug}
            to={`${basePath}/${product.slug}`}
            className="group overflow-hidden rounded-xl border border-[#D4C4A0] bg-[#FBF6E8] transition-transform hover:-translate-y-0.5"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#E8DCC0]">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                loading="lazy"
              />
            </div>
            <div className="p-3">
              <p className="font-display font-extrabold leading-tight">{product.name}</p>
              <p className="mt-1 text-sm font-extrabold text-[#8A2F2F]">ab {formatMoney(product.fromPrice, product.currency)}</p>
            </div>
          </Link>
        ))}
      </div>
    </aside>
  );
}
