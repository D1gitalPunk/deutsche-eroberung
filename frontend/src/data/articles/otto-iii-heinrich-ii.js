import { q } from "@/data/helpers";

/** SEO long-form article: Otto III. und Heinrich II. (Saison 02 / Folge 2) */
export const ARTICLE_OTTO_III_HEINRICH_II = {
  id: "otto-iii-heinrich-ii",
  episode: "e02-2",
  parent: null,
  title: "Otto III. und Heinrich II.",
  headline: "Otto III. in Gnesen, Heinrich II. in Bamberg – Ende der Ottonen 1024",
  summary:
    "Otto III. träumte von einer Erneuerung des Römischen Reiches, reiste im Jahr 1000 nach Gnesen und starb 1002 mit 21 Jahren. Heinrich II. gründete 1007 das Bistum Bamberg; mit ihm und Kunigunde endete 1024 die ottonische Dynastie.",
  seo: {
    title: "Otto III. & Heinrich II.: Gnesen und Bamberg | Deutsche Eroberung",
    description:
      "Otto III.s Rom-Idee und Reise nach Gnesen 1000, Heinrich II. gründet 1007 Bamberg, Kunigunde, Ende der Ottonen 1024 – späte Ottonen erklärt.",
    image: "/articles/otto-iii-heinrich-ii/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was verbindet Otto III. und Heinrich II.?",
    text:
      "Beide gehören zur späten Ottonenzeit. Otto III. verfolgte eine Erneuerung des Römischen Reiches, förderte 1000 das Erzbistum Gnesen und starb 1002 mit 21 Jahren. Heinrich II. gründete 1007 Bamberg; mit ihm und Kunigunde – beide später heiliggesprochen – endete 1024 die Dynastie.",
  },
  takeaways: [
    "Otto III. träumte von einer Erneuerung des Römischen Reiches.",
    "Im Jahr 1000 reiste er nach Gnesen und förderte das polnische Erzbistum.",
    "Er starb 1002 mit nur 21 Jahren.",
    "Heinrich II. gründete 1007 das Bistum Bamberg.",
    "Mit Heinrich II. und Kunigunde endete 1024 die Dynastie der Ottonen.",
  ],
  glossary: [
    { term: "Gnesen", text: "Ort der Reise Ottos III. im Jahr 1000; Förderung des polnischen Erzbistums." },
    { term: "Bamberg", text: "Bistum, 1007 von Heinrich II. gegründet; sein Lieblingsort." },
    { term: "Kunigunde", text: "Frau Heinrichs II.; beide wurden später heiliggesprochen." },
    { term: "1024", text: "Todesjahr Heinrichs II. und Ende der ottonischen Dynastie." },
    { term: "Rom-Idee", text: "Ottos III. Traum von der Erneuerung des Römischen Reiches." },
    { term: "Salier", text: "Dynastie ab Konrad II. nach dem Ottonenende 1024." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/otto-iii-heinrich-ii/hero.jpg",
      alt: "Otto III. mit Vision der Erneuerung Roms unter klassischen Ruinen",
      width: 1200,
      height: 675,
      caption: "Späte Ottonen: Rom-Idee, Gnesen, Bamberg – Ende 1024.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach der Regentschaft [Theophanus](/spiel/epoche/epoche-02/artikel/theophanu) regiert **Otto III.** selbst – kurz, intensiv, rombezogen. Sein Nachfolger **Heinrich II.** schließt die Ottonenzeit mit Bamberg und Heiligsprechung ab.",
    },
    {
      type: "p",
      text: "Artikel der Folge 2 in der [Saison Heiliges Römisches Reich](/spiel/epoche/epoche-02). Danach beginnen die **Salier**.",
    },
    {
      type: "p",
      text: "Merkspruch: Rom-Idee – **Gnesen 1000** – Tod **1002** – **Bamberg 1007** – Dynastieende **1024**.",
    },
    {
      type: "p",
      text: "Zwei Herrscher, ein Abschnitt: Ottos kurze Kaiserzeit und Heinrichs frommer Abschluss – dann Wahl Konrads II.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Späte Ottonen" },
    {
      type: "table",
      caption: "Zwei Herrscher, ein Dynastieende",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Otto III.", "Rom-Idee; Gnesen 1000; Tod 1002 (21 Jahre)"],
        ["Heinrich II.", "Bistum Bamberg 1007"],
        ["Gemahlin", "Kunigunde"],
        ["Dynastieende", "1024"],
        ["Heiligsprechung", "Heinrich II. und Kunigunde"],
        ["Nachfolge", "Salier (Konrad II.)"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: Gnesen ≠ Bamberg; 1000 ≠ 1007; Ottonenende = **1024**, nicht 1002 (das ist nur Ottos Tod).",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Otto: Rom-Idee, Gnesen 1000, Tod 1002. Heinrich: Bamberg 1007, Kunigunde, Ende 1024.",
    },
    { type: "h2", id: "otto-iii", text: "Otto III.: Erneuerung Roms" },
    {
      type: "p",
      text: "Otto III. träumte von einer **Erneuerung des Römischen Reiches**. Hof und Politik richteten sich stark auf Rom – ambitioniert, symbolisch, kurzlebig.",
    },
    {
      type: "p",
      text: "Er stirbt **1002** mit nur **21 Jahren**. Die große Idee endet abrupt; die Nachfolge muss neu geordnet werden.",
    },
    {
      type: "p",
      text: "Quiz: Traum = **Erneuerung des Römischen Reiches**; Tod = **1002**, Alter **21**.",
    },
    { type: "h2", id: "gnesen", text: "1000: Reise nach Gnesen" },
    {
      type: "figure",
      src: "/articles/otto-iii-heinrich-ii/gnesen.jpg",
      alt: "Reise Ottos III. nach Gnesen im Jahr 1000 zur Förderung des Erzbistums",
      width: 1200,
      height: 675,
      caption: "1000 Gnesen: Förderung des polnischen Erzbistums.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Im Jahr **1000** reist Otto III. nach **Gnesen** und fördert die Gründung des **polnischen Erzbistums**. Das zeigt ottonische Ostpolitik und kirchliche Strukturierung jenseits der Elbe.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Ziel der Reise = **Gnesen**, Jahr = **1000**, Folge = Förderung des Erzbistums – nicht Jerusalem, nicht Paris.",
    },
    { type: "h2", id: "heinrich-ii", text: "Heinrich II. und Kunigunde" },
    {
      type: "p",
      text: "**Heinrich II.** folgt 1002. Seine Frau heißt **Kunigunde**. Beide werden später **heiliggesprochen** – eine seltene Doppelheiligkeit eines Kaiserpaars.",
    },
    {
      type: "p",
      text: "Weinfurter (1999) und die Überlieferung in Bamberg prägen das Bild eines frommen, kirchennahen Herrschers am Ende der Ottonen.",
    },
    {
      type: "p",
      text: "Quiz: Gemahlin = **Kunigunde**; beide **heiliggesprochen**.",
    },
    { type: "h2", id: "bamberg", text: "1007: Bistum Bamberg" },
    {
      type: "figure",
      src: "/articles/otto-iii-heinrich-ii/bamberg.jpg",
      alt: "Heinrich II. und Kunigunde gründen das Bistum Bamberg 1007",
      width: 1200,
      height: 675,
      caption: "1007 Bamberg: Heinrichs Lieblingsort und Bistumsgründung.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1007** gründet Heinrich II. das **Bistum Bamberg** – sein Lieblingsort. Bamberg wird geistliches und politisches Zentrum seiner Herrschaft.",
    },
    {
      type: "callout",
      title: "Bamberg merken",
      text: "Nicht Speyer (Salier), nicht Magdeburg (Otto I.) – Heinrichs Gründung ist Bamberg 1007.",
    },
    {
      type: "p",
      text: "Quiz: Bistum **Bamberg**, Jahr **1007**.",
    },
    { type: "h2", id: "ende", text: "1024: Ende der Ottonen" },
    {
      type: "figure",
      src: "/articles/otto-iii-heinrich-ii/ende.jpg",
      alt: "Tod Heinrichs II. 1024 und Übergang zur Wahl der Salier",
      width: 1200,
      height: 675,
      caption: "1024: Ende der Ottonen – die Salier folgen mit Konrad II.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Mit dem Tod Heinrichs II. **1024** endet die Dynastie der Ottonen. Die Großen wählen als Nächstes den Franken **Konrad II.** – den ersten Salier.",
    },
    {
      type: "p",
      text: "Drei Punkte: Gnesen **1000** – Bamberg **1007** – Dynastieende **1024**. Dann: Wissen beweisen.",
    },
    { type: "h2", id: "weiter", text: "Ausblick auf die Salier" },
    {
      type: "p",
      text: "Folge 3 führt nach Speyer: Dom, Grablege, Heinrich III. und die Kirchenreform – [Salier und Speyer](/spiel/epoche/epoche-02/artikel/salier-speyer).",
    },
    {
      type: "callout",
      title: "Weiter",
      text: "Nach den Ottonen: die Salier. Bamberg bleibt Heinrichs Marke; Speyer wird die der Salier.",
    },
  ],
  faq: [
    { q: "Wohin reiste Otto III. im Jahr 1000?", a: "Nach Gnesen; er förderte das Erzbistum." },
    { q: "Wann starb Otto III.?", a: "1002, mit 21 Jahren." },
    { q: "Welches Bistum gründete Heinrich II. 1007?", a: "Bamberg." },
    { q: "Wie hieß die Frau Heinrichs II.?", a: "Kunigunde." },
    { q: "Wann endete die Dynastie der Ottonen?", a: "1024 mit dem Tod Heinrichs II." },
    { q: "Wovon träumte Otto III.?", a: "Von einer Erneuerung des Römischen Reiches." },
    { q: "Wer folgte dynastisch nach den Ottonen?", a: "Die Salier mit Konrad II." },
    { q: "Was verbindet Heinrich II. und Kunigunde?", a: "Beide wurden heiliggesprochen." },
  ],
  sources: [
    "Staatsbibliothek Bamberg",
    "Weinfurter, S.: Heinrich II., 1999",
    "Deutsche Eroberung Lexikon: Saison 02 / Folge 2",
  ],
  questions: [
    q("Wohin reiste Otto III. im Jahr 1000?", ["Nach Gnesen", "Nach Jerusalem", "Nach Paris", "Nach London"], 0, "Er förderte die Gründung des Erzbistums Gnesen."),
    q("Wovon träumte Otto III.?", ["Von der Hanse", "Von einer Erneuerung des Römischen Reiches", "Von Amerika", "Von der Reformation"], 1, "Rom-Idee der späten Ottonen."),
    q("Wann starb Otto III.?", ["991", "1000", "1002", "1024"], 2, "Mit nur 21 Jahren."),
    q("Welches Bistum gründete Heinrich II. 1007?", ["Bamberg", "Würzburg", "Passau", "Speyer"], 0, "Bamberg wurde sein Lieblingsort."),
    q("Wie hieß die Frau Heinrichs II.?", ["Mathilde", "Kunigunde", "Adelheid", "Gisela"], 1, "Beide wurden später heiliggesprochen."),
    q("Wann endete die Dynastie der Ottonen?", ["973", "1002", "1024", "1056"], 2, "Mit dem Tod Heinrichs II."),
    q("Was verbindet Heinrich II. und Kunigunde besonders?", ["Beide wurden heiliggesprochen", "Beide gründeten die Hanse", "Beide waren Salier", "Beide fielen bei Legnano"], 0, "Kaiserpaar mit Doppelheiligkeit."),
    q("Wer folgte dynastisch nach dem Ende der Ottonen?", ["Die Merowinger", "Die Salier", "Die Staufer", "Die Habsburger"], 1, "Ab 1024 mit Konrad II."),
  ],
  body: [
    "Otto III. träumte von einer Erneuerung des Römischen Reiches. Im Jahr 1000 reiste er nach Gnesen und förderte die Gründung des polnischen Erzbistums. Er starb 1002 mit nur 21 Jahren.",
    "Sein Nachfolger Heinrich II. gründete 1007 das Bistum Bamberg. Mit ihm und seiner Frau Kunigunde – beide später heiliggesprochen – endete 1024 die Dynastie der Ottonen.",
  ],
};
