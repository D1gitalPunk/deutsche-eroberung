import { createContext, useContext, useEffect, useMemo, useState } from "react";

const KEY = "de-cart-v1";
const Ctx = createContext(null);

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => load());
  const [open, setOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const addItem = ({ product, variant, quantity = 1 }) => {
    setItems((prev) => {
      const key = `${product.id}:${variant.id}`;
      const existing = prev.find((x) => x.key === key);
      if (existing) {
        return prev.map((x) => (x.key === key ? { ...x, quantity: Math.min(20, x.quantity + quantity) } : x));
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: variant.image || product.image,
          variantId: variant.id,
          variantName: variant.name,
          size: variant.size,
          color: variant.color,
          price: Number(variant.price),
          currency: variant.currency || product.currency || "EUR",
          syncVariantId: variant.id,
          source: product.source,
          quantity,
        },
      ];
    });
    setOpen(true);
  };

  const updateQty = (key, quantity) => {
    setItems((prev) => {
      if (quantity <= 0) return prev.filter((x) => x.key !== key);
      return prev.map((x) => (x.key === key ? { ...x, quantity: Math.min(20, quantity) } : x));
    });
  };

  const removeItem = (key) => setItems((prev) => prev.filter((x) => x.key !== key));
  const clear = () => setItems([]);

  const count = useMemo(() => items.reduce((n, x) => n + x.quantity, 0), [items]);
  const subtotal = useMemo(() => items.reduce((n, x) => n + x.price * x.quantity, 0), [items]);
  const currency = items[0]?.currency || "EUR";

  return (
    <Ctx.Provider value={{ items, addItem, updateQty, removeItem, clear, count, subtotal, currency, open, setOpen }}>
      {children}
    </Ctx.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
