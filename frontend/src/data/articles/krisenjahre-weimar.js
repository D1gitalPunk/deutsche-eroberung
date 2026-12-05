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
    image: "/articles/krisenjahre-weimar/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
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
      type: "figure",
      src: "/articles/krisenjahre-weimar/hero.jpg",
      alt: "Krisenjahre der Weimarer Republik: Putsche und Hyperinflation",
      width: 1200,
      height: 675,
      caption: "1919–1923 – Demokratie unter Extremdruck.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die jungen Jahre der Republik sind **Krisenjahre**: Putsche, politische Morde und der Kollaps der Währung stellen die Demokratie auf die Probe.",
    },
    {
      type: "p",
      text: "Folge 3 der [Saison Weimarer Republik](/spiel/epoche/epoche-08). Vertiefung: [Hyperinflation 1923](/spiel/epoche/epoche-08/artikel/hyperinflation-1923).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Winkler, H. A.: Weimar 1918–1933 (1993)** und **Kolb, E.: Die Weimarer Republik (2002)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Kapp März 1920** – **Generalstreik** – **Hitlerputsch 8./9.11.1923 München** – **Hyperinflation 1923** – **Rentenmark**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **März 1920** ≠ **November 1923**. Putsche **scheiterten** ≠ sofortige Diktatur. **9.11.1923** ≠ **9.11.1918**.",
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
      type: "figure",
      src: "/articles/krisenjahre-weimar/steckbrief.jpg",
      alt: "Steckbrief Krisenjahre: Kapp-Putsch, Hitlerputsch, Hyperinflation",
      width: 1200,
      height: 675,
      caption: "Drei Schocks – Republik überlebt, Vertrauen leidet.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Zugleich gab es linke Aufstandsversuche und eine Kultur der politischen Gewalt. Die Republik musste sich gegen Feinde von mehreren Seiten behaupten.",
    },
    {
      type: "p",
      text: "Quiz: Wann Kapp-Putsch? → **März 1920**. Quiz: Wann Hitlerputsch? → **8./9. November 1923**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Drei Daten: **März 1920** · **8./9.11.1923** · **Hyperinflation 1923 / Rentenmark**.",
    },
    {
      type: "p",
      text: "Politische Morde (u. a. Erzberger, Rathenau) und Freikorpsgewalt gehören in denselben Kontext: Die Republik war umkämpft, nicht „ruhig geboren“.",
    },
    { type: "h2", id: "putsche", text: "Putschversuche" },
    {
      type: "figure",
      src: "/articles/krisenjahre-weimar/putsche.jpg",
      alt: "Putschversuche gegen Weimar: Kapp 1920 und München 1923",
      width: 1200,
      height: 675,
      caption: "Rechtsputsche – gescheitert, aber giftig.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Im **März 1920** versuchten rechte Kräfte um **Wolfgang Kapp** und General **von Lüttwitz**, die Regierung zu stürzen (**Kapp-Putsch**). Ein **Generalstreik** und mangelnde Beamtenunterstützung ließen den Putsch scheitern.",
    },
    {
      type: "p",
      text: "Am **8./9. November 1923** scheiterte in **München** der **Hitlerputsch**: Adolf Hitler und Verbündete wollten von Bayern aus die Reichsregierung stürzen. Der Putsch wurde niedergeschlagen; Hitler wurde verurteilt, die NSDAP vorübergehend verboten.",
    },
    {
      type: "p",
      text: "Beide Putsche zeigen: Die Republik hatte Feinde mit Waffen und Netzwerken. Ihr Überleben 1920/23 war kein Selbstläufer – aber auch kein Beweis dauerhafter Sicherheit.",
    },
    {
      type: "p",
      text: "Quiz: Wo Hitlerputsch? → **München**. Quiz: Was half gegen Kapp? → **Ein Generalstreik**. Quiz: Ausgang? → **Sie scheiterten**.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Kapp 1920 (Berlin)** ≠ **Hitlerputsch 1923 (München)** – beide rechts, beide gescheitert, unterschiedliche Kontexte.",
    },
    {
      type: "p",
      text: "Nach dem Hitlerputsch nutzte Hitler den Prozess als Bühne. Das Scheitern war militärisch – politisch blieb die Gefahr.",
    },
    { type: "h2", id: "inflation", text: "Hyperinflation 1923" },
    {
      type: "figure",
      src: "/articles/krisenjahre-weimar/inflation.jpg",
      alt: "Hyperinflation 1923: entwertetes Geld und soziale Not",
      width: 1200,
      height: 675,
      caption: "1923 – Vermögen in Papier verdampft.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1923** entwertete sich die Mark extrem (**Hyperinflation**). Ersparnisse wurden entwertet; der Alltag brach in Teilen zusammen. Ursachen lagen in Kriegsfinanzierung, Reparationskonflikten (u. a. Ruhrbesetzung) und Geldschöpfung.",
    },
    {
      type: "p",
      text: "Mit der **Rentenmark** (November 1923) und späterer Stabilisierungspolitik endete die Hyperinflation. Das Trauma blieb politisch wirksam.",
    },
    {
      type: "p",
      text: "Details zu Ruhrkampf und Stabilisierung: [Hyperinflation 1923](/spiel/epoche/epoche-08/artikel/hyperinflation-1923).",
    },
    {
      type: "p",
      text: "Quiz: Wann Hyperinflation extrem? → **1923**. Quiz: Was entwertete sie? → **Ersparnisse und Geldwert**. Quiz: Stabilisierungswährung? → **Rentenmark**.",
    },
    {
      type: "callout",
      title: "Trauma",
      text: "Die Republik überlebte 1923 – viele Bürger verbanden die Krise trotzdem dauerhaft mit „Weimar“.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Vertiefung: [Hyperinflation 1923](/spiel/epoche/epoche-08/artikel/hyperinflation-1923). Folge 4: **[Goldene Zwanziger](/spiel/epoche/epoche-08/artikel/goldene-zwanziger)**.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **Kapp 1920** – **Hitlerputsch 1923 München** – **Hyperinflation/Rentenmark**. Dann: Wissen beweisen.",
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
