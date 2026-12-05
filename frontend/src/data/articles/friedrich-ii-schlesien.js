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
    image: "/articles/friedrich-ii-schlesien/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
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
      type: "figure",
      src: "/articles/friedrich-ii-schlesien/hero.jpg",
      alt: "Friedrich II. und Schlesien: Schlesische Kriege, Maria Theresia und aufgeklärter Absolutismus",
      width: 1200,
      height: 675,
      caption: "1740–1756 – Krieg und Reform von oben.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1740** stirbt der Soldatenkönig **Friedrich Wilhelm I.**, **Friedrich II.** übernimmt – und greift sofort nach dem reichen **Schlesien**. Die nächsten Jahre entscheiden über Preußens Rang in Europa.",
    },
    {
      type: "p",
      text: "Folge 4 der [Saison Absolutismus & Aufstieg Preußens](/spiel/epoche/epoche-05), nach [König in Preußen](/spiel/epoche/epoche-05/artikel/koenig-in-preussen) und dem [Soldatenkönig](/spiel/epoche/epoche-05/artikel/soldatenkoenig). Vertiefung: [Sanssouci](/spiel/epoche/epoche-05/artikel/sanssouci).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Clark, C.: Preußen. Aufstieg und Niedergang (2007)** und **Kunisch, J.: Friedrich der Große (2004)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **1740 Thron** – **Erster Schlesischer Krieg 1740–1742** – **Zweiter 1744–1745** – **Frieden von Dresden 1745** – **Maria Theresia** – **aufgeklärter Absolutismus**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Friedrich II.** (1740–1786) ≠ **Friedrich Wilhelm I.** (Soldatenkönig 1713–1740) ≠ **Friedrich I.** (Krönung 1701) ≠ der **Staufer Friedrich II.** der Hohenstaufen.",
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
      text: "**Schlesien** brachte Steuern, Manufakturen und strategische Lage zwischen Böhmen und Preußen – deshalb der hohe militärische und politische Einsatz Friedrichs II.",
    },
    {
      type: "p",
      text: "Quiz: Wann wurde Friedrich II. König? → **1740** – nicht 1701 (Friedrich I. als König), nicht 1713 (Soldatenkönig), nicht 1756 (Beginn Siebenjähriger Krieg).",
    },
    {
      type: "p",
      text: "Quiz: Welche Provinz stand im Mittelpunkt? → **Schlesien** – nicht Bayern allein, nicht nur Sachsen, nicht Ostfriesland.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: 1740 König · Schlesien 1740–1745 · Dresden 1745 · Maria Theresia und aufgeklärter Absolutismus.",
    },
    {
      type: "p",
      text: "Die **Pragmatische Sanktion** Kaiser Karls VI. sollte die Thronfolge **Maria Theresias** absichern. Friedrich II. nutzte die Schwäche nach Karls Tod **1740** – nicht um sie abzuschaffen, sondern um Territorium zu gewinnen.",
    },
    { type: "h2", id: "erster-krieg", text: "Erster Schlesischer Krieg 1740–1742" },
    {
      type: "figure",
      src: "/articles/friedrich-ii-schlesien/erster-krieg.jpg",
      alt: "Erster Schlesischer Krieg 1740–1742: Friedrich II. und die Eroberung Schlesiens",
      width: 1200,
      height: 675,
      caption: "1740–1742 – Besetzung der habsburgischen Provinz.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Nach dem Tod Kaiser **Karls VI.** beanspruchte **Maria Theresia** das Habsburgererbe. Friedrich II. nutzte die Lage und besetzte **Schlesien** noch **1740**.",
    },
    {
      type: "p",
      text: "Im **Ersten Schlesischen Krieg (1740–1742)** setzte sich Preußen durch. Der **Vorfrieden von Breslau** und der **Frieden von Berlin 1742** sicherten zunächst den preußischen Besitz.",
    },
    {
      type: "p",
      text: "Quiz: „Wann Erster Schlesischer Krieg?“ → **1740–1742** – nicht 1756–1763 (Siebenjähriger Krieg), nicht 1648 (Westfalen), nicht 1744–1745 (Zweiter Schlesischer Krieg).",
    },
    {
      type: "p",
      text: "Militärisch gehören zu dieser Phase Feldzüge wie **Mollwitz** (**1741**): Friedrich lernte unter Feuer – sein Ruf als Feldmarschall wuchs erst mit den nächsten Jahren.",
    },
    {
      type: "p",
      text: "Österreich kämpfte gleichzeitig gegen mehrere Gegner im **Österreichischen Erbfolgekrieg**; Preußen nutzte die Mehrfrontenlage. Das erklärt, warum Friedrichs Eroberung nicht sofort zum langen Großkrieg führte.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Berlin 1742** beendet den Ersten Schlesischen Krieg – **Dresden 1745** den Zweiten. Beide bestätigen Schlesien, aber andere Jahreszahlen.",
    },
    { type: "h2", id: "zweiter-krieg", text: "Zweiter Schlesischer Krieg und Dresden" },
    {
      type: "figure",
      src: "/articles/friedrich-ii-schlesien/zweiter-krieg.jpg",
      alt: "Zweiter Schlesischer Krieg 1744–1745 und Frieden von Dresden",
      width: 1200,
      height: 675,
      caption: "1744–1745 – Verteidigung und Frieden von Dresden.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Maria Theresia** versuchte, Schlesien zurückzugewinnen. Im **Zweiten Schlesischen Krieg (1744–1745)** verteidigte Friedrich die Provinz.",
    },
    {
      type: "p",
      text: "Der **Frieden von Dresden 1745** bestätigte Preußens Besitz von Schlesien – **vorläufig**, weil der endgültige europäische Rang erst nach dem **Siebenjährigen Krieg (1756–1763)** und **Hubertusburg** feststand.",
    },
    {
      type: "p",
      text: "Quiz: „Welcher Frieden 1745?“ → **Frieden von Dresden** – nicht Westfälischer Friede (1648), nicht Hubertusburg (1763), nicht Augsburger Religionsfriede (1555).",
    },
    {
      type: "p",
      text: "Quiz: „Wann Zweiter Schlesischer Krieg?“ → **1744–1745** – direkt nach dem Ersten, nicht identisch mit 1740–1742.",
    },
    {
      type: "p",
      text: "Gegenspielerin bleibt **Maria Theresia**: Sie verteidigte das habsburgische Erbe und verbündete sich wiederholt mit Frankreich – eine Konstellation, die **1756** im Siebenjährigen Krieg eskaliert.",
    },
    {
      type: "callout",
      title: "Zwei Daten",
      text: "**1742 Berlin** (Erster Krieg) und **1745 Dresden** (Zweiter Krieg) – beide sichern Schlesien für Preußen vor dem großen Test ab 1756.",
    },
    { type: "h2", id: "aufklaerung", text: "Aufgeklärter Absolutismus" },
    {
      type: "figure",
      src: "/articles/friedrich-ii-schlesien/aufklaerung.jpg",
      alt: "Aufgeklärter Absolutismus unter Friedrich II.: Reformen vom König als erstem Diener des Staates",
      width: 1200,
      height: 675,
      caption: "Reform von oben – ohne Parlament.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Friedrich II. gilt als Vertreter des **aufgeklärten Absolutismus**: Er förderte Rechtspflege, Wirtschaft und Wissenschaften, blieb aber **Alleinherrscher**. Berühmt ist die Formel vom König als **„erstem Diener des Staates“**.",
    },
    {
      type: "p",
      text: "Das bedeutet: Toleranz und Verwaltungsreformen **von oben** – keine Abschaffung der Monarchie, keine demokratische Souveränität wie später in der Revolution.",
    },
    {
      type: "p",
      text: "Quiz: „Was kennzeichnet aufgeklärten Absolutismus?“ → **Reformen von oben bei bleibender Alleinherrschaft** – nicht „nur Demokratie“, nicht „Abschaffung der Monarchie“.",
    },
    {
      type: "p",
      text: "Schloss [Sanssouci](/spiel/epoche/epoche-05/artikel/sanssouci) in Potsdam wurde Symbol seiner Hofkultur und Selbstinszenierung – Krieg um Schlesien und Musenkultur gehören zum selben Herrscherbild.",
    },
    {
      type: "p",
      text: "Die **Allgemeine Landordnung für die preußischen Staaten** und Maßnahmen zur Juden- und Mennoniten-Politik zeigen: Friedrich dachte in Kategorien von Staatsnutzen und Aufklärung – gleichzeitig hielt er an Standesherrschaft und Zensur fest.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Aufgeklärter Absolutismus = **König regiert allein**, aber mit **Vernunft und Reform**. Joseph II. in Wien ist der häufigste Vergleichspartner im Unterricht.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Ab **1756** steht Preußen im **Siebenjährigen Krieg**. Folge 5 prüft Großmachtstatus und den [Frieden von Hubertusburg](/spiel/epoche/epoche-05/artikel/siebenjaehriger-krieg).",
    },
    {
      type: "p",
      text: "Ohne die Schlesischen Kriege wäre Hubertusburg nicht der gleiche Prüfstein: **Schlesien** war der Streitkern, den Maria Theresia nie ganz aufgegeben hatte.",
    },
    {
      type: "p",
      text: "Drei Punkte: **1740–1742 Eroberung** – **1745 Dresden** – **aufgeklärter Absolutismus** und [Sanssouci](/spiel/epoche/epoche-05/artikel/sanssouci). Dann: Wissen beweisen.",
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