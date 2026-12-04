import { q } from "@/data/helpers";

/** SEO long-form article: Rudolf I. von Habsburg (Saison 03 / Folge 1) */
export const ARTICLE_RUDOLF = {
  id: "rudolf",
  episode: "e03-1",
  parent: null,
  title: "Rudolf I. von Habsburg",
  headline: "Rudolf I.: Wahl 1273, Marchfeld 1278 und der Grundstein Österreichs",
  summary:
    "1273 wählten die Fürsten den schwäbischen Grafen Rudolf von Habsburg zum König und beendeten damit das Interregnum. 1278 besiegte er Ottokar II. von Böhmen auf dem Marchfeld; Österreich und die Steiermark gingen an die Habsburger.",
  seo: {
    title: "Rudolf von Habsburg: 1273 & Marchfeld 1278 | Deutsche Eroberung",
    description:
      "Rudolf I. von Habsburg: Königswahl 1273, Ende des Interregnums, Sieg über Ottokar II. auf dem Marchfeld 1278 und der Gewinn Österreichs und der Steiermark.",
    image: "/articles/rudolf/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wer war Rudolf I. von Habsburg?",
    text:
      "Rudolf I. (König 1273–1291) war ein Graf aus dem Südwesten des Reiches (Aargau/Schwaben). 1273 zum König gewählt, beendete er das Interregnum, besiegte 1278 Ottokar II. von Böhmen auf dem Marchfeld und legte mit Österreich und der Steiermark den Grundstein der habsburgischen Macht.",
  },
  takeaways: [
    "1273 wurde Rudolf von Habsburg zum König gewählt – das Interregnum war damit beendet.",
    "Die Habsburger stammten ursprünglich aus dem Südwesten des Reiches (Aargau/Schwaben).",
    "Die Fürsten wählten ihn wohl auch, weil er ihnen nicht zu mächtig erschien.",
    "1278 besiegte er Ottokar II. von Böhmen in der Schlacht auf dem Marchfeld (bei Dürnkrut).",
    "Danach gingen Österreich und die Steiermark an die Habsburger.",
  ],
  glossary: [
    { term: "Interregnum", text: "Die königslose bzw. umstrittene Zeit nach dem Ende der Staufer bis zur Wahl Rudolfs 1273." },
    { term: "Habsburg", text: "Burg und Herkunftsraum im heutigen Schweizer Kanton Aargau; Namensgeber der Dynastie." },
    { term: "Marchfeld", text: "Schlachtort 1278 bei Dürnkrut; Rudolf besiegte dort Ottokar II. von Böhmen." },
    { term: "Ottokar II.", text: "König von Böhmen; Gegner Rudolfs auf dem Marchfeld, fiel in der Schlacht." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Nach dem Ende der Staufer zersplitterte das Reich. Die Zeit ohne allgemein anerkannten König nennt man **Interregnum**. **1273** wählen die Fürsten einen Ausweg: den schwäbischen Grafen **Rudolf von Habsburg**.",
    },
    {
      type: "p",
      text: "Dieser Artikel eröffnet Folge 1 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03): Wahl, Marchfeld, Österreich. Zur Rechtskultur derselben Epoche siehe den [Sachsenspiegel](/spiel/epoche/epoche-03/artikel/sachsenspiegel).",
    },
    {
      type: "p",
      text: "Leitfaden für Schule und Quiz: **1273** Wahl, **1278** Marchfeld gegen **Ottokar II.**, Gewinn von **Österreich** und der **Steiermark**.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Rudolf I." },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Person", "Rudolf I. von Habsburg"],
        ["König", "1273–1291"],
        ["Herkunft", "Südwesten des Reiches (Aargau/Schwaben)"],
        ["Wahlbedeutung", "Ende des Interregnums"],
        ["Schlacht", "Marchfeld 1278 gegen Ottokar II. von Böhmen"],
        ["Gebietserwerb", "Österreich und Steiermark"],
      ],
    },
    {
      type: "p",
      text: "Die Habsburg liegt im heutigen Schweizer Kanton **Aargau**. „Aus Österreich“ stammten die Habsburger damals noch nicht – Österreich gewannen sie erst nach dem Marchfeld.",
    },
    { type: "h2", id: "wahl-1273", text: "1273: Königswahl und Interregnum" },
    {
      type: "p",
      text: "**1273** wählen die Fürsten Rudolf zum König. Das **Interregnum** – die Zeit der Unsicherheit nach den Staufern – gilt damit als beendet. Rudolf erscheint den Wählern als Graf, nicht als übermächtiger Territorialfürst.",
    },
    {
      type: "p",
      text: "Warum gerade er? Die Quellen und die spätere Deutung betonen: Er schien den Fürsten **nicht zu mächtig**. Sie wollten ihre Rechte wahren. Reich und Machtfülle des Königs sollten nicht erneut zu Staufer-Größe anwachsen.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Jahr = **1273**, Herkunft = **Aargau/Schwaben**, Motiv der Wahl = **nicht zu mächtig**.",
    },
    { type: "h2", id: "marchfeld", text: "1278: Schlacht auf dem Marchfeld" },
    {
      type: "p",
      text: "**1278** trifft Rudolf auf **König Ottokar II. von Böhmen**. Schauplatz ist das **Marchfeld** bei Dürnkrut. Rudolf siegt; Ottokar fällt in der Schlacht.",
    },
    {
      type: "p",
      text: "Der Konflikt ging um Macht und Länder im Südosten. Ottokar hatte große Gebiete kontrolliert; Rudolf setzte königliche Ansprüche durch. Der Sieg entscheidet die Kräfteverteilung im Reich zugunsten der Habsburger.",
    },
    {
      type: "callout",
      title: "Gegner merken",
      text: "Marchfeld 1278 = Rudolf gegen Ottokar II. von Böhmen. Nicht mit späteren Habsburgerkriegen oder der Goldenen Bulle verwechseln.",
    },
    { type: "h2", id: "oesterreich", text: "Österreich und die Steiermark" },
    {
      type: "p",
      text: "Nach dem Sieg gehen **Österreich** und die **Steiermark** an die Habsburger. Das ist der **Grundstein** ihrer jahrhundertelangen Macht – weit über Rudolfs eigene Regierungszeit (bis 1291) hinaus.",
    },
    {
      type: "p",
      text: "Merke die Reihenfolge: zuerst Graf aus dem Südwesten, dann König, dann Landesherr in Österreich. Die Dynastie „wird“ österreichisch durch diesen Erwerb, nicht durch ihre Ursprungsburg.",
    },
    { type: "h2", id: "quellen", text: "Wie wir das wissen" },
    {
      type: "p",
      text: "Die Darstellung folgt dem Stub und den Quest-Fakten; vertiefend etwa **Krieger, K.-F.: Rudolf von Habsburg (2003)**. Urkunden, Chroniken und die spätere habsburgische Erinnerung ergänzen das Bild.",
    },
    {
      type: "p",
      text: "Für Spiel und Schule zählen die stabilen Kernfakten: Wahl 1273, Marchfeld 1278, Österreich/Steiermark – Kontroversen als Fußnote.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Zur Rechtskultur des 13. Jahrhunderts gehört der [Sachsenspiegel](/spiel/epoche/epoche-03/artikel/sachsenspiegel). In Folge 2 rücken [Karl IV.](/spiel/epoche/epoche-03/artikel/karl-iv) und die [Goldene Bulle](/spiel/epoche/epoche-03/artikel/goldene-bulle) in den Mittelpunkt.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – Wahl 1273, Ende des Interregnums. Zweitens – Marchfeld 1278 gegen Ottokar II. Drittens – Österreich und Steiermark an die Habsburger. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann wurde Rudolf von Habsburg zum König gewählt?", a: "1273; damit endete das Interregnum." },
    { q: "Woher stammten die Habsburger ursprünglich?", a: "Aus dem Südwesten des Reiches (Aargau/Schwaben)." },
    { q: "Gegen wen kämpfte Rudolf 1278 auf dem Marchfeld?", a: "Gegen Ottokar II. von Böhmen." },
    { q: "Welches Gebiet gewannen die Habsburger danach?", a: "Österreich und die Steiermark." },
    { q: "Warum wählten die Fürsten Rudolf wohl?", a: "Er schien ihnen nicht zu mächtig; sie wollten ihre Rechte wahren." },
    { q: "Bis wann regierte Rudolf als König?", a: "Bis 1291." },
  ],
  sources: [
    "Krieger, K.-F.: Rudolf von Habsburg, 2003",
    "Deutsche Eroberung Lexikon: Saison 03 / Folge 1",
  ],
  questions: [
    q("Wann wurde Rudolf von Habsburg zum König gewählt?", ["1250", "1273", "1291", "1356"], 1, "Das Interregnum war damit beendet."),
    q("Woher stammten die Habsburger ursprünglich?", ["Aus Österreich", "Aus dem Südwesten des Reiches (Aargau/Schwaben)", "Aus Böhmen", "Aus Sachsen"], 1, "Die Habsburg liegt im heutigen Schweizer Kanton Aargau."),
    q("Gegen wen kämpfte Rudolf 1278 auf dem Marchfeld?", ["Ottokar II. von Böhmen", "Den Papst", "Die Hanse", "Den König von Frankreich"], 0, "Ottokar fiel in der Schlacht."),
    q("Welches Gebiet gewannen die Habsburger danach?", ["Bayern", "Österreich", "Sachsen", "Brandenburg"], 1, "Mit der Steiermark – Grundlage ihrer Macht."),
    q("Warum wählten die Fürsten Rudolf wohl?", ["Er war sehr reich", "Er schien ihnen nicht zu mächtig", "Er war Papst", "Er war Staufer"], 1, "Die Fürsten wollten ihre Rechte wahren."),
    q("Was beendete die Königswahl von 1273?", ["Die Hanse", "Das Interregnum", "Die Pest", "Den Investiturstreit"], 1, "Die Zeit ohne allgemein anerkannten König."),
    q("Wo lag das Marchfeld?", ["Bei Dürnkrut", "Bei Aachen", "Bei Lübeck", "Bei Speyer"], 0, "Schlachtort 1278."),
    q("Bis wann war Rudolf König?", ["1273", "1278", "1291", "1356"], 2, "Regierungszeit 1273–1291."),
  ],
  body: [
    "1273 wählten die Fürsten den schwäbischen Grafen Rudolf von Habsburg zum König – wohl auch, weil er ihnen nicht zu mächtig erschien.",
    "1278 besiegte er König Ottokar II. von Böhmen in der Schlacht auf dem Marchfeld (bei Dürnkrut). Danach gingen Österreich und die Steiermark an die Habsburger – der Grundstein ihrer jahrhundertelangen Macht.",
  ],
};
