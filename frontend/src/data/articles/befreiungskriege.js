import { q } from "@/data/helpers";

/** SEO long-form article: Befreiungskriege (Saison 06 / Folge 2) */
export const ARTICLE_BEFREIUNGSKRIEGE = {
  id: "befreiungskriege",
  episode: "e06-2",
  parent: null,
  title: "Befreiungskriege",
  headline: "1813–1815: Leipzig, deutsche Koalition gegen Napoleon, Weg zum Wiener Kongress",
  summary:
    "In den Befreiungskriegen 1813–1815 kämpften Preußen, Österreich und weitere Mächte gegen Napoleon. Die Völkerschlacht bei Leipzig 1813 war entscheidend; 1815 folgte Waterloo. Der Wiener Kongress ordnete Europa neu.",
  seo: {
    title: "Befreiungskriege 1813–1815: Leipzig & Waterloo | Deutsche Eroberung",
    description:
      "Befreiungskriege 1813–1815, Völkerschlacht bei Leipzig, Waterloo aus deutscher Sicht und Prelude zum Wiener Kongress – Kernfakten.",
    image: "/articles/befreiungskriege/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was waren die Befreiungskriege?",
    text:
      "Die Befreiungskriege 1813–1815 waren die Kriege der Koalition gegen Napoleon nach dem Russlandfeldzug. Höhepunkt war die Völkerschlacht bei Leipzig im Oktober 1813. 1815 siegten die Verbündeten bei Waterloo; der Wiener Kongress gestaltete die Nachkriegsordnung.",
  },
  takeaways: [
    "Befreiungskriege: 1813–1815 gegen Napoleon.",
    "Völkerschlacht bei Leipzig: Oktober 1813.",
    "Preußen und Österreich kämpften in der Koalition.",
    "Waterloo 1815: endgültige Niederlage Napoleons; preußische Truppen unter Blücher.",
    "Danach: Neuordnung Europas auf dem Wiener Kongress.",
  ],
  glossary: [
    { term: "Befreiungskriege", text: "Kriege 1813–1815 der Koalition gegen Napoleon; in Deutschland oft so genannt." },
    { term: "Völkerschlacht", text: "Schlacht bei Leipzig, 16.–19. Oktober 1813." },
    { term: "Blücher", text: "Preußischer Feldmarschall; beteiligt an Leipzig und Waterloo." },
    { term: "Wiener Kongress", text: "1814/15; Neuordnung Europas nach Napoleon." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Nach dem Scheitern des Russlandfeldzugs 1812 wendet sich das Blatt. **1813–1815** kämpfen deutsche Staaten in den **Befreiungskriegen** gegen **Napoleon**.",
    },
    {
      type: "p",
      text: "Folge 2 der [Saison Napoleon & Deutsche Einigung](/spiel/epoche/epoche-06). Vertiefung: [Leipzig 1813](/spiel/epoche/epoche-06/artikel/leipzig-1813).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Befreiungskriege" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Zeitraum", "1813–1815"],
        ["Gegner", "Napoleon / Frankreich"],
        ["SchlüsselSchlacht", "Leipzig, Oktober 1813"],
        ["Ende", "Waterloo 1815"],
        ["Preußischer Feldherr", "Blücher"],
        ["Danach", "Wiener Kongress 1814/15"],
      ],
    },
    {
      type: "p",
      text: "Der Begriff „Befreiungskriege“ betont die deutsche Perspektive: Befreiung von französischer Vorherrschaft – zugleich blieb die Einigung offen.",
    },
    { type: "h2", id: "leipzig", text: "Leipzig 1813" },
    {
      type: "p",
      text: "Die **Völkerschlacht bei Leipzig** (16.–19. Oktober **1813**) war eine der größten Schlachten der Epoche. Die Verbündeten – darunter **Preußen**, **Österreich**, Russland und Schweden – besiegten Napoleon.",
    },
    {
      type: "p",
      text: "Details zur Schlacht: [Leipzig 1813](/spiel/epoche/epoche-06/artikel/leipzig-1813). Der Sieg öffnete den Weg nach Westen und zum Zusammenbruch des Rheinbundsystems.",
    },
    { type: "h2", id: "waterloo", text: "Waterloo 1815 und deutsche Sicht" },
    {
      type: "p",
      text: "Nach Napoleons Rückkehr (Herrschaft der Hundert Tage) kam es am **18. Juni 1815** zur Schlacht bei **Waterloo**. Britische Truppen unter Wellington und **preußische** Truppen unter **Blücher** siegten gemeinsam.",
    },
    {
      type: "p",
      text: "Für die deutsche Erinnerung zählt vor allem der Beitrag Blüchers und der preußischen Armee – Waterloo beendete Napoleons Herrschaft endgültig.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Der **Wiener Kongress** schafft 1815 den **Deutschen Bund**. Folge 3 behandelt Vormärz, Zensur und die Karlsbader Beschlüsse.",
    },
  ],
  faq: [
    { q: "Wann fanden die Befreiungskriege statt?", a: "1813–1815." },
    { q: "Wann war die Völkerschlacht bei Leipzig?", a: "16.–19. Oktober 1813." },
    { q: "Wer führte die Preußen bei Waterloo?", a: "Feldmarschall Blücher." },
    { q: "Was folgte politisch nach 1815?", a: "Der Wiener Kongress und der Deutsche Bund." },
  ],
  sources: [
    "Planert, U.: Der Mythos vom Befreiungskrieg, 2007",
    "Clark, C.: Preußen. Aufstieg und Niedergang, 2007",
    "Deutsche Eroberung Lexikon: Saison 06 / Befreiungskriege",
  ],
  questions: [
    q("Wann fanden die Befreiungskriege statt?", ["1806–1807", "1813–1815", "1848–1849", "1864–1871"], 1, "Gegen Napoleon nach dem Russlandfeldzug."),
    q("Wann war die Völkerschlacht bei Leipzig?", ["1806", "Oktober 1813", "Juni 1815", "März 1848"], 1, "16.–19. Oktober 1813."),
    q("Gegen wen kämpften die Verbündeten?", ["Gegen Bismarck", "Gegen Napoleon", "Gegen Wilhelm I.", "Gegen die Hanse"], 1, "Französische Vorherrschaft."),
    q("Welcher preußische Feldherr war bei Leipzig und Waterloo entscheidend?", ["Bismarck", "Blücher", "Metternich", "Moltke"], 1, "Feldmarschall Gebhard Leberecht von Blücher."),
    q("Wann fand die Schlacht bei Waterloo statt?", ["6. August 1806", "18. Juni 1815", "18. Januar 1871", "3. Juli 1866"], 1, "Ende der Herrschaft der Hundert Tage."),
    q("Mit wem siegten die Preußen bei Waterloo gemeinsam?", ["Nur mit Österreich allein", "Mit britischen Truppen unter Wellington", "Nur mit Dänemark", "Nur mit der Schweiz"], 1, "Gemeinsamer Sieg."),
    q("Was war ein politisches Ziel vieler Deutscher 1813ff.?", ["Wiederherstellung des Rheinbunds", "Befreiung von französischer Vorherrschaft", "Sofortige EU", "Nur Kolonialreich"], 1, "Nationale und freiheitliche Hoffnungen."),
    q("Welche Konferenz ordnete Europa nach Napoleon neu?", ["Karlsbader Beschlüsse", "Wiener Kongress", "Paulskirche", "Versailles 1871"], 1, "1814/15."),
  ],
  body: [
    "In den Befreiungskriegen 1813–1815 besiegte die Koalition Napoleon; Leipzig 1813 war entscheidend.",
    "Waterloo 1815 beendete Napoleons Herrschaft; der Wiener Kongress folgte als Neuordnung.",
  ],
};
