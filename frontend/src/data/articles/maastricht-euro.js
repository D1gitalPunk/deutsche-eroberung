import { q } from "@/data/helpers";

/** SEO long-form article: Maastricht und Euro (Saison 11 / Folge 3) */
export const ARTICLE_MAASTRICHT_EURO = {
  id: "maastricht-euro",
  episode: "e11-3",
  parent: null,
  title: "Maastricht und Euro",
  headline: "Vertrag von Maastricht, Europäische Union und Einführung des Euro",
  summary:
    "Der Vertrag von Maastricht (1992/93) gründete die Europäische Union und den Weg zur Wirtschafts- und Währungsunion. Der Euro wurde 1999 Buchgeld und 2002 Bargeld.",
  seo: {
    title: "Maastricht-Vertrag und Euro | Deutsche Eroberung",
    description:
      "Maastricht 1992/93, Europäische Union, Euro als Buchgeld 1999 und Bargeld 2002 – Kernfakten zur europäischen Integration.",
    image: "/articles/maastricht-euro/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was brachten Maastricht und der Euro?",
    text:
      "Der Vertrag von Maastricht (unterzeichnet 1992, in Kraft 1993) gründete die Europäische Union und vertiefte die Integration, einschließlich der Wirtschafts- und Währungsunion. Der Euro wurde am 1. Januar 1999 Buchgeld und am 1. Januar 2002 Bargeld in den Teilnehmerstaaten.",
  },
  takeaways: [
    "Maastricht-Vertrag: unterzeichnet 1992, in Kraft 1993.",
    "Gründung der Europäischen Union (EU).",
    "Weg zur Wirtschafts- und Währungsunion.",
    "Euro als Buchgeld: 1. Januar 1999.",
    "Euro-Bargeld: 1. Januar 2002.",
  ],
  glossary: [
    { term: "Maastricht-Vertrag", text: "Vertrag über die Europäische Union; unterzeichnet 1992, in Kraft 1993." },
    { term: "Europäische Union", text: "Politische und wirtschaftliche Union europäischer Staaten, gegründet durch Maastricht." },
    { term: "Euro", text: "Gemeinsame Währung; Buchgeld ab 1999, Bargeld ab 2002." },
    { term: "WWU", text: "Wirtschafts- und Währungsunion der EU." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/maastricht-euro/hero.jpg",
      alt: "Maastricht und Euro: Europäische Union und gemeinsame Währung",
      width: 1200,
      height: 675,
      caption: "Von Maastricht zum Euro.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Parallel zur deutschen Einheit vertiefte sich die **europäische Integration**: **Maastricht** und später der **Euro**.",
    },
    {
      type: "p",
      text: "Folge 3 der [Saison Bundesrepublik heute](/spiel/epoche/epoche-11).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Vertrag über die Europäische Union (Maastricht)** und **EZB: Einführung des Euro**.",
    },
    {
      type: "p",
      text: "Merkspruch: **1992 unterzeichnet** – **1993 in Kraft** – **EU** – **Euro 1999 Buchgeld** – **2002 Bargeld**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **1992** ≠ **1993**. **Buchgeld 1999** ≠ **Bargeld 2002**. **Eurozone** ≠ gesamte EU.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Maastricht und Euro" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Maastricht unterzeichnet", "7. Februar 1992"],
        ["In Kraft", "1. November 1993"],
        ["Ergebnis", "Europäische Union; Weg zur WWU"],
        ["Euro Buchgeld", "1. Januar 1999"],
        ["Euro Bargeld", "1. Januar 2002"],
        ["Deutschland", "Teilnehmer der Eurozone"],
      ],
    },
    {
      type: "figure",
      src: "/articles/maastricht-euro/steckbrief.jpg",
      alt: "Steckbrief Maastricht und Euro: Daten 1992–2002",
      width: 1200,
      height: 675,
      caption: "Schlüsseldaten der Währungsunion.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Vor Maastricht hieß die Gemeinschaft Europäische Gemeinschaft(en); Maastricht schuf den Namen **Europäische Union**.",
    },
    {
      type: "p",
      text: "Quiz: Wann unterzeichnet? → **1992**. Quiz: Wann in Kraft? → **1993**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **1992/93** · **EU** · **1999 Buchgeld** · **2002 Bargeld**.",
    },
    {
      type: "p",
      text: "Deutschland war Treiber und Teilnehmer der Währungsunion – parallel zur inneren Einheit.",
    },
    { type: "h2", id: "maastricht", text: "Vertrag von Maastricht" },
    {
      type: "figure",
      src: "/articles/maastricht-euro/maastricht.jpg",
      alt: "Vertrag von Maastricht: Gründung der Europäischen Union",
      width: 1200,
      height: 675,
      caption: "Maastricht – Name EU und WWU-Fahrplan.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der **Vertrag von Maastricht** wurde am **7. Februar 1992** unterzeichnet und trat am **1. November 1993** in Kraft. Er gründete die **Europäische Union** und stärkte gemeinsame Politikfelder.",
    },
    {
      type: "p",
      text: "Zentral war der Fahrplan zur **Wirtschafts- und Währungsunion** mit gemeinsamen Kriterien (u. a. Preisstabilität, Haushaltsdisziplin).",
    },
    {
      type: "p",
      text: "Quiz: Was gründete Maastricht namentlich? → **Die Europäische Union**. Quiz: Wozu gehörte es auch? → **Weg in die WWU**.",
    },
    {
      type: "callout",
      title: "Name",
      text: "**EU** als Name kommt mit Maastricht – nicht erst mit dem Euro-Bargeld.",
    },
    {
      type: "p",
      text: "Weitere Säulen betrafen gemeinsame Außen- und Sicherheitspolitik sowie Zusammenarbeit in Justiz und Innerem.",
    },
    { type: "h2", id: "euro", text: "Einführung des Euro" },
    {
      type: "figure",
      src: "/articles/maastricht-euro/euro.jpg",
      alt: "Einführung des Euro als Buchgeld und Bargeld",
      width: 1200,
      height: 675,
      caption: "1999 Buchgeld – 2002 Bargeld.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Am **1. Januar 1999** wurde der **Euro** als **Buchgeld** eingeführt (unwiderrufliche Wechselkurse). Am **1. Januar 2002** folgte das **Bargeld** in den Teilnehmerstaaten – auch in Deutschland löste der Euro D-Mark-Scheine und -Münzen ab.",
    },
    {
      type: "p",
      text: "Die Europäische Zentralbank steuert die Geldpolitik der Eurozone. Nicht alle EU-Staaten führten den Euro ein.",
    },
    {
      type: "p",
      text: "Quiz: Euro Buchgeld? → **1. Januar 1999**. Quiz: Bargeld? → **1. Januar 2002**.",
    },
    {
      type: "p",
      text: "Quiz: Was löste der Euro ab? → **Die D-Mark**. Quiz: Alle EU-Staaten? → **Nein, nicht alle**.",
    },
    {
      type: "callout",
      title: "Zwei Daten",
      text: "**1999** = Konten/Kurse. **2002** = Scheine und Münzen.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Vertiefung: [EU-Erweiterung](/spiel/epoche/epoche-11/artikel/eu-erweiterung). Folge 4: Migration und Gesellschaft.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **1992/93** – **1999** – **2002**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann wurde der Maastricht-Vertrag unterzeichnet?", a: "Am 7. Februar 1992." },
    { q: "Wann trat Maastricht in Kraft?", a: "Am 1. November 1993." },
    { q: "Wann wurde der Euro Bargeld?", a: "Am 1. Januar 2002." },
    { q: "Wann wurde der Euro Buchgeld?", a: "Am 1. Januar 1999." },
  ],
  sources: [
    "Vertrag über die Europäische Union (Maastricht), 1992",
    "Europäische Zentralbank: Einführung des Euro",
    "Deutsche Eroberung Lexikon: Saison 11 / Maastricht und Euro",
  ],
  questions: [
    q("Wann wurde der Maastricht-Vertrag unterzeichnet?", ["1989", "1992", "2002", "1999"], 1, "7. Februar 1992."),
    q("Wann trat der Maastricht-Vertrag in Kraft?", ["1990", "1993", "2004", "1871"], 1, "1. November 1993."),
    q("Was gründete der Maastricht-Vertrag namentlich?", ["Nur den Deutschen Bund 1815", "Die Europäische Union", "Nur die Hanse", "Nur den Völkerbund 1919"], 1, "EU."),
    q("Wann wurde der Euro Buchgeld?", ["3. Oktober 1990", "1. Januar 1999", "20. Juni 1991", "9. November 1989"], 1, "Unwiderrufliche Wechselkurse."),
    q("Wann kam das Euro-Bargeld?", ["1992", "1. Januar 2002", "1990", "2011"], 1, "Scheine und Münzen."),
    q("Was löste der Euro in Deutschland als Bargeld ab?", ["Nur den Taler 1519", "Die D-Mark", "Nur Reichsmark 1923", "Nur den Euro selbst"], 1, "Währungsumstellung."),
    q("Wozu gehörte Maastricht auch?", ["Nur zum Mauerbau", "Zum Weg in die Wirtschafts- und Währungsunion", "Nur zur Varusschlacht", "Nur zu 1848"], 1, "WWU."),
    q("Führten alle EU-Staaten den Euro ein?", ["Ja, alle sofort 1999", "Nein, nicht alle EU-Staaten", "Nur Deutschland allein weltweit", "Nur die Schweiz"], 1, "Eurozone ≠ gesamte EU."),
  ],
  body: [
    "Der Maastricht-Vertrag (1992/93) gründete die Europäische Union und den Weg zur Währungsunion.",
    "Der Euro wurde 1999 Buchgeld und 2002 Bargeld.",
  ],
};
