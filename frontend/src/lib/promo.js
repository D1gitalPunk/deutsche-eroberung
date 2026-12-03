import { SHOP_CATALOG, shopProductBySlug } from "@/data/shop-catalog";
import { SHOP_ENABLED } from "@/lib/features";

/** Resolve product slugs for article promos with sensible fallbacks. */
export function resolvePromoProducts(promo, { count = 4 } = {}) {
  if (!SHOP_ENABLED) return [];

  const wanted = [...(promo?.products || [])];
  const seen = new Set();
  const out = [];

  function push(product) {
    if (!product || seen.has(product.slug)) return;
    seen.add(product.slug);
    out.push(product);
  }

  wanted.forEach((slug) => push(shopProductBySlug(slug)));

  if (out.length < count) {
    const bestseller = SHOP_CATALOG.find((p) => p.badge === "Bestseller");
    push(bestseller);
  }

  SHOP_CATALOG.forEach((p) => {
    if (out.length >= count) return;
    push(p);
  });

  return out.slice(0, count);
}

export function shopBasePath(isAuthenticated) {
  return isAuthenticated ? "/spiel/shop" : "/shop";
}
