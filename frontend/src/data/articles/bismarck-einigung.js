import { q } from "@/data/helpers";

/** SEO long-form article: Bismarcks Einigungskriege (Saison 06 / Folge 5) */
export const ARTICLE_BISMARCK_EINIGUNG = {
  id: "bismarck-einigung",
  episode: "e06-5",
  parent: null,
  title: "Bismarcks Einigungskriege",
  headline: "1864–1871: Deutsch-Dänisch, Königgrätz, Sedan – Einigung von oben",
  summary:
    "Unter Otto von Bismarck führte Preußen drei Kriege zur kleindeutschen Einigung: 1864 gegen Dänemark, 1866 gegen Österreich (Königgrätz) und 1870/71 gegen Frankreich (Sedan). 1871 folgte die Reichsgründung.",
  seo: {
    title: "Bismarcks Einigungskriege 1864–1871 | Deutsche Eroberung",
    description:
      "Deutsch-Dänischer Krieg 1864, Königgrätz 1866, Sedan 1870 und Weg zur Reichsgründung 1871 – Kernfakten zu Bismarck.",
    image: "/articles/bismarck-einigung/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wie einigte Bismarck Deutschland?",
    text:
      "Als preußischer Ministerpräsident nutzte Bismarck Kriege zur Machtverschiebung: 1864 gegen Dänemark um Schleswig-Holstein, 1866 Sieg über Österreich bei Königgrätz, 1870/71 Krieg gegen Frankreich mit Sieg bei Sedan. Die kleindeutsche Reichsgründung folgte 1871.",
  },
  takeaways: [
    "Bismarck: preußischer Ministerpräsident ab 1862.",
    "1864: Deutsch-Dänischer Krieg um Schleswig-Holstein.",
    "1866: Königgrätz – Sieg über Österreich; Ende des Deutschen Bundes.",
    "1870: Sedan – Sieg über Frankreich; Weg zur Kaiserproklamation.",
    "Einigung „von oben“ unter preußischer Führung (kleindeutsch).",
  ],
  glossary: [
    { term: "Bismarck", text: "Otto von Bismarck; preußischer Ministerpräsident, später Reichskanzler." },
    { term: "Königgrätz", text: "Schlacht vom 3. Juli 1866; Entscheidung gegen Österreich." },
    { term: "Sedan", text: "Schlacht vom 1./2. September 1870; Kapitulation Napoleons III." },
    { term: "Norddeutscher Bund", text: "1867–1870/71; preußisch geführter Bund nach 1866." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/bismarck-einigung/hero.jpg",
      alt: "Bismarcks Einigungskriege 1864–1871: Dänemark, Königgrätz, Sedan",
      width: 1200,
      height: 675,
      caption: "Einigung von oben – drei Kriege, ein Reich.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach dem Scheitern von **1848** kommt die Einheit nicht aus der [Paulskirche](/spiel/epoche/epoche-06/artikel/paulskirche) – sondern durch **Krieg** und preußische Machtpolitik unter **Otto von Bismarck**.",
    },
    {
      type: "p",
      text: "Folge 5 der [Saison Napoleon & Deutsche Einigung](/spiel/epoche/epoche-06). Abschluss der Saison: [Reichsgründung 1871](/spiel/epoche/epoche-06/artikel/reichsgruendung-1871).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Clark, C.: Preußen. Aufstieg und Niedergang (2007)** und **Nipperdey, T.: Deutsche Geschichte 1866–1918, Bd. 2 (1992)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **1862 Bismarck** – **1864 Dänemark** – **3. Juli 1866 Königgrätz** – **Norddeutscher Bund 1867** – **Sedan 1870** – **kleindeutsch**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Bismarck (1862–1890 als Kanzler)** ≠ **Metternich (Restauration)** ≠ **Blücher (Befreiungskriege)** ≠ **Friedrich Wilhelm IV. (lehnte Krone 1849)**.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Einigungskriege" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Akteur", "Otto von Bismarck (ab 1862)"],
        ["1864", "Krieg gegen Dänemark"],
        ["1866", "Königgrätz gegen Österreich"],
        ["1870", "Sedan gegen Frankreich"],
        ["Ergebnis", "Weg zur Reichsgründung 1871"],
        ["Lösung", "kleindeutsch (ohne Österreich)"],
      ],
    },
    {
      type: "p",
      text: "Bismarcks berühmte Formel von **„Blut und Eisen“** (Rede **1862**) stand für die Durchsetzung preußischer Interessen mit **Militär** statt nur mit Reden – nicht für blinden Krieg um des Krieges willen.",
    },
    {
      type: "p",
      text: "Quiz: Ministerpräsident ab? → **1862** – berufen durch König **Wilhelm I.** von Preußen.",
    },
    {
      type: "p",
      text: "Quiz: Einigungslösung? → **kleindeutsch ohne Österreich** – nicht großdeutsch mit Wien.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **1862 Bismarck** · **1864 / 1866 / 1870 Kriege** · **Norddeutscher Bund** · **kleindeutsch**.",
    },
    { type: "h2", id: "daenemark", text: "Deutsch-Dänischer Krieg 1864" },
    {
      type: "figure",
      src: "/articles/bismarck-einigung/daenemark.jpg",
      alt: "Deutsch-Dänischer Krieg 1864: Schleswig und Holstein",
      width: 1200,
      height: 675,
      caption: "1864 – gemeinsamer Krieg, späterer Streit mit Österreich.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1864** führten **Preußen und Österreich** gemeinsam Krieg gegen **Dänemark** um **Schleswig** und **Holstein**. Dänemark unterlag.",
    },
    {
      type: "p",
      text: "Die Herzogtümer kamen unter **gemeinsame Verwaltung** – und wurden zum **Streitpunkt** zwischen Preußen und Österreich, der 1866 ausgetragen wurde.",
    },
    {
      type: "p",
      text: "Quiz: Wann Deutsch-Dänischer Krieg? → **1864** – nicht 1848, nicht 1870 allein für diese Frage.",
    },
    {
      type: "p",
      text: "Quiz: Worum ging es territorial? → **Schleswig und Holstein** – Grenz- und Nationalitätenfrage am deutsch-dänischen Übergang.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**1864 gemeinsam mit Österreich** ≠ **1866 Krieg gegen Österreich** – Bismarck spielte die Mächte gegeneinander.",
    },
    { type: "h2", id: "koeniggraetz", text: "Königgrätz 1866" },
    {
      type: "figure",
      src: "/articles/bismarck-einigung/koeniggraetz.jpg",
      alt: "Schlacht bei Königgrätz 3. Juli 1866: Preußen gegen Österreich",
      width: 1200,
      height: 675,
      caption: "3. Juli 1866 – Ende des Deutschen Bundes.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Im **Deutschen Krieg 1866** besiegte Preußen Österreich entscheidend bei **Königgrätz** (3. Juli **1866**, heute Sadowa). Der **Deutsche Bund** endete.",
    },
    {
      type: "p",
      text: "**Österreich** schied aus der deutschen Frage aus. Preußen gründete den **Norddeutschen Bund** (**1867**) und annektierte mehrere Gegnerstaaten.",
    },
    {
      type: "p",
      text: "Quiz: Datum Königgrätz? → **3. Juli 1866** – nicht 1813, nicht 1849, nicht 18. Januar 1871.",
    },
    {
      type: "p",
      text: "Quiz: Was endete 1866? → **Der Deutsche Bund** – nicht das spätere Kaiserreich (das kommt 1871).",
    },
    {
      type: "p",
      text: "Quiz: Was gründete Preußen 1867? → **Norddeutscher Bund** – Vorstufe des Reichs.",
    },
    {
      type: "callout",
      title: "Kleindeutsch entschieden",
      text: "Nach **1866** ist die **kleindeutsche Lösung** faktisch durch – Österreich gehört nicht mehr zur deutschen Einigung.",
    },
    { type: "h2", id: "sedan", text: "Sedan 1870" },
    {
      type: "figure",
      src: "/articles/bismarck-einigung/sedan.jpg",
      alt: "Schlacht bei Sedan September 1870: Deutsch-Französischer Krieg",
      width: 1200,
      height: 675,
      caption: "Sedan – Kapitulation Napoleons III., Weg zum Kaiserreich.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der **Deutsch-Französische Krieg** begann **1870**. Bei **Sedan** (1./2. September) kapitulierte die Armee **Napoleons III.**; er geriet in Gefangenschaft.",
    },
    {
      type: "p",
      text: "Die **süddeutschen Staaten** schlossen sich dem Krieg und bald dem werdenden Reich an. Die **Kaiserproklamation** folgte im Januar **1871** – siehe [Reichsgründung](/spiel/epoche/epoche-06/artikel/reichsgruendung-1871).",
    },
    {
      type: "p",
      text: "Quiz: Sedan? → **1./2. September 1870** – nicht 1864 oder 1866.",
    },
    {
      type: "p",
      text: "Quiz: „Blut und Eisen“? → **Machtpolitik mit Militär statt nur Reden** – Rede 1862, nicht Karlsbad 1819.",
    },
    {
      type: "p",
      text: "Bismarck nutzte den Frankreichkrieg auch, um **süddeutsche** Staaten (Bayern, Baden, Württemberg u. a.) an Preußen zu binden.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Folge 6: **[Kaiserreich gegründet](/spiel/epoche/epoche-06/artikel/reichsgruendung-1871)** – Proklamation in Versailles, Verfassungsskizze, kleindeutsche Lösung.",
    },
    {
      type: "p",
      text: "Drei Quiz-Punkte: **1864 – 1866 Königgrätz – 1870 Sedan**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann wurde Bismarck Ministerpräsident?", a: "1862." },
    { q: "Wann war Königgrätz?", a: "3. Juli 1866." },
    { q: "Wann war Sedan?", a: "1./2. September 1870." },
    { q: "Was war die kleindeutsche Lösung?", a: "Deutsche Einheit ohne Österreich unter preußischer Führung." },
  ],
  sources: [
    "Clark, C.: Preußen. Aufstieg und Niedergang, 2007",
    "Nipperdey, T.: Deutsche Geschichte 1866–1918, Bd. 2, 1992",
    "Deutsche Eroberung Lexikon: Saison 06 / Bismarcks Einigungskriege",
  ],
  questions: [
    q("Ab wann war Bismarck preußischer Ministerpräsident?", ["1848", "1862", "1871", "1815"], 1, "Berufungsjahr durch Wilhelm I."),
    q("Wann fand der Deutsch-Dänische Krieg statt?", ["1848", "1864", "1870", "1806"], 1, "Um Schleswig und Holstein."),
    q("Wann siegte Preußen bei Königgrätz?", ["1813", "1849", "3. Juli 1866", "18. Januar 1871"], 2, "Gegen Österreich."),
    q("Was endete nach dem Krieg von 1866?", ["Das Kaiserreich", "Der Deutsche Bund", "Nur die Hanse", "Nur der Rheinbund erneut"], 1, "Österreich schied aus der deutschen Frage aus."),
    q("Wann kapitulierte Napoleons III. Armee bei Sedan?", ["1864", "1866", "1./2. September 1870", "März 1848"], 2, "Deutsch-Französischer Krieg."),
    q("Welche Einigungslösung setzte sich durch?", ["großdeutsch mit Österreich", "kleindeutsch ohne Österreich", "Nur Rheinbund", "Nur Stadtstaatenbund"], 1, "Unter preußischer Führung."),
    q("Was gründete Preußen 1867 nach dem Sieg über Österreich?", ["Den Rheinbund", "Den Norddeutschen Bund", "Die EU", "Nur die Paulskirche erneut"], 1, "Vorstufe des Kaiserreichs."),
    q("Wofür steht Bismarcks Formel „Blut und Eisen“?", ["Nur für Teehandel", "Für Machtpolitik mit Militär statt nur Reden", "Nur für Zensur 1819", "Nur für Sanssouci"], 1, "Rede 1862."),
  ],
  body: [
    "Bismarck führte Preußen 1864, 1866 und 1870/71 in die Einigungskriege.",
    "Königgrätz und Sedan ebneten den Weg zur kleindeutschen Reichsgründung 1871.",
  ],
};