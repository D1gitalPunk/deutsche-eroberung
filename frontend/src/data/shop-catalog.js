// Curated on-demand merch for Deutsche Eroberung.
// When Printful is configured, the API merges/overrides these with live sync products.
// Prices are EUR retail suggestions for the storefront; Printful fulfills on demand.

export const SHOP_CATEGORIES = ["Alle", "Apparel", "Poster", "Accessoires", "Trinkware"];

export const SHOP_CATALOG = [
  {
    id: "local-shirt-chronistin",
    slug: "chronistin-tee",
    source: "local",
    name: "Chronistin Tee",
    description: "Weiches Bio-Baumwollshirt mit der Chronistin – deiner Begleiterin durch den Feldzug. Printful on-demand.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80"],
    category: "Apparel",
    fromPrice: 24.9,
    currency: "EUR",
    badge: "Bestseller",
    variants: [
      { id: "ct-s-cr", name: "S · Karmesin", size: "S", color: "Karmesin", price: 24.9, currency: "EUR", inStock: true },
      { id: "ct-m-cr", name: "M · Karmesin", size: "M", color: "Karmesin", price: 24.9, currency: "EUR", inStock: true },
      { id: "ct-l-cr", name: "L · Karmesin", size: "L", color: "Karmesin", price: 24.9, currency: "EUR", inStock: true },
      { id: "ct-xl-cr", name: "XL · Karmesin", size: "XL", color: "Karmesin", price: 24.9, currency: "EUR", inStock: true },
      { id: "ct-m-nb", name: "M · Nachtblau", size: "M", color: "Nachtblau", price: 24.9, currency: "EUR", inStock: true },
      { id: "ct-l-nb", name: "L · Nachtblau", size: "L", color: "Nachtblau", price: 24.9, currency: "EUR", inStock: true },
    ],
  },
  {
    id: "local-hoodie-reich",
    slug: "reichskarte-hoodie",
    source: "local",
    name: "Reichskarte Hoodie",
    description: "Warmer Hoodie mit stilisierter Reichskarte auf dem Rücken. Für lange Quiz-Abende und echte Feldzüge.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80"],
    category: "Apparel",
    fromPrice: 49.9,
    currency: "EUR",
    badge: "Neu",
    variants: [
      { id: "rh-m", name: "M · Umbra", size: "M", color: "Umbra", price: 49.9, currency: "EUR", inStock: true },
      { id: "rh-l", name: "L · Umbra", size: "L", color: "Umbra", price: 49.9, currency: "EUR", inStock: true },
      { id: "rh-xl", name: "XL · Umbra", size: "XL", color: "Umbra", price: 49.9, currency: "EUR", inStock: true },
    ],
  },
  {
    id: "local-poster-banner",
    slug: "banner-poster",
    source: "local",
    name: "Banner-Poster A2",
    description: "Hochwertiger Kunstdruck mit Wappenbanner und dem Schriftzug Deutsche Eroberung. Matte Premium-Qualität.",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80"],
    category: "Poster",
    fromPrice: 19.9,
    currency: "EUR",
    variants: [
      { id: "bp-a2", name: "A2 · Matt", size: "A2", color: "Matt", price: 19.9, currency: "EUR", inStock: true },
      { id: "bp-a1", name: "A1 · Matt", size: "A1", color: "Matt", price: 29.9, currency: "EUR", inStock: true },
    ],
  },
  {
    id: "local-mug-kaiser",
    slug: "kaiser-tasse",
    source: "local",
    name: "Kaiser-Tasse",
    description: "Keramiktasse mit Kaiser-Emblem. Für den morgendlichen XP-Schub vor dem Tagesquiz.",
    image: "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=800&q=80"],
    category: "Trinkware",
    fromPrice: 16.9,
    currency: "EUR",
    variants: [
      { id: "kt-std", name: "Standard · Weiß", size: "330ml", color: "Weiß", price: 16.9, currency: "EUR", inStock: true },
    ],
  },
  {
    id: "local-cap-feldzug",
    slug: "feldzug-cap",
    source: "local",
    name: "Feldzug Cap",
    description: "Bestickte Cap mit Krone und „Feldzug“-Schriftzug. Einheitsgröße mit Metallverschluss.",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80"],
    category: "Accessoires",
    fromPrice: 22.9,
    currency: "EUR",
    variants: [
      { id: "fc-one", name: "One Size · Schwarz", size: "One Size", color: "Schwarz", price: 22.9, currency: "EUR", inStock: true },
    ],
  },
  {
    id: "local-tote-lexikon",
    slug: "lexikon-tote",
    source: "local",
    name: "Lexikon Tote Bag",
    description: "Robuste Baumwolltasche mit Lexikon-Motiv. Platz für Quellen, Snacks und den nächsten Level-Versuch.",
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=800&q=80"],
    category: "Accessoires",
    fromPrice: 18.9,
    currency: "EUR",
    variants: [
      { id: "lt-nat", name: "Natural", size: "One Size", color: "Natural", price: 18.9, currency: "EUR", inStock: true },
    ],
  },
];

export const shopProductBySlug = (slug) => SHOP_CATALOG.find((p) => p.slug === slug) || null;
export const formatMoney = (amount, currency = "EUR") =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency }).format(Number(amount) || 0);
