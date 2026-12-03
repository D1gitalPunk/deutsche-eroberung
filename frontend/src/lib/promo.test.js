jest.mock("@/lib/features", () => ({ SHOP_ENABLED: true }));

import { resolvePromoProducts } from "@/lib/promo";
import { SHOP_CATALOG } from "@/data/shop-catalog";
import { ARTICLE_NEANDERTALER } from "@/data/articles/neandertaler";

describe("resolvePromoProducts", () => {
  it("resolves requested slugs first", () => {
    const products = resolvePromoProducts({ products: ["lexikon-tote", "feldzug-cap"] }, { count: 2 });
    expect(products.map((p) => p.slug)).toEqual(["lexikon-tote", "feldzug-cap"]);
  });

  it("falls back to bestseller then catalog", () => {
    const products = resolvePromoProducts({ products: [] }, { count: 3 });
    expect(products).toHaveLength(3);
    expect(products[0].badge === "Bestseller" || products[0].slug === SHOP_CATALOG[0].slug).toBe(true);
  });

  it("Neandertaler promo slugs exist in catalog", () => {
    const slugs = ARTICLE_NEANDERTALER.promo.products;
    slugs.forEach((slug) => {
      expect(SHOP_CATALOG.some((p) => p.slug === slug)).toBe(true);
    });
    const resolved = resolvePromoProducts(ARTICLE_NEANDERTALER.promo, { count: 4 });
    expect(resolved).toHaveLength(4);
  });
});
