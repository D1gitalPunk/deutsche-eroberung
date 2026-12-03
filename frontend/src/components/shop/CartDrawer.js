import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";
import { formatMoney } from "@/data/shop-catalog";

export function CartDrawer({ checkoutPath = "/shop/checkout" }) {
  const { items, open, setOpen, updateQty, removeItem, subtotal, currency, count } = useCart();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="flex w-full flex-col border-l-[3px] border-[#8A6A3C] bg-[#F6ECD2] p-0 sm:max-w-md">
        <SheetHeader className="border-b border-[#D4C4A0] px-5 py-4 pr-12 text-left">
          <SheetTitle className="font-display text-xl font-extrabold text-[#2A1E14]">Warenkorb</SheetTitle>
          <p className="text-xs font-bold text-[#8F7C62]">{count} Artikel · On-demand via Printful</p>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-[#6B5A45]">
              <ShoppingBag className="h-10 w-10 opacity-40" />
              <p className="font-bold">Dein Warenkorb ist leer.</p>
              <button type="button" onClick={() => setOpen(false)} className="text-sm font-extrabold text-[#8A2F2F] underline">
                Weiter stöbern
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.key} className="flex gap-3 rounded-xl border border-[#D4C4A0] bg-[#FBF6E8] p-3">
                  <img src={item.image} alt="" className="h-20 w-16 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display font-extrabold text-[#2A1E14]">{item.name}</p>
                    <p className="text-xs font-semibold text-[#8F7C62]">{item.variantName || [item.size, item.color].filter(Boolean).join(" · ")}</p>
                    <p className="mt-1 text-sm font-extrabold text-[#8A2F2F]">{formatMoney(item.price, item.currency)}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button type="button" className="rounded border border-[#B89B6A] p-1" onClick={() => updateQty(item.key, item.quantity - 1)} aria-label="Weniger">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-extrabold">{item.quantity}</span>
                      <button type="button" className="rounded border border-[#B89B6A] p-1" onClick={() => updateQty(item.key, item.quantity + 1)} aria-label="Mehr">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button type="button" className="ml-auto text-[#8A2F2F]" onClick={() => removeItem(item.key)} aria-label="Entfernen">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#D4C4A0] bg-[#FBF6E8] px-5 py-4">
            <div className="mb-3 flex items-center justify-between font-extrabold">
              <span>Zwischensumme</span>
              <span className="text-[#8A2F2F]">{formatMoney(subtotal, currency)}</span>
            </div>
            <p className="mb-3 text-[11px] font-semibold text-[#8F7C62]">Versand wird an der Kasse berechnet. Print-on-demand, hergestellt nach Bestellung.</p>
            <Link
              to={checkoutPath}
              onClick={() => setOpen(false)}
              className="btn3d flex w-full items-center justify-center bg-[#8A2F2F] [--edge:#5E1E1E] py-3 text-sm text-white"
              data-testid="cart-checkout"
            >
              Zur Kasse
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

export function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="relative inline-flex h-10 items-center gap-2 rounded-md border-2 border-[#8A6A3C] bg-[#3A2A1C]/40 px-3 text-sm font-extrabold text-[#F0DCA0] hover:bg-[#4A3524]"
      data-testid="cart-open"
      aria-label="Warenkorb öffnen"
    >
      <ShoppingBag className="h-4 w-4" />
      <span className="hidden sm:inline">Warenkorb</span>
      {count > 0 && (
        <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#8A2F2F] px-1 text-[10px] text-white">
          {count}
        </span>
      )}
    </button>
  );
}
