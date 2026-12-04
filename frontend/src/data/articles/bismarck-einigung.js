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
    image: "/articles/bismarck-einigung/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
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
      type: "p",
      text: "Nach dem Scheitern von **1848** kommt die Einheit nicht aus der Paulskirche – sondern durch **Krieg** und preußische Machtpolitik unter **Otto von Bismarck**.",
    },
    {
      type: "p",
      text: "Folge 5 der [Saison Napoleon & Deutsche Einigung](/spiel/epoche/epoche-06).",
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
      text: "Bismarcks berühmte Formel von „Blut und Eisen“ (1862) stand für die Durchsetzung preußischer Interessen mit Militär statt nur mit Reden.",
    },
    { type: "h2", id: "daenemark", text: "Deutsch-Dänischer Krieg 1864" },
    {
      type: "p",
      text: "**1864** führten Preußen und Österreich Krieg gegen **Dänemark** um **Schleswig** und **Holstein**. Dänemark unterlag.",
    },
    {
      type: "p",
      text: "Die Herzogtümer kamen unter gemeinsame Verwaltung – und wurden zum Streitpunkt zwischen Preußen und Österreich.",
    },
    { type: "h2", id: "koeniggraetz", text: "Königgrätz 1866" },
    {
      type: "p",
      text: "Im **Deutschen Krieg 1866** besiegte Preußen Österreich entscheidend bei **Königgrätz** (3. Juli **1866**). Der **Deutsche Bund** endete.",
    },
    {
      type: "p",
      text: "Österreich schied aus der deutschen Frage aus. Preußen gründete den **Norddeutschen Bund** (1867) und annektierte mehrere Gegnerstaaten.",
    },
    { type: "h2", id: "sedan", text: "Sedan 1870" },
    {
      type: "p",
      text: "Der **Deutsch-Französische Krieg** begann **1870**. Bei **Sedan** (1./2. September) kapitulierte die Armee **Napoleons III.**; er geriet in Gefangenschaft.",
    },
    {
      type: "p",
      text: "Die süddeutschen Staaten schlossen sich dem Krieg und bald dem werdenden Reich an. Die Kaiserproklamation folgte im Januar **1871**.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Folge 6: **Kaiserreich gegründet** – Proklamation in Versailles, Verfassungsskizze, kleindeutsche Lösung.",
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
