import { q } from "@/data/helpers";

/** SEO long-form article: Friedrich II. und Schlesien (Saison 05 / Folge 4) */
export const ARTICLE_FRIEDRICH_II_SCHLESIEN = {
  id: "friedrich-ii-schlesien",
  episode: "e05-4",
  parent: null,
  title: "Friedrich II. und Schlesien",
  headline: "1740–1756: Schlesische Kriege, Maria Theresia, aufgeklärter Absolutismus",
  summary:
    "Friedrich II. (ab 1740) eroberte im Ersten und Zweiten Schlesischen Krieg die österreichische Provinz Schlesien. Der Frieden von Dresden 1745 bestätigte den Besitz; zugleich galt Friedrich als Vertreter des aufgeklärten Absolutismus.",
  seo: {
    title: "Friedrich II. & Schlesien 1740–1756 | Deutsche Eroberung",
    description:
      "Erster und Zweiter Schlesischer Krieg, Frieden von Dresden 1745, Maria Theresia und aufgeklärter Absolutismus – Kernfakten.",
    image: "/articles/friedrich-ii-schlesien/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Warum kämpfte Friedrich II. um Schlesien?",
    text:
      "1740 nutzte Friedrich II. den Tod Kaiser Karls VI. und griff das habsburgische Schlesien an. Im Ersten (1740–1742) und Zweiten Schlesischen Krieg (1744–1745) behauptete Preußen die Provinz; der Frieden von Dresden 1745 bestätigte den Besitz vorläufig.",
  },
  takeaways: [
    "Friedrich II. wurde 1740 König in Preußen.",
    "Erster Schlesischer Krieg 1740–1742: Eroberung Schlesiens.",
    "Zweiter Schlesischer Krieg 1744–1745; Frieden von Dresden 1745.",
    "Gegenspielerin: Maria Theresia von Österreich.",
    "Aufgeklärter Absolutismus: Reformen „von oben“, König als „erster Diener des Staates“.",
  ],
  glossary: [
    { term: "Schlesische Kriege", text: "Kriege 1740–1742 und 1744–1745 um die Provinz Schlesien." },
    { term: "Maria Theresia", text: "Habsburgerin; verteidigte ihr Erbe gegen Friedrich II." },
    { term: "Frieden von Dresden", text: "1745; bestätigte Preußens Besitz von Schlesien vorläufig." },
    { term: "Aufgeklärter Absolutismus", text: "Herrschaft mit Reformen im Geist der Aufklärung, ohne die Alleinherrschaft aufzugeben." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "**1740** stirbt der Soldatenkönig, **Friedrich II.** übernimmt – und greift sofort nach dem reichen **Schlesien**. Die nächsten Jahre entscheiden über Preußens Rang in Europa.",
    },
    {
      type: "p",
      text: "Folge 4 der [Saison Absolutismus & Aufstieg Preußens](/spiel/epoche/epoche-05). Vertiefung: [Sanssouci](/spiel/epoche/epoche-05/artikel/sanssouci).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Friedrich II. und Schlesien" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Thronbesteigung", "1740"],
        ["1. Schlesischer Krieg", "1740–1742"],
        ["2. Schlesischer Krieg", "1744–1745"],
        ["Frieden", "Dresden 1745"],
        ["Gegnerin", "Maria Theresia"],
        ["Provinz", "Schlesien (wirtschaftlich wichtig)"],
      ],
    },
    {
      type: "p",
      text: "Schlesien brachte Steuern, Manufakturen und strategische Lage – deshalb der hohe Einsatz.",
    },
    { type: "h2", id: "erster-krieg", text: "Erster Schlesischer Krieg 1740–1742" },
    {
      type: "p",
      text: "Nach dem Tod Kaiser **Karls VI.** beanspruchte **Maria Theresia** das Habsburgererbe (Pragmatische Sanktion). Friedrich II. nutzte die Lage und besetzte **Schlesien**.",
    },
    {
      type: "p",
      text: "Im **Ersten Schlesischen Krieg (1740–1742)** setzte sich Preußen durch. Der Vorfrieden von Breslau und der Frieden von Berlin 1742 sicherten zunächst den Besitz.",
    },
    { type: "h2", id: "zweiter-krieg", text: "Zweiter Schlesischer Krieg und Dresden" },
    {
      type: "p",
      text: "Maria Theresia versuchte, Schlesien zurückzugewinnen. Im **Zweiten Schlesischen Krieg (1744–1745)** verteidigte Friedrich die Provinz.",
    },
    {
      type: "p",
      text: "Der **Frieden von Dresden 1745** bestätigte Preußens Besitz von Schlesien. Der endgültige Großmachtstatus folgte erst nach dem Siebenjährigen Krieg.",
    },
    { type: "h2", id: "aufklaerung", text: "Aufgeklärter Absolutismus" },
    {
      type: "p",
      text: "Friedrich II. gilt als Vertreter des **aufgeklärten Absolutismus**: Er förderte Rechtspflege, Wirtschaft und Wissenschaften, blieb aber Alleinherrscher. Berühmt ist die Formel vom König als **„erstem Diener des Staates“**.",
    },
    {
      type: "p",
      text: "Schloss [Sanssouci](/spiel/epoche/epoche-05/artikel/sanssouci) in Potsdam wurde Symbol seiner Hofkultur und Selbstinszenierung.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Ab **1756** steht Preußen im **Siebenjährigen Krieg**. Folge 5 prüft Großmachtstatus und den Frieden von Hubertusburg.",
    },
  ],
  faq: [
    { q: "Wann wurde Friedrich II. König?", a: "1740." },
    { q: "Wann war der Erste Schlesische Krieg?", a: "1740–1742." },
    { q: "Welcher Frieden bestätigte 1745 Schlesien?", a: "Der Frieden von Dresden." },
    { q: "Wer war die Gegenspielerin?", a: "Maria Theresia von Österreich." },
  ],
  sources: [
    "Clark, C.: Preußen. Aufstieg und Niedergang, 2007",
    "Kunisch, J.: Friedrich der Große, 2004",
    "Deutsche Eroberung Lexikon: Saison 05 / Friedrich II. und Schlesien",
  ],
  questions: [
    q("Wann wurde Friedrich II. König?", ["1701", "1713", "1740", "1756"], 2, "Tod des Soldatenkönigs."),
    q("Wann fand der Erste Schlesische Krieg statt?", ["1648–1650", "1740–1742", "1756–1763", "1813–1815"], 1, "Eroberung Schlesiens."),
    q("Wann war der Zweite Schlesische Krieg?", ["1740–1742", "1744–1745", "1756–1763", "1701–1713"], 1, "Verteidigung gegen Maria Theresia."),
    q("Welcher Frieden bestätigte 1745 Schlesien für Preußen?", ["Westfälischer Friede", "Frieden von Dresden", "Hubertusburg", "Augsburger Religionsfriede"], 1, "Vorläufige Sicherung des Besitzes."),
    q("Gegen wen kämpfte Friedrich um Schlesien?", ["Nur gegen Frankreich", "Gegen Maria Theresia / Österreich", "Nur gegen Schweden", "Nur gegen die Hanse"], 1, "Habsburgisches Erbe."),
    q("Was kennzeichnet aufgeklärten Absolutismus?", ["Abschaffung der Monarchie", "Reformen von oben bei bleibender Alleinherrschaft", "Nur Demokratie", "Nur Kirchenstaat"], 1, "König als „erster Diener des Staates“."),
    q("Welche Provinz eroberte Friedrich 1740ff.?", ["Bayern", "Schlesien", "Sachsen allein", "Nur Ostfriesland"], 1, "Wirtschaftlich und strategisch wichtig."),
    q("Welches Schloss steht für seine Hofkultur?", ["Versailles allein", "Sanssouci", "Speyerer Dom", "Wartburg"], 1, "Potsdam; Vertiefungsartikel."),
  ],
  body: [
    "Friedrich II. eroberte ab 1740 in den Schlesischen Kriegen die Provinz Schlesien von Österreich.",
    "Der Frieden von Dresden 1745 bestätigte den Besitz; Friedrich galt als Vertreter des aufgeklärten Absolutismus.",
  ],
};
