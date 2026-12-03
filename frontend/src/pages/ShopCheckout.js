import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Loader2, PackageCheck } from "lucide-react";
import { toast } from "sonner";
import { formatMoney } from "@/data/shop-catalog";
import { useCart } from "@/lib/cart";
import { fetchShopStatus, submitCheckout } from "@/lib/shop-api";

const EMPTY = {
  name: "",
  email: "",
  address1: "",
  address2: "",
  city: "",
  zip: "",
  countryCode: "DE",
  phone: "",
};

export default function ShopCheckout({ embedded = false, basePath }) {
  const path = basePath || (embedded ? "/spiel/shop" : "/shop");
  const { items, subtotal, currency, clear } = useCart();
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!items.length) return toast.error("Warenkorb ist leer");
    setBusy(true);
    try {
      const status = await fetchShopStatus();
      const printfulItems = items.filter((x) => x.source === "printful" && /^\d+$/.test(String(x.syncVariantId)));

      if (status.printfulConfigured && printfulItems.length) {
        const result = await submitCheckout({
          confirm: false,
          recipient: form,
          items: printfulItems.map((x) => ({
            syncVariantId: String(x.syncVariantId),
            quantity: x.quantity,
            name: x.name,
            price: String(x.price),
          })),
        });
        setDone({ mode: "printful", order: result.order });
        clear();
        toast.success("Bestellentwurf bei Printful angelegt");
      } else {
        // Demo / local catalog: capture intent without calling Printful
        const demoId = `DE-${Date.now().toString(36).toUpperCase()}`;
        setDone({ mode: "demo", order: { id: demoId, recipient: form, items } });
        clear();
        toast.success("Vorbestellung gespeichert (Demo – Printful-Token optional)");
      }
    } catch (err) {
      toast.error(err.message || "Checkout fehlgeschlagen");
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className={`mx-auto max-w-lg px-4 py-16 text-center ${embedded ? "" : "min-h-screen bg-[#F0E5C9] text-[#2A1E14]"}`}>
        <PackageCheck className="mx-auto h-12 w-12 text-[#4F7A3A]" />
        <h1 className="mt-4 font-display text-3xl font-extrabold">Danke für deine Bestellung</h1>
        <p className="mt-3 font-semibold text-[#6B5A45]">
          {done.mode === "printful"
            ? "Ein Printful-Entwurf wurde erstellt. Zahlung & Bestätigung folgen im nächsten Schritt."
            : "Demo-Vorbestellung erfasst. Mit PRINTFUL_API_TOKEN werden echte Sync-Produkte direkt an Printful übergeben."}
        </p>
        <p className="mt-2 text-sm font-bold text-[#8F7C62]">Referenz: {done.order?.id || done.order?.external_id || "—"}</p>
        <Link to={path} className="btn3d mt-8 inline-flex bg-[#8A2F2F] [--edge:#5E1E1E] px-6 py-3 text-white">Zurück zum Shop</Link>
      </div>
    );
  }

  const field = "w-full rounded-lg border-2 border-[#B89B6A] bg-[#FBF6E8] px-3 py-2.5 text-sm font-semibold text-[#2A1E14] outline-none focus:border-[#8A2F2F]";

  return (
    <div className={embedded ? "" : "min-h-screen bg-[#F0E5C9] text-[#2A1E14]"}>
      {!embedded && (
        <header className="border-b-[3px] border-[#8A6A3C] bg-[#1A110A]/92">
          <div className="mx-auto flex h-14 max-w-6xl items-center px-4 sm:px-6">
            <Link to={path} className="inline-flex items-center gap-2 text-sm font-bold text-[#D9C7A0]">
              <ArrowLeft className="h-4 w-4" /> Shop
            </Link>
          </div>
        </header>
      )}

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.2fr_.8fr] lg:py-12">
        <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-[#D4C4A0] bg-[#FBF6E8] p-5 sm:p-6">
          <h1 className="font-display text-2xl font-extrabold">Kasse</h1>
          <p className="text-sm font-semibold text-[#6B5A45]">Lieferadresse für Print-on-demand Versand.</p>

          {[
            ["name", "Name", "text", true],
            ["email", "E-Mail", "email", true],
            ["address1", "Straße und Hausnummer", "text", true],
            ["address2", "Adresszusatz", "text", false],
            ["zip", "PLZ", "text", true],
            ["city", "Ort", "text", true],
            ["phone", "Telefon", "tel", false],
          ].map(([key, label, type, required]) => (
            <label key={key} className="block">
              <span className="mb-1 block text-xs font-extrabold uppercase tracking-widest text-[#8F7C62]">{label}</span>
              <input className={field} type={type} required={required} value={form[key]} onChange={set(key)} />
            </label>
          ))}

          <label className="block">
            <span className="mb-1 block text-xs font-extrabold uppercase tracking-widest text-[#8F7C62]">Land</span>
            <select className={field} value={form.countryCode} onChange={set("countryCode")}>
              <option value="DE">Deutschland</option>
              <option value="AT">Österreich</option>
              <option value="CH">Schweiz</option>
            </select>
          </label>

          <button
            type="submit"
            disabled={busy || !items.length}
            className="btn3d mt-2 flex w-full items-center justify-center gap-2 bg-[#8A2F2F] [--edge:#5E1E1E] py-3.5 text-white disabled:opacity-50"
            data-testid="checkout-submit"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Bestellung absenden
          </button>
        </form>

        <aside className="h-fit rounded-2xl border border-[#D4C4A0] bg-[#F6ECD2] p-5">
          <h2 className="font-display text-lg font-extrabold">Bestellübersicht</h2>
          {items.length === 0 ? (
            <p className="mt-4 text-sm font-semibold text-[#6B5A45]">
              Warenkorb leer. <Link to={path} className="text-[#8A2F2F] underline">Zum Shop</Link>
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {items.map((item) => (
                <li key={item.key} className="flex gap-3 text-sm">
                  <img src={item.image} alt="" className="h-14 w-12 rounded object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-extrabold">{item.name}</p>
                    <p className="text-xs text-[#8F7C62]">{item.quantity}× · {item.variantName}</p>
                  </div>
                  <span className="font-extrabold">{formatMoney(item.price * item.quantity, item.currency)}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-5 flex justify-between border-t border-[#D4C4A0] pt-4 font-extrabold">
            <span>Summe</span>
            <span className="text-[#8A2F2F]">{formatMoney(subtotal, currency)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
