import { q } from "@/data/helpers";

/** SEO long-form article: Karl IV. und Prag (Saison 03 / Folge 2) */
export const ARTICLE_KARL_IV = {
  id: "karl-iv",
  episode: "e03-2",
  parent: null,
  title: "Karl IV. und Prag",
  headline: "Karl IV.: Luxemburger, Prag als Residenz und Universität 1348",
  summary:
    "Karl IV. aus dem Haus Luxemburg machte Prag zu seiner Residenz und gründete 1348 die erste Universität Mitteleuropas. Unter ihm entstanden die Prager Neustadt, die Karlsbrücke und die Burg Karlštejn für die Reichskleinodien.",
  seo: {
    title: "Karl IV. und Prag: Universität 1348 | Deutsche Eroberung",
    description:
      "Karl IV. aus dem Haus Luxemburg: Residenz Prag, Universitätsgründung 1348, Neustadt, Karlsbrücke und Karlštejn als Aufbewahrungsort der Reichskleinodien.",
    image: "/articles/karl-iv/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wer war Karl IV.?",
    text:
      "Karl IV. (König/Kaiser, u. a. 1346–1378) stammte aus dem Haus Luxemburg und war auch König von Böhmen. Er machte Prag zur Residenz, gründete 1348 die erste Universität Mitteleuropas und ließ Neustadt, Karlsbrücke und Karlštejn ausbauen bzw. errichten.",
  },
  takeaways: [
    "Karl IV. stammte aus dem Haus Luxemburg und war auch König von Böhmen.",
    "Er machte Prag zu seiner Residenz.",
    "1348 gründete er dort die erste Universität Mitteleuropas.",
    "Unter ihm entstanden die Prager Neustadt und die Karlsbrücke.",
    "Die Burg Karlštejn diente als Aufbewahrungsort der Reichskleinodien.",
  ],
  glossary: [
    { term: "Luxemburg", text: "Dynastie Karls IV.; er war auch König von Böhmen." },
    { term: "Prag", text: "Residenz Karls IV.; Zentrum seiner Herrschaft und Bautätigkeit." },
    { term: "Karlštejn", text: "Burg zur Aufbewahrung der Reichskleinodien." },
    { term: "Reichskleinodien", text: "Herrschaftszeichen des Reiches; unter Karl IV. auf Karlštejn verwahrt." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Nach den frühen Habsburgern prägt ein **Luxemburger** das 14. Jahrhundert: **Karl IV.** Er verbindet böhmische Königsherrschaft mit dem römisch-deutschen Königtum und baut **Prag** zur Residenz aus.",
    },
    {
      type: "p",
      text: "Folge 2 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03). Die Wahlordnung erklärt die [Goldene Bulle](/spiel/epoche/epoche-03/artikel/goldene-bulle).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Karl IV." },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Person", "Karl IV."],
        ["Haus", "Luxemburg"],
        ["Zeitrahmen (Folge)", "1346–1378"],
        ["Residenz", "Prag"],
        ["Universität", "Prag 1348 – erste in Mitteleuropa"],
        ["Bauten", "Neustadt, Karlsbrücke, Karlštejn"],
      ],
    },
    {
      type: "p",
      text: "Im Quiz: Haus = **Luxemburg**, nicht Habsburg, Wittelsbach oder Staufer. Er war auch **König von Böhmen**.",
    },
    { type: "h2", id: "prag", text: "Prag als Residenz" },
    {
      type: "p",
      text: "Karl macht **Prag** zu seiner Residenz. Die Stadt wird politisches und kulturelles Zentrum – nicht nur böhmische Königsstadt, sondern Bühne des Reiches.",
    },
    {
      type: "p",
      text: "Residenz heißt: Hof, Verwaltung, Repräsentation. Prag erhält unter Karl eine neue städtebauliche und symbolische Bedeutung.",
    },
    { type: "h2", id: "universitaet", text: "1348: Universität Prag" },
    {
      type: "p",
      text: "**1348** gründet Karl in Prag die **erste Universität Mitteleuropas**. Heidelberg (1386), Wien (1365) und andere folgen später – Prag steht am Anfang dieser Reihe im Osten Mitteleuropas.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Universität = **Prag**, Jahr = **1348**, Rang = **erste in Mitteleuropa**.",
    },
    { type: "h2", id: "bauten", text: "Neustadt, Karlsbrücke, Karlštejn" },
    {
      type: "p",
      text: "Unter Karl entstehen die **Prager Neustadt**, die **Karlsbrücke** und die Burg **Karlštejn**. Karlštejn dient als **Aufbewahrungsort der Reichskleinodien** – Herrschaftszeichen brauchen einen sicheren Ort.",
    },
    {
      type: "callout",
      title: "Drei Bau-Merker",
      text: "Neustadt = Stadtausbau, Karlsbrücke = Verbindung über die Moldau, Karlštejn = Reichskleinodien. Alle drei gehören zu Karls Prag-Programm.",
    },
    { type: "h2", id: "quellen", text: "Wie wir das wissen" },
    {
      type: "p",
      text: "Vertiefend u. a. **Seibt, F.: Karl IV. (2003)**. Urkunden, Bauzeugnisse und die spätere Erinnerung an Prag als Residenzstadt stützen die Kernfakten.",
    },
    {
      type: "p",
      text: "Für Spiel und Schule: Luxemburg, Prag, 1348, Bauten und Kleinodien – ohne Spekulation über Motive hinaus dem Stub und den Quest-Fakten.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Die [Goldene Bulle von 1356](/spiel/epoche/epoche-03/artikel/goldene-bulle) regelt die Königswahl durch sieben Kurfürsten. Später folgen Hanse, Pest und Universitäten im Reich.",
    },
    {
      type: "p",
      text: "Drei Punkte: Luxemburger in Prag; Universität 1348; Neustadt, Brücke, Karlštejn. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Aus welchem Haus stammte Karl IV.?", a: "Aus dem Haus Luxemburg; er war auch König von Böhmen." },
    { q: "Welche Universität gründete Karl IV. 1348?", a: "Die Universität Prag – die erste in Mitteleuropa." },
    { q: "Was war Prag unter Karl IV.?", a: "Seine Residenz." },
    { q: "Wozu diente die Burg Karlštejn?", a: "Als Aufbewahrungsort der Reichskleinodien." },
    { q: "Welche Bauten entstanden unter ihm in Prag?", a: "Unter anderem die Prager Neustadt und die Karlsbrücke." },
  ],
  sources: [
    "Seibt, F.: Karl IV., 2003",
    "Deutsche Eroberung Lexikon: Saison 03 / Folge 2",
  ],
  questions: [
    q("Aus welchem Haus stammte Karl IV.?", ["Habsburg", "Luxemburg", "Wittelsbach", "Staufer"], 1, "Er war auch König von Böhmen."),
    q("Welche Universität gründete Karl IV. 1348?", ["Heidelberg", "Wien", "Prag", "Köln"], 2, "Die erste Universität Mitteleuropas."),
    q("Was machte Karl IV. aus Prag?", ["Nur eine Festung", "Seine Residenz", "Ein Hansekontor", "Den Sitz des Papstes"], 1, "Zentrum seiner Herrschaft."),
    q("Wozu diente die Burg Karlštejn?", ["Als Universität", "Als Aufbewahrungsort der Reichskleinodien", "Als Hansetag", "Als Synagoge"], 1, "Herrschaftszeichen des Reiches."),
    q("Welche Brücke gehört zu Karls Prag?", ["Glienicker Brücke", "Karlsbrücke", "Kettenbrücke", "Rialto"], 1, "Unter ihm entstanden."),
    q("Was entstand unter Karl IV. in Prag zusätzlich?", ["Die Prager Neustadt", "Der Speyerer Dom", "Der Stalhof", "Das Reichskammergericht"], 0, "Stadtausbau unter Karl."),
    q("War Karl IV. auch König von Böhmen?", ["Nein", "Ja", "Nur von Frankreich", "Nur von Polen"], 1, "Doppelrolle Luxemburg/Böhmen."),
    q("Welches Gesetz von 1356 gehört in seine Zeit?", ["Wormser Konkordat", "Goldene Bulle", "Westfälischer Friede", "Augsburger Religionsfriede"], 1, "Vertiefung im Artikel Goldene Bulle."),
  ],
  body: [
    "Karl IV. aus dem Haus Luxemburg machte Prag zu seiner Residenz. 1348 gründete er dort die erste Universität Mitteleuropas.",
    "Unter ihm entstanden die Prager Neustadt, die Karlsbrücke und die Burg Karlštejn als Aufbewahrungsort der Reichskleinodien.",
  ],
};
