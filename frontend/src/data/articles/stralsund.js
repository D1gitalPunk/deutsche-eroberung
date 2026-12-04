import { q } from "@/data/helpers";

/** SEO long-form article: Stralsunder Frieden und Störtebeker (Saison 03 / Folge 3) */
export const ARTICLE_STRALSUND = {
  id: "stralsund",
  episode: "e03-3",
  parent: "hanse",
  title: "Stralsunder Frieden und Störtebeker",
  headline: "Stralsund 1370, Vitalienbrüder und letzter Hansetag 1669",
  summary:
    "Im Krieg gegen Waldemar IV. von Dänemark setzte sich die Hanse durch; der Stralsunder Frieden 1370 markiert den Höhepunkt ihrer Macht. Klaus Störtebeker, Anführer der Vitalienbrüder, wurde der Überlieferung nach um 1401 in Hamburg hingerichtet. Der letzte Hansetag fand 1669 statt.",
  seo: {
    title: "Stralsunder Frieden & Störtebeker | Deutsche Eroberung",
    description:
      "Stralsunder Frieden 1370 gegen Waldemar IV., Vitalienbrüder und Klaus Störtebeker um 1401, letzter Hansetag 1669.",
    image: "/articles/stralsund/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was markiert den Höhepunkt der Hanse?",
    text:
      "Der Stralsunder Frieden von 1370 nach dem Krieg gegen König Waldemar IV. von Dänemark gilt als Höhepunkt der hansischen Macht. Später bedrohten Vitalienbrüder den Handel; der letzte Hansetag tagte 1669.",
  },
  takeaways: [
    "Krieg gegen König Waldemar IV. von Dänemark – die Hanse setzt sich durch.",
    "Stralsunder Frieden 1370 = Höhepunkt der Macht.",
    "Vitalienbrüder bedrohen den Seehandel.",
    "Klaus Störtebeker laut Überlieferung um 1401 in Hamburg hingerichtet.",
    "Letzter Hansetag: 1669.",
  ],
  glossary: [
    { term: "Stralsunder Frieden", text: "Frieden von 1370; Höhepunkt der hansischen Macht gegenüber Dänemark." },
    { term: "Waldemar IV.", text: "Dänischer König; Gegner der Hanse im Krieg vor 1370." },
    { term: "Vitalienbrüder", text: "Seeräubergruppe, die den Handel bedrohte; bekanntester Anführer: Klaus Störtebeker." },
    { term: "Klaus Störtebeker", text: "Bekanntester Anführer der Vitalienbrüder; Überlieferung: Hinrichtung um 1401 in Hamburg." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Die [Hanse](/spiel/epoche/epoche-03/artikel/hanse) misst sich nicht nur im Kontor, sondern auch im Krieg. Gegen **Dänemark** erringt sie 1370 ihren berühmtesten Friedensschluss – und kämpft später gegen **Piraterie** auf See.",
    },
    {
      type: "p",
      text: "Vertiefung zu Folge 3 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Macht und Piraterie" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Gegner", "Waldemar IV. von Dänemark"],
        ["Frieden", "Stralsund 1370"],
        ["Bedeutung", "Höhepunkt der Hanse"],
        ["Bedrohung", "Vitalienbrüder"],
        ["Störtebeker", "Überlieferung: Hinrichtung um 1401 in Hamburg"],
        ["Letzter Hansetag", "1669"],
      ],
    },
    { type: "h2", id: "frieden-1370", text: "Stralsunder Frieden 1370" },
    {
      type: "p",
      text: "Im Krieg gegen den dänischen König **Waldemar IV.** setzt sich die Hanse durch. Der **Stralsunder Frieden von 1370** markiert den **Höhepunkt** ihrer Macht.",
    },
    {
      type: "p",
      text: "Nicht Westfälischer Friede, nicht Wormser Konkordat: Für die Hanse zählt **Stralsund 1370**.",
    },
    { type: "h2", id: "stoertebeker", text: "Vitalienbrüder und Störtebeker" },
    {
      type: "p",
      text: "Die Seeräuber der **Vitalienbrüder** bedrohen den Handel. Ihr bekanntester Anführer, **Klaus Störtebeker**, wurde der Überlieferung nach um **1401 in Hamburg** hingerichtet.",
    },
    {
      type: "p",
      text: "„Der Überlieferung nach“ bleibt wichtig: Die Figur ist berühmt, Details legendär. Fürs Quiz: Name, Vitalienbrüder, Hamburg, um 1401.",
    },
    {
      type: "callout",
      title: "Piraten vs. Hansetag",
      text: "Störtebeker = Vitalienbrüder. Der letzte Hansetag (1669) gehört zur langsamen Auflösung – Jahrhunderte später.",
    },
    { type: "h2", id: "ende-1669", text: "Letzter Hansetag 1669" },
    {
      type: "p",
      text: "Der **letzte Hansetag** findet **1669** statt. Die Hanse löst sich langsam auf – kein abruptes Ende 1500 oder 1618, sondern ein langer Niedergang bis in die Frühe Neuzeit.",
    },
    { type: "h2", id: "quellen", text: "Wie wir das wissen" },
    {
      type: "p",
      text: "Vertiefend u. a. **Puhle, M.: Die Vitalienbrüder (2012)**. Friedensurkunden, Chroniken und die Störtebeker-Überlieferung sind unterschiedlich „hart“ – der Stub trennt Fakten und Legende.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Zurück zum Bund: [Die Hanse](/spiel/epoche/epoche-03/artikel/hanse). Folge 4 behandelt [Pest](/spiel/epoche/epoche-03/artikel/pest) und [Pogrome](/spiel/epoche/epoche-03/artikel/pogrome).",
    },
    {
      type: "p",
      text: "Drei Punkte: Stralsund 1370; Störtebeker/Vitalienbrüder; letzter Hansetag 1669. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Welcher Frieden von 1370 markiert den Höhepunkt der Hanse?", a: "Der Stralsunder Frieden gegen Waldemar IV. von Dänemark." },
    { q: "Wer war der bekannteste Anführer der Vitalienbrüder?", a: "Klaus Störtebeker." },
    { q: "Wann fand der letzte Hansetag statt?", a: "1669." },
    { q: "Wo wurde Störtebeker der Überlieferung nach hingerichtet?", a: "Um 1401 in Hamburg." },
  ],
  sources: [
    "Puhle, M.: Die Vitalienbrüder, 2012",
    "Deutsche Eroberung Lexikon: Saison 03 / Folge 3",
  ],
  questions: [
    q("Welcher Frieden von 1370 markiert den Höhepunkt der Hanse?", ["Stralsunder Frieden", "Westfälischer Frieden", "Lübecker Frieden", "Wormser Konkordat"], 0, "Gegen König Waldemar IV. von Dänemark."),
    q("Wer war der bekannteste Anführer der Vitalienbrüder?", ["Klaus Störtebeker", "Henning Wulf", "Gödeke Michels", "Jürgen Wullenwever"], 0, "Laut Überlieferung um 1401 in Hamburg hingerichtet."),
    q("Wann fand der letzte Hansetag statt?", ["1500", "1618", "1669", "1806"], 2, "Die Hanse löste sich langsam auf."),
    q("Gegen welchen König kämpfte die Hanse vor 1370?", ["Waldemar IV. von Dänemark", "Karl IV.", "Rudolf von Habsburg", "Maximilian I."], 0, "Dänischer Gegner."),
    q("Was bedrohten die Vitalienbrüder?", ["Den Handel", "Nur Klöster", "Nur Universitäten", "Nur den Papst"], 0, "Seeräuberei."),
    q("Wo wurde Störtebeker der Überlieferung nach hingerichtet?", ["Lübeck", "Hamburg", "Bergen", "Nowgorod"], 1, "Um 1401."),
    q("Was bedeutet der Stralsunder Frieden für die Hanse?", ["Ihren Untergang", "Den Höhepunkt ihrer Macht", "Den Beginn der Pest", "Die Goldene Bulle"], 1, "1370."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Die Hanse", "Gutenberg", "Karl IV.", "Pest"], 0, "Vertiefung von Folge 3."),
  ],
  body: [
    "Im Krieg gegen den dänischen König Waldemar IV. setzte sich die Hanse durch. Der Stralsunder Frieden von 1370 markiert den Höhepunkt ihrer Macht.",
    "Die Seeräuber der Vitalienbrüder bedrohten den Handel. Ihr bekanntester Anführer, Klaus Störtebeker, wurde der Überlieferung nach um 1401 in Hamburg hingerichtet. Der letzte Hansetag fand 1669 statt.",
  ],
};
