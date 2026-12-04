import { q } from "@/data/helpers";

/** SEO long-form article: Krisenjahre Weimar (Saison 08 / Folge 3) */
export const ARTICLE_KRISENJAHRE_WEIMAR = {
  id: "krisenjahre-weimar",
  episode: "e08-3",
  parent: null,
  title: "Krisenjahre",
  headline: "Putschversuche und Hyperinflation – Weimar unter Extremdruck 1919–1923",
  summary:
    "Die frühen Weimarer Jahre waren von Gewalt und Instabilität geprägt: Kapp-Putsch 1920, Hitlerputsch 1923 und die Hyperinflation 1923 erschütterten die junge Demokratie.",
  seo: {
    title: "Krisenjahre der Weimarer Republik | Deutsche Eroberung",
    description:
      "Kapp-Putsch 1920, Hitlerputsch 1923 und Hyperinflation – Kernfakten zu den Krisenjahren der Weimarer Republik.",
    image: "/articles/krisenjahre-weimar/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was kennzeichnete die Krisenjahre Weimars?",
    text:
      "Zwischen Revolution und relativer Stabilisierung erlebte die Republik Putschversuche von rechts (Kapp 1920, Hitlerputsch 1923) und eine Hyperinflation 1923. Die Demokratie überstand diese Phase, blieb aber politisch und sozial schwer belastet.",
  },
  takeaways: [
    "Kapp-Putsch: März 1920.",
    "Hitlerputsch: 8./9. November 1923 in München.",
    "Hyperinflation: Höhepunkt 1923.",
    "Republik überlebte – Vertrauen und Ersparnisse litten schwer.",
    "Rechte und linke Gewalt prägten die frühen Jahre.",
  ],
  glossary: [
    { term: "Kapp-Putsch", text: "Rechtsputsch im März 1920 unter Wolfgang Kapp und General von Lüttwitz." },
    { term: "Hitlerputsch", text: "Gescheiterter Putsch der NSDAP in München am 8./9. November 1923." },
    { term: "Hyperinflation", text: "Extremste Geldentwertung; in Deutschland besonders 1923." },
    { term: "Generalstreik", text: "Breiter Arbeitsniederlegung; 1920 gegen den Kapp-Putsch wirksam." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Die jungen Jahre der Republik sind **Krisenjahre**: Putsche, politische Morde und der Kollaps der Währung stellen die Demokratie auf die Probe.",
    },
    {
      type: "p",
      text: "Folge 3 der [Saison Weimarer Republik](/spiel/epoche/epoche-08).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Krisenjahre" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Zeitraum", "vor allem 1919–1923"],
        ["Kapp-Putsch", "März 1920"],
        ["Hitlerputsch", "8./9. November 1923 (München)"],
        ["Währung", "Hyperinflation 1923"],
        ["Ausgang Putsche", "gescheitert"],
        ["Folge", "schwere Belastung, aber Fortbestand der Republik"],
      ],
    },
    {
      type: "p",
      text: "Zugleich gab es linke Aufstandsversuche und eine Kultur der politischen Gewalt. Die Republik musste sich gegen Feinde von mehreren Seiten behaupten.",
    },
    { type: "h2", id: "putsche", text: "Putschversuche" },
    {
      type: "p",
      text: "Im **März 1920** versuchten rechte Kräfte um **Wolfgang Kapp** und General **von Lüttwitz**, die Regierung zu stürzen (**Kapp-Putsch**). Ein **Generalstreik** und mangelnde Beamtenunterstützung ließen den Putsch scheitern.",
    },
    {
      type: "p",
      text: "Am **8./9. November 1923** scheiterte in **München** der **Hitlerputsch**: Adolf Hitler und Verbündete wollten von Bayern aus die Reichsregierung stürzen. Der Putsch wurde niedergeschlagen; Hitler wurde verurteilt, die NSDAP vorübergehend verboten.",
    },
    { type: "h2", id: "inflation", text: "Hyperinflation 1923" },
    {
      type: "p",
      text: "**1923** entwertete sich die Mark extrem (**Hyperinflation**). Ersparnisse wurden entwertet; der Alltag brach in Teilen zusammen. Ursachen lagen in Kriegsfinanzierung, Reparationskonflikten (u. a. Ruhrbesetzung) und Geldschöpfung.",
    },
    {
      type: "p",
      text: "Mit der **Rentenmark** (November 1923) und späterer Stabilisierungspolitik endete die Hyperinflation. Das Trauma blieb politisch wirksam.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Vertiefung: [Hyperinflation 1923](/spiel/epoche/epoche-08/artikel/hyperinflation-1923). Folge 4: **Goldene Zwanziger** und relative Stabilisierung.",
    },
  ],
  faq: [
    { q: "Wann war der Kapp-Putsch?", a: "Im März 1920." },
    { q: "Wann war der Hitlerputsch?", a: "Am 8./9. November 1923 in München." },
    { q: "Wann war die Hyperinflation besonders schlimm?", a: "1923." },
    { q: "Wie endeten die Putsche?", a: "Sie scheiterten; die Republik bestand fort." },
  ],
  sources: [
    "Winkler, H. A.: Weimar 1918–1933, 1993",
    "Kolb, E.: Die Weimarer Republik, 2002",
    "Deutsche Eroberung Lexikon: Saison 08 / Krisenjahre",
  ],
  questions: [
    q("Wann fand der Kapp-Putsch statt?", ["1914", "März 1920", "1933", "1945"], 1, "Rechtsputsch gegen die Republik."),
    q("Wann war der Hitlerputsch?", ["März 1920", "8./9. November 1923", "1918", "1929"], 1, "In München."),
    q("Wo versuchte Hitler 1923 den Putsch?", ["Berlin allein", "München", "Nur Versailles", "Nur Kiel"], 1, "Bayern."),
    q("Was half 1920 gegen den Kapp-Putsch mit?", ["Nur der Wiener Kongress", "Ein Generalstreik", "Nur die Hanse", "Nur 1848"], 1, "Breite Ablehnung."),
    q("Wann war die Hyperinflation besonders extrem?", ["1871", "1923", "1949", "1990"], 1, "Währungskollaps."),
    q("Wie endeten Kapp- und Hitlerputsch?", ["Sofortige Diktatur", "Sie scheiterten", "Sofortige EU", "Nur Kolonialreich"], 1, "Republik überlebte die Putsche."),
    q("Was entwertete die Hyperinflation stark?", ["Nur Burgen", "Ersparnisse und Geldwert", "Nur Kirchenbauten", "Nur die Hanse"], 1, "Soziale Verwerfungen."),
    q("Welche Währung half bei der Stabilisierung 1923?", ["Nur der Euro 1999", "Die Rentenmark", "Nur der Taler 1519", "Nur Bitcoin"], 1, "November 1923."),
  ],
  body: [
    "Kapp-Putsch 1920 und Hitlerputsch 1923 scheiterten, belasteten die Republik aber schwer.",
    "1923 zerstörte die Hyperinflation Vermögen und Vertrauen; die Rentenmark stabilisierte die Währung.",
  ],
};
