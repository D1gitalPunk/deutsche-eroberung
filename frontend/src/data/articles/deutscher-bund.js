import { q } from "@/data/helpers";

/** SEO long-form article: Deutscher Bund & Vormärz (Saison 06 / Folge 3) */
export const ARTICLE_DEUTSCHER_BUND = {
  id: "deutscher-bund",
  episode: "e06-3",
  parent: null,
  title: "Deutscher Bund & Vormärz",
  headline: "1815–1848: Wiener Kongress, Bund, Burschenschaften, Zensur",
  summary:
    "Der Wiener Kongress schuf 1815 den Deutschen Bund – einen Staatenbund unter österreichischem Vorsitz. Im Vormärz prägten Burschenschaften, nationale und liberale Forderungen sowie die Karlsbader Beschlüsse mit Zensur die Zeit bis 1848.",
  seo: {
    title: "Deutscher Bund & Vormärz 1815–1848 | Deutsche Eroberung",
    description:
      "Wiener Kongress 1815, Deutscher Bund, Burschenschaften, Zensur und Vormärz bis 1848 – Kernfakten zur Epoche vor der Revolution.",
    image: "/articles/deutscher-bund/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was war der Deutsche Bund?",
    text:
      "Der Deutsche Bund war ein Staatenbund von 1815 bis 1866, beschlossen auf dem Wiener Kongress. Österreich führte den Vorsitz. Er sicherte die Fürstenordnung, erfüllte aber nicht die Hoffnungen auf Einheit und Verfassung eines deutschen Nationalstaats.",
  },
  takeaways: [
    "Wiener Kongress 1814/15: Neuordnung Europas.",
    "Deutscher Bund ab 1815: Staatenbund, Vorsitz Österreich.",
    "Burschenschaften forderten Einheit und Freiheit.",
    "Karlsbader Beschlüsse 1819: Zensur und Überwachung.",
    "Vormärz: Zeit der Repression und wachsender Opposition bis 1848.",
  ],
  glossary: [
    { term: "Deutscher Bund", text: "Staatenbund 1815–1866; kein einheitlicher Nationalstaat." },
    { term: "Wiener Kongress", text: "1814/15; Konferenz zur Neuordnung nach Napoleon." },
    { term: "Vormärz", text: "Epoche vor der Märzrevolution 1848; geprägt von Zensur und Opposition." },
    { term: "Burschenschaften", text: "Studentische Verbindungen mit nationalen und liberalen Zielen." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/deutscher-bund/hero.jpg",
      alt: "Deutscher Bund und Vormärz: Wiener Kongress, Burschenschaften und Zensur",
      width: 1200,
      height: 675,
      caption: "1815–1848 – Staatenbund statt Nationalstaat.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach Napoleon soll **Ruhe** einkehren – doch viele Deutsche wollen **Einheit** und **Freiheit**. Der **Deutsche Bund** von **1815** ist ein Kompromiss der **Fürsten**, kein Nationalstaat mit Verfassung für alle.",
    },
    {
      type: "p",
      text: "Folge 3 der [Saison Napoleon & Deutsche Einigung](/spiel/epoche/epoche-06), nach [Befreiungskriege](/spiel/epoche/epoche-06/artikel/befreiungskriege). Vertiefung: [Karlsbader Beschlüsse](/spiel/epoche/epoche-06/artikel/karlsbader-beschluesse).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Nipperdey, T.: Deutsche Geschichte 1800–1866 (1983)** und **Siemann, W.: Metternich (2016)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Wiener Kongress 1814/15** – **Deutscher Bund 1815** – **Wartburgfest 1817** – **Karlsbad 1819** – **Vormärz bis 1848**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Deutscher Bund 1815** ≠ **Rheinbund 1806** ≠ **Norddeutscher Bund 1867** ≠ **Deutsches Kaiserreich 1871**. **Metternich** (Restauration) ≠ **Bismarck** (Einigung ab 1862) ≠ **Blücher** (Feldzug 1813).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Deutscher Bund" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Beginn", "1815 (Wiener Kongress)"],
        ["Form", "Staatenbund"],
        ["Vorsitz", "Österreich"],
        ["Ende", "1866 (Deutscher Krieg)"],
        ["Opposition", "Burschenschaften, Liberale"],
        ["Repression", "Karlsbader Beschlüsse 1819"],
      ],
    },
    {
      type: "p",
      text: "Rund **35** souveräne Staaten und vier freie Städte gehörten dem Bund an – die genaue Zahl **schwankte** mit Gebietsänderungen. Es blieb ein **lose** Bündnis, keine föderale Republik.",
    },
    {
      type: "p",
      text: "Quiz: Wann wurde der Deutsche Bund gegründet? → **1815** – nicht 1806 (Rheinbund), nicht 1848 (Revolution), nicht 1871 (Kaiserreich).",
    },
    {
      type: "p",
      text: "Quiz: Welche Form hatte der Deutsche Bund? → **Staatenbund** – nicht Einheitsstaat mit Kaiser, nicht nur eine Stadtrepublik.",
    },
    {
      type: "p",
      text: "Quiz: Wer führte den Vorsitz? → **Österreich** – nicht Preußen allein ab 1815, nicht Frankreich oder die Schweiz.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **1815** Bund · **Österreich** Vorsitz · **Frankfurt** Bundestag · **Vormärz** bis **1848**.",
    },
    {
      type: "p",
      text: "Der **Bundestag** tagte in **Frankfurt am Main** – diplomatische Vertretung der Mitglieder, keine gewählte Volksvertretung. Liberale forderten später eine **Nationalversammlung** – die kam 1848 in der Paulskirche.",
    },
    {
      type: "p",
      text: "Quiz: Wo tagte der Bundestag? → **Frankfurt am Main** – nicht Berlin allein, nicht Paris oder Rom.",
    },
    { type: "h2", id: "wiener-kongress", text: "Wiener Kongress 1814/15" },
    {
      type: "figure",
      src: "/articles/deutscher-bund/wiener-kongress.jpg",
      alt: "Wiener Kongress 1814/15: Neuordnung Europas und Gründung des Deutschen Bundes",
      width: 1200,
      height: 675,
      caption: "Restauration und Machtgleichgewicht nach Napoleon.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Auf dem **Wiener Kongress** ordneten die **Großmächte** Europa neu. Leitfigur der **Restauration** war der österreichische Staatskanzler **Metternich** – Gleichgewicht, Legitimität der Monarchen, Abwehr von Revolution.",
    },
    {
      type: "p",
      text: "Statt eines **deutschen Einheitsstaats** entstand der **Deutsche Bund**: gemeinsamer **Bundestag** in Frankfurt, aber **keine zentrale Regierung** und **keine allgemeine Verfassung** für alle Deutschen.",
    },
    {
      type: "p",
      text: "Quiz: Wer galt als Leitfigur der Restauration? → **Metternich** – nicht Bismarck (später), nicht Blücher (Militär), nicht Kant (Aufklärung, viel früher).",
    },
    {
      type: "p",
      text: "Der Kongress folgte auf **[Befreiungskriege](/spiel/epoche/epoche-06/artikel/befreiungskriege)** und **Leipzig** – militärischer Sieg, politisch aber **Fürstenfrieden** statt nationaler Demokratie.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Wiener Kongress 1814/15** (Europa + Deutscher Bund) ≠ **Frankfurter Nationalversammlung 1848** (Paulskirche) ≠ **Versailles 1871**.",
    },
    {
      type: "p",
      text: "Preußen und Österreich blieben **Großmächte** im Bund – ihr dualistisches Spannungsfeld prägte die deutsche Geschichte bis 1866.",
    },
    { type: "h2", id: "vormaerz", text: "Burschenschaften und Vormärz" },
    {
      type: "figure",
      src: "/articles/deutscher-bund/vormaerz.jpg",
      alt: "Burschenschaften und Vormärz: Wartburgfest und nationale Bewegung",
      width: 1200,
      height: 675,
      caption: "Studenten, Schwarz-Rot-Gold, Forderungen nach Einheit.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Burschenschaften** (bekanntes **Wartburgfest 1817**) forderten **nationale Einheit**, **Verfassung** und Abbau der **Kleinstaaterei**. **Schwarz-Rot-Gold** wurde zum Symbol – später auch der liberalen und demokratischen Bewegung.",
    },
    {
      type: "p",
      text: "Der **Vormärz** meint die Jahrzehnte **vor März 1848**: **Zensur**, **Polizeiüberwachung** und zugleich **wachsende** liberale, nationale und soziale Unruhe – eine gespannte Ruhe, keine echte Befriedung.",
    },
    {
      type: "p",
      text: "Quiz: Was forderten viele Burschenschaften? → **Nationale Einheit und Freiheit/Verfassung** – nicht Rückkehr Napoleons, nicht Abschaffung aller Schulen.",
    },
    {
      type: "p",
      text: "Quiz: Was kennzeichnet den Vormärz? → **Zensur, Überwachung und Opposition vor 1848** – nicht nur Kriegsjubel 1870 oder nur Reichsgründung.",
    },
    {
      type: "callout",
      title: "Symbolfarbe",
      text: "**Schwarz-Rot-Gold** – Burschenschaft und later 1848/1919/BRD-Tradition; im Bund selbst blieben viele Staatenfarben vielfältig.",
    },
    {
      type: "p",
      text: "Neben Burschenschaften wuchsen **Gesellschaftsvereine**, **Turnbewegung** (Jahn) und **Journalistik** – trotz Zensur. Die Konflikte von 1848 waren lange vorher **vorbereitet**.",
    },
    { type: "h2", id: "zensur", text: "Zensur und Karlsbad" },
    {
      type: "figure",
      src: "/articles/deutscher-bund/zensur.jpg",
      alt: "Karlsbader Beschlüsse 1819: Zensur und Überwachung im Deutschen Bund",
      width: 1200,
      height: 675,
      caption: "1819 – Repression nach dem Attentat auf Kotzebue.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach der Ermordung **Kotzebues** (**1819**) folgten die **[Karlsbader Beschlüsse](/spiel/epoche/epoche-06/artikel/karlsbader-beschluesse)**: **Pressezensur**, **Universitätskontrolle**, Verbot **radikaler Burschenschaften**, **Zentraluntersuchungskommission**.",
    },
    {
      type: "p",
      text: "Das **„System Metternich“** sollte Revolution und nationale Bewegung **eindämmen** – und trieb Konflikte in den Vormärz **weiter**, statt sie dauerhaft zu lösen.",
    },
    {
      type: "p",
      text: "Quiz: Wann fanden die Karlsbader Beschlüsse statt? → **1819** – nicht 1806, nicht 1848, nicht 1866.",
    },
    {
      type: "p",
      text: "Quiz: Was waren die Karlsbader Beschlüsse? → **Maßnahmen gegen liberale/nationale Opposition** (Zensur, Uni-Kontrolle) – nicht Gründung des Bundes (1815), nicht Reichsgründung.",
    },
    {
      type: "callout",
      title: "Kettenreaktion",
      text: "Kotzebue **1819** → **Karlsbad** → verschärfter **Vormärz** → **März 1848** Revolution.",
    },
    {
      type: "p",
      text: "Der Deutsche Bund endete **1866** im **Deutschen Krieg** zwischen Preußen und Österreich – danach Norddeutscher Bund und Weg zum Kaiserreich. Für Saison 06 reicht: **Bund 1815**, **Vormärz**, **Zensur**, Aussicht **1848**.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Im **März 1848** bricht die **Revolution** aus. Folge 4: **Paulskirche**, Einheit und Freiheit – und ihr Scheitern.",
    },
    {
      type: "p",
      text: "Lesetipp: [Karlsbader Beschlüsse](/spiel/epoche/epoche-06/artikel/karlsbader-beschluesse) · Rückblick [Befreiungskriege](/spiel/epoche/epoche-06/artikel/befreiungskriege).",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **1815 Deutscher Bund** – **Vormärz & Burschenschaften** – **Karlsbad 1819**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann entstand der Deutsche Bund?", a: "1815 auf dem Wiener Kongress." },
    { q: "Wer führte den Vorsitz?", a: "Österreich." },
    { q: "Was war der Vormärz?", a: "Die Zeit vor der Märzrevolution 1848 mit Zensur und Opposition." },
    { q: "Wann waren die Karlsbader Beschlüsse?", a: "1819." },
  ],
  sources: [
    "Nipperdey, T.: Deutsche Geschichte 1800–1866, 1983",
    "Siemann, W.: Metternich, 2016",
    "Deutsche Eroberung Lexikon: Saison 06 / Deutscher Bund",
  ],
  questions: [
    q("Wann wurde der Deutsche Bund gegründet?", ["1806", "1815", "1848", "1871"], 1, "Beschluss des Wiener Kongresses."),
    q("Welche Form hatte der Deutsche Bund?", ["Einheitsstaat mit Kaiser", "Staatenbund", "Nur eine Stadtrepublik", "Nur Militärbündnis ohne Staaten"], 1, "Souveräne Mitglieder, gemeinsamer Bundestag."),
    q("Wer führte den Vorsitz im Deutschen Bund?", ["Preußen allein ab 1815", "Österreich", "Frankreich", "Die Schweiz"], 1, "Präsidialmacht Österreich."),
    q("Was forderten viele Burschenschaften?", ["Nur Rückkehr Napoleons", "Nationale Einheit und Freiheit/Verfassung", "Nur Abschaffung aller Schulen", "Nur Kolonien"], 1, "Wartburgfest 1817 als Symbol."),
    q("Wann fanden die Karlsbader Beschlüsse statt?", ["1806", "1819", "1848", "1866"], 1, "Zensur und Universitätskontrolle."),
    q("Was kennzeichnet den Vormärz?", ["Nur Kriegsjubel 1870", "Zensur, Überwachung und wachsende Opposition vor 1848", "Nur die Reichsgründung", "Nur den Rheinbund"], 1, "Vor der Märzrevolution."),
    q("Wo tagte der Bundestag des Deutschen Bundes?", ["Berlin allein", "Frankfurt am Main", "Paris", "Rom"], 1, "Sitz des Bundestags."),
    q("Wer galt als Leitfigur der Restauration?", ["Bismarck", "Metternich", "Blücher", "Kant"], 1, "Österreichischer Staatskanzler."),
  ],
  body: [
    "Der Wiener Kongress schuf 1815 den Deutschen Bund unter österreichischem Vorsitz.",
    "Im Vormärz prägten Burschenschaften, Zensur und die Karlsbader Beschlüsse 1819 die Zeit bis 1848.",
  ],
};