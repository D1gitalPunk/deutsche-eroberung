import { SHOP_CATALOG, shopProductBySlug } from "@/data/shop-catalog";

const API_BASE = (process.env.REACT_APP_API_URL || "http://localhost:8000").replace(/\/$/, "");

async function api(path, options) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options?.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    let detail = res.statusText;
    try {
      const body = await res.json();
      detail = body.detail || body.error || detail;
    } catch { /* ignore */ }
    throw new Error(typeof detail === "string" ? detail : JSON.stringify(detail));
  }
  return res.json();
}

function withVariantDefaults(product) {
  if (!product) return null;
  const variants = product.variants || [];
  const prices = variants.map((v) => Number(v.price)).filter((n) => !Number.isNaN(n));
  return {
    ...product,
    fromPrice: product.fromPrice ?? (prices.length ? Math.min(...prices) : null),
    currency: product.currency || variants[0]?.currency || "EUR",
    images: product.images?.length ? product.images : (product.image ? [product.image] : []),
  };
}

/** Load catalog: Printful via backend when available, otherwise curated local merch. */
export async function fetchShopProducts() {
  try {
    const data = await api("/api/shop/products");
    if (data?.products?.length) {
      const mapped = await Promise.all(
        data.products.map(async (p) => {
          if (p.needsDetail && p.id) {
            try {
              const detail = await api(`/api/shop/products/${p.id}`);
              return withVariantDefaults(detail.product);
            } catch {
              return withVariantDefaults(p);
            }
          }
          return withVariantDefaults(p);
        }),
      );
      return { source: "printful", products: mapped.filter(Boolean) };
    }
  } catch {
    // Backend / Printful optional — fall through to local catalog.
  }
  return { source: "local", products: SHOP_CATALOG.map(withVariantDefaults) };
}

export async function fetchShopProduct(slugOrId) {
  const local = shopProductBySlug(slugOrId);
  if (local) return { source: "local", product: withVariantDefaults(local) };

  const id = String(slugOrId).replace(/^printful-/, "");
  try {
    const data = await api(`/api/shop/products/${id}`);
    if (data?.product) return { source: "printful", product: withVariantDefaults(data.product) };
  } catch {
    // fall through
  }
  const fromList = (await fetchShopProducts()).products.find(
    (p) => p.slug === slugOrId || p.id === slugOrId || p.id === id,
  );
  if (fromList) return { source: fromList.source, product: fromList };
  return { source: "missing", product: null };
}

export async function submitCheckout({ items, recipient, confirm = false }) {
  return api("/api/shop/checkout", {
    method: "POST",
    body: JSON.stringify({ items, recipient, confirm }),
  });
}

export async function fetchShopStatus() {
  try {
    return await api("/api/shop/status");
  } catch {
    return { printfulConfigured: false };
  }
}
