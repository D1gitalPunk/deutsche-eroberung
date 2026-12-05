import { q } from "@/data/helpers";

/** SEO long-form article: Das Wormser Konkordat (Saison 02 / Folge 4) */
export const ARTICLE_WORMSER_KONKORDAT = {
  id: "wormser-konkordat",
  episode: "e02-4",
  parent: null,
  title: "Das Wormser Konkordat (1122)",
  headline: "Wormser Konkordat 1122: Ring, Stab, Zepter – Ende des Investiturstreits",
  summary:
    "Heinrich V. und Papst Calixt II. einigten sich 1122 in Worms: Der Kaiser verzichtete auf die Investitur mit Ring und Stab, durfte Bischöfe aber mit dem Zepter in weltliche Rechte einsetzen. 1125 starben die Salier aus.",
  seo: {
    title: "Wormser Konkordat 1122: Kompromiss | Deutsche Eroberung",
    description:
      "Wormser Konkordat 1122 zwischen Heinrich V. und Calixt II.: Verzicht auf Ring und Stab, Zepter für weltliche Rechte – Ende des Investiturstreits und der Salier 1125.",
    image: "/articles/wormser-konkordat/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was regelte das Wormser Konkordat?",
    text:
      "1122 einigten sich Kaiser Heinrich V. und Papst Calixt II. in Worms: Der Kaiser verzichtete auf die Investitur mit Ring und Stab (geistliche Symbole), durfte Bischöfe aber mit dem Zepter in ihre weltlichen Rechte einsetzen. Damit endete der Investiturstreit nach rund 50 Jahren.",
  },
  takeaways: [
    "Das Wormser Konkordat von 1122 beendete den Investiturstreit.",
    "Parteien: Heinrich V. und Papst Calixt II.",
    "Der Kaiser verzichtete auf Investitur mit Ring und Stab.",
    "Mit dem Zepter durfte er Bischöfe in weltliche Rechte einsetzen.",
    "Mit Heinrich V. starben die Salier 1125 aus.",
  ],
  glossary: [
    { term: "Wormser Konkordat", text: "Vertrag 1122 zwischen Heinrich V. und Calixt II.; Kompromiss im Investiturstreit." },
    { term: "Ring und Stab", text: "Geistliche Investitursymbole; blieben der Kirche vorbehalten." },
    { term: "Zepter", text: "Symbol, mit dem der Kaiser Bischöfe in weltliche Rechte einsetzen durfte." },
    { term: "Calixt II.", text: "Papst, der 1122 mit Heinrich V. den Kompromiss schloss." },
    { term: "Heinrich V.", text: "Letzter Salierkaiser; Partner des Konkordats und Ende der Dynastie 1125." },
    { term: "1125", text: "Todesjahr Heinrichs V. und Aussterben der Salier." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/wormser-konkordat/hero.jpg",
      alt: "Wormser Konkordat 1122: Kaiser und Papst einigen sich über Ring, Stab und Zepter",
      width: 1200,
      height: 675,
      caption: "1122 Worms: Kompromiss nach rund 50 Jahren Investiturstreit.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach [Canossa](/spiel/epoche/epoche-02/artikel/canossa) und Jahrzehnten Streit folgt **1122** ein Kompromiss: das **Wormser Konkordat**. Geistlich und weltlich werden getrennt symbolisiert.",
    },
    {
      type: "p",
      text: "Artikel der Folge 4 in der [Saison Heiliges Römisches Reich](/spiel/epoche/epoche-02). Quellen: MGH Constitutiones I, Nr. 107–108.",
    },
    {
      type: "p",
      text: "Merkspruch: **1122 Worms** – **Calixt II.** / **Heinrich V.** – Ring/Stab Kirche – **Zepter** Kaiser – Salierende **1125**.",
    },
    {
      type: "p",
      text: "Canossa war Symbol und Buße. Worms ist Vertrag: Wer welche Symbole führt, entscheidet die Sphären.",
    },
    {
      type: "p",
      text: "Wer nur „Ende des Streits“ lernt und Ring, Stab und Zepter vertauscht, kennt das Datum – nicht den Kompromiss.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Wormser Konkordat" },
    {
      type: "table",
      caption: "Kompromiss auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Jahr", "1122"],
        ["Ort", "Worms"],
        ["Kaiser", "Heinrich V."],
        ["Papst", "Calixt II."],
        ["Kirche", "Ring und Stab"],
        ["Kaiser (weltlich)", "Zepter für weltliche Rechte"],
        ["Salierende", "1125"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: Calixt II. ≠ Gregor VII.; Heinrich V. ≠ Heinrich IV.; 1122 ≠ 1077.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Drei Säulen: Einigung 1122 · Ring/Stab der Kirche · Zepter dem Kaiser – plus Salierende 1125.",
    },
    { type: "h2", id: "kompromiss", text: "1122: Einigung in Worms" },
    {
      type: "p",
      text: "**Heinrich V.** und Papst **Calixt II.** einigen sich **1122** in **Worms**. Nach rund **50 Jahren** Streit endet der Investiturstreit vertraglich.",
    },
    {
      type: "p",
      text: "Quiz: Vertrag = **Wormser Konkordat**, Jahr = **1122**, Papst = **Calixt II.** (nicht Gregor VII.), Ort = **Worms**.",
    },
    {
      type: "p",
      text: "Der Kompromiss rettet beide Seiten Gesicht: Die Kirche behält die geistliche Investitur, der Kaiser behält Zugriff auf weltliche Rechte.",
    },
    { type: "h2", id: "ring-stab", text: "Ring und Stab der Kirche" },
    {
      type: "figure",
      src: "/articles/wormser-konkordat/ring-stab.jpg",
      alt: "Ring und Stab als geistliche Investitursymbole der Kirche nach 1122",
      width: 1200,
      height: 675,
      caption: "Ring und Stab bleiben der Kirche vorbehalten.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Der Kaiser **verzichtet** auf die Investitur mit **Ring und Stab**. Diese Symbole bleiben der **Kirche** vorbehalten – Zeichen der geistlichen Amtsgewalt.",
    },
    {
      type: "p",
      text: "Quiz: Worauf verzichtet der Kaiser? Auf Investitur mit **Ring und Stab**.",
    },
    { type: "h2", id: "zepter", text: "Das Zepter für weltliche Rechte" },
    {
      type: "figure",
      src: "/articles/wormser-konkordat/zepter.jpg",
      alt: "Kaiser setzt Bischof mit dem Zepter in weltliche Rechte ein",
      width: 1200,
      height: 675,
      caption: "Zepter: königlicher Zugriff auf weltliche Rechte der Bischöfe.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der Kaiser darf Bischöfe mit dem **Zepter** in ihre **weltlichen Rechte** einsetzen. So bleibt ein königlicher Zugriff auf Land und Herrschaftsrechte – ohne die geistliche Investitur.",
    },
    {
      type: "callout",
      title: "Zwei Symbole, zwei Sphären",
      text: "Ring/Stab = geistlich (Kirche). Zepter = weltlich (Kaiser). Das ist der Kern des Kompromisses – und die Quiz-Falle, wenn jemand „Ring und Stab“ dem Kaiser zuordnet.",
    },
    {
      type: "p",
      text: "Quiz: Womit setzt der Kaiser ein? Mit dem **Zepter** – nicht Ring und Stab.",
    },
    { type: "h2", id: "salier-ende", text: "1125: Ende der Salier" },
    {
      type: "figure",
      src: "/articles/wormser-konkordat/salier-ende.jpg",
      alt: "Tod Heinrichs V. 1125 und Ende der salischen Dynastie",
      width: 1200,
      height: 675,
      caption: "1125: Mit Heinrich V. sterben die Salier aus.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Mit **Heinrich V.** sterben die **Salier 1125** aus. Die Dynastie, die mit Konrad II. und Speyer begann, endet – der Weg zu Staufern und Welfen öffnet sich.",
    },
    {
      type: "p",
      text: "Quiz: Salierende = **1125** – nicht 1122 (das ist das Konkordat).",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Folge 5: [Barbarossa](/spiel/epoche/epoche-02/artikel/barbarossa), Legnano, [Heinrich der Löwe](/spiel/epoche/epoche-02/artikel/heinrich-loewe).",
    },
    {
      type: "p",
      text: "Drei Punkte: **1122** – Zepter statt Ring/Stab – Salierende **1125**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Welcher Vertrag beendete 1122 den Investiturstreit?", a: "Das Wormser Konkordat." },
    { q: "Wer einigte sich 1122?", a: "Heinrich V. und Papst Calixt II." },
    { q: "Womit durfte der Kaiser Bischöfe in weltliche Rechte einsetzen?", a: "Mit dem Zepter." },
    { q: "Was blieb der Kirche vorbehalten?", a: "Ring und Stab." },
    { q: "Wann starben die Salier aus?", a: "1125 mit Heinrich V." },
    { q: "In welchem Ort wurde 1122 geschlossen?", a: "In Worms." },
    { q: "Welcher Papst schloss den Kompromiss?", a: "Calixt II." },
    { q: "Wer war der kaiserliche Partner?", a: "Heinrich V." },
  ],
  sources: [
    "MGH Constitutiones I, Nr. 107–108",
    "Deutsche Eroberung Lexikon: Saison 02 / Folge 4",
  ],
  questions: [
    q("Welcher Vertrag beendete 1122 den Investiturstreit?", ["Vertrag von Verdun", "Wormser Konkordat", "Goldene Bulle", "Westfälischer Friede"], 1, "Zwischen Heinrich V. und Calixt II."),
    q("Womit durfte der Kaiser Bischöfe nach 1122 in ihre weltlichen Rechte einsetzen?", ["Ring und Stab", "Zepter", "Schwert", "Krone"], 1, "Ring und Stab blieben der Kirche vorbehalten."),
    q("Welcher Papst schloss 1122 den Kompromiss?", ["Gregor VII.", "Calixt II.", "Leo III.", "Johannes XII."], 1, "Mit Heinrich V. in Worms."),
    q("Worauf verzichtete der Kaiser 1122?", ["Auf die Krone", "Auf die Investitur mit Ring und Stab", "Auf Italien", "Auf Speyer"], 1, "Geistliche Symbole der Kirche."),
    q("Wann starben die Salier aus?", ["1077", "1122", "1125", "1152"], 2, "Mit Heinrich V."),
    q("In welchem Ort wurde 1122 der Kompromiss geschlossen?", ["Canossa", "Worms", "Speyer", "Rom"], 1, "Wormser Konkordat."),
    q("Wer war der kaiserliche Partner des Konkordats?", ["Heinrich IV.", "Heinrich V.", "Friedrich I.", "Otto I."], 1, "Letzter Salierkaiser."),
    q("Was blieb Ring und Stab nach 1122?", ["Nur dem Kaiser", "Der Kirche vorbehalten", "Nur den Welfen", "Nur Byzanz"], 1, "Geistliche Investitur."),
  ],
  body: [
    "Heinrich V. und Papst Calixt II. einigten sich 1122 in Worms: Der Kaiser verzichtete auf die Investitur mit Ring und Stab, durfte Bischöfe aber mit dem Zepter in ihre weltlichen Rechte einsetzen.",
    "Mit Heinrich V. starben die Salier 1125 aus.",
  ],
};
