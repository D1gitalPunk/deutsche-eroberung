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
    image: "/articles/deutscher-bund/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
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
    "Vormärz: Zeit der Repression und wachsenden Opposition bis 1848.",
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
      type: "p",
      text: "Nach Napoleon soll Ruhe einkehren – doch viele Deutsche wollen **Einheit** und **Freiheit**. Der **Deutsche Bund** von **1815** ist ein Kompromiss der Fürsten, kein Nationalstaat.",
    },
    {
      type: "p",
      text: "Folge 3 der [Saison Napoleon & Deutsche Einigung](/spiel/epoche/epoche-06). Vertiefung: [Karlsbader Beschlüsse](/spiel/epoche/epoche-06/artikel/karlsbader-beschluesse).",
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
      text: "Rund **35** souveräne Staaten und vier freie Städte gehörten dem Bund an – die genaue Zahl schwankte mit Gebietsänderungen.",
    },
    { type: "h2", id: "wiener-kongress", text: "Wiener Kongress 1814/15" },
    {
      type: "p",
      text: "Auf dem **Wiener Kongress** ordneten die Großmächte Europa neu. Leitfigur der Restauration war der österreichische Staatskanzler **Metternich**.",
    },
    {
      type: "p",
      text: "Statt eines deutschen Einheitsstaats entstand der **Deutsche Bund**: gemeinsamer Bundestag in Frankfurt, aber keine zentrale Regierung und keine allgemeine Verfassung für alle Deutschen.",
    },
    { type: "h2", id: "vormaerz", text: "Burschenschaften und Vormärz" },
    {
      type: "p",
      text: "**Burschenschaften** (bekanntes Wartburgfest **1817**) forderten nationale Einheit, Verfassung und Abbau der Kleinstaaterei. Schwarz-Rot-Gold wurde zum Symbol.",
    },
    {
      type: "p",
      text: "Der **Vormärz** meint die Jahrzehnte vor **1848**: Zensur, Polizeiüberwachung und zugleich wachsende liberale, nationale und soziale Unruhe.",
    },
    { type: "h2", id: "zensur", text: "Zensur und Karlsbad" },
    {
      type: "p",
      text: "Nach der Ermordung Kotzebues **1819** folgten die **[Karlsbader Beschlüsse](/spiel/epoche/epoche-06/artikel/karlsbader-beschluesse)**: Pressezensur, Universitätskontrolle, Verbot radikaler Burschenschaften.",
    },
    {
      type: "p",
      text: "Das „System Metternich“ sollte Revolution und nationale Bewegung eindämmen – und trieb die Konflikte in den Vormärz weiter.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Im **März 1848** bricht die Revolution aus. Folge 4: Paulskirche, Einheit und Freiheit – und ihr Scheitern.",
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
