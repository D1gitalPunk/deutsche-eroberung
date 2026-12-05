import { q } from "@/data/helpers";

/** SEO long-form article: Straßburger Eide und Verdun (Saison 01 / Folge 5) */
export const ARTICLE_VERDUN = {
  id: "verdun",
  episode: "e01-5",
  parent: null,
  title: "Straßburger Eide und Vertrag von Verdun",
  headline: "Verdun 843: Fontenoy, Straßburger Eide und Dreiteilung",
  summary:
    "Nach Fontenoy (841) verbündeten sich Ludwig der Deutsche und Karl der Kahle 842 mit den Straßburger Eiden – überliefert in Altfranzösisch und Althochdeutsch. 843 teilten die Brüder in Verdun: Westen an Karl, Osten an Ludwig, Mittelreich und Kaiserwürde an Lothar I.",
  seo: {
    title: "Vertrag von Verdun 843 & Straßburger Eide | Deutsche Eroberung",
    description:
      "Fontenoy 841, Straßburger Eide 842 in Altfranzösisch und Althochdeutsch, Vertrag von Verdun 843: West-, Ost- und Mittelreich erklärt.",
    image: "/articles/verdun/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was regelte der Vertrag von Verdun 843?",
    text:
      "Nach der blutigen Schlacht von Fontenoy 841 verbündeten sich Ludwig der Deutsche und Karl der Kahle 842 mit den Straßburger Eiden, überliefert in Altfranzösisch und Althochdeutsch. 843 teilten die Enkel Karls das Frankenreich in Verdun: Karl der Kahle erhielt den Westen, Ludwig der Deutsche den Osten, Lothar I. das Mittelreich mit der Kaiserwürde. Nach Lothar ist Lothringen benannt.",
  },
  takeaways: [
    "Fontenoy 841 gilt als besonders blutige Schlacht im Bruderkrieg.",
    "Die Straßburger Eide 842 sind in Altfranzösisch und Althochdeutsch überliefert.",
    "Der Vertrag von Verdun 843 teilte das Frankenreich in drei Teile.",
    "Karl der Kahle erhielt den Westen, Ludwig der Deutsche den Osten.",
    "Lothar I. erhielt das Mittelreich und die Kaiserwürde; nach ihm heißt Lothringen.",
  ],
  glossary: [
    { term: "Fontenoy", text: "Schlacht 841; Brüder kämpfen gegeneinander, besonders blutig." },
    { term: "Straßburger Eide", text: "Bündnis 842; Textzeugen in Altfranzösisch und Althochdeutsch." },
    { term: "Vertrag von Verdun", text: "Teilung des Frankenreichs 843 in West-, Ost- und Mittelreich." },
    { term: "Lothringen", text: "Name von Lotharii regnum – dem Mittelreich Lothars." },
    { term: "Nithard", text: "Zeitgenosse; seine Historiae berichten vom Bruderkrieg und den Eiden." },
    { term: "Mittelreich", text: "Anteil Lothars I. 843 mit Kaiserwürde; später zerfallend." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/verdun/hero.jpg",
      alt: "Vertrag von Verdun 843: drei Brüder teilen das Frankenreich an einem Tisch",
      width: 1200,
      height: 675,
      caption: "843: West-, Ost- und Mittelreich – die klassische Wegmarke der Teilung.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Nach [Ludwig dem Frommen](/spiel/epoche/epoche-01/artikel/ludwig-fromme) zerbricht die Einheit sichtbar: Folge 5 der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01) endet mit **Fontenoy**, **Straßburg** und **Verdun**.",
    },
    {
      type: "p",
      text: "Merkspruch: **841** Fontenoy – **842** Straßburger Eide – **843** Verdun (West / Ost / Mitte).",
    },
    {
      type: "p",
      text: "Langfristig wachsen aus West- und Ostfranken Räume, die man später Frankreich und das ostfränkisch-deutsche Reich nennt. Verdun ist die klassische Wegmarke – nicht der Endpunkt aller Grenzen, aber der Merksatz der Dreiteilung.",
    },
    {
      type: "p",
      text: "Der Konflikt um Karl den Kahlen unter Ludwig dem Frommen bereitet diesen Bruderkrieg vor. Hier zählt die Eskalation nach **840**: Schlacht, Eid, Vertrag.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Von Fontenoy nach Verdun" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["841", "Schlacht von Fontenoy (blutig)"],
        ["842", "Straßburger Eide (Altfranzösisch & Althochdeutsch)"],
        ["843", "Vertrag von Verdun"],
        ["Westen", "Karl der Kahle"],
        ["Osten", "Ludwig der Deutsche"],
        ["Mitte / Kaiser", "Lothar I. → Lothringen"],
        ["Quelle", "u. a. Nithard, Historiae"],
      ],
    },
    {
      type: "p",
      text: "Quellenrahmen: u. a. **Nithard, Historiae**. Quiz-Fallen: Verdun 843 ≠ Verdener Blutgericht 782 ([Sachsenkriege](/spiel/epoche/epoche-01/artikel/sachsenkriege)). Ludwig der Deutsche ≠ Ludwig der Fromme.",
    },
    {
      type: "p",
      text: "Für Spielerinnen und Spieler reicht die harte Kante: 841–842–843, Sprachen der Eide, West/Ost/Mitte. Der Rest erklärt, warum die Karte so aussieht.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Drei Jahre, drei Stationen: Fontenoy · Straßburg · Verdun. Drei Empfänger: Karl · Ludwig · Lothar.",
    },
    { type: "h2", id: "fontenoy", text: "Fontenoy 841" },
    {
      type: "figure",
      src: "/articles/verdun/fontenoy.jpg",
      alt: "Schlacht von Fontenoy 841: karolingische Heere im Bruderkrieg",
      width: 1200,
      height: 675,
      caption: "841: Fontenoy – blutige Schlacht der Brüder nach Ludwigs Tod.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Nach dem Tod Ludwigs des Frommen (**840**) kämpfen die Brüder um Anteile. Die Schlacht von **Fontenoy (841)** gilt als besonders **blutig** – Brüder und Gefolgschaften gegeneinander.",
    },
    {
      type: "p",
      text: "Fontenoy entscheidet nicht endgültig die Karte, aber es zwingt zu neuen Bündnissen. Der Schock der Verluste macht klar: ohne Absprachen droht Dauerkrieg.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Jahr **841**, Ort **Fontenoy**, Charakter **Bruderkrieg / blutig** – nicht Lechfeld, nicht Poitiers, nicht Andernach als Merksatz dieser Folge.",
    },
    {
      type: "callout",
      title: "Nach 840",
      text: "Ludwig tot → Brüderkrieg → Fontenoy. Die Ordinatio von 817 hält die Praxis nicht mehr.",
    },
    { type: "h2", id: "strassburg", text: "Straßburger Eide 842" },
    {
      type: "figure",
      src: "/articles/verdun/strassburg.jpg",
      alt: "Straßburger Eide 842: Ludwig der Deutsche und Karl der Kahle schließen Bündnis",
      width: 1200,
      height: 675,
      caption: "842: Straßburger Eide – Bündnis in Altfranzösisch und Althochdeutsch.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**842** verbünden sich **Ludwig der Deutsche** und **Karl der Kahle** mit den **Straßburger Eiden**. Die Überlieferung in **Altfranzösisch** und **Althochdeutsch** macht sie zu frühen Sprachzeugnissen beider Seiten.",
    },
    {
      type: "p",
      text: "Politisch: zwei jüngere Brüder gegen den älteren Kaiserbruder Lothar. Sprachlich: Volkssprachen neben Latein – selten so früh greifbar und deshalb quizrelevant.",
    },
    {
      type: "p",
      text: "Jeder schwört in der Sprache des anderen Heeres – so die klassische Erzählung. Merke die Sprachenpaare, nicht den genauen Wortlaut.",
    },
    {
      type: "callout",
      title: "Sprachen",
      text: "Quiz-Antwort: Altfranzösisch und Althochdeutsch – nicht Latein und Griechisch, nicht Gotisch und Fränkisch als Merksatz dieser Eide.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Jahr **842**, Sprachen **Altfranzösisch und Althochdeutsch**, Partner **Ludwig der Deutsche** und **Karl der Kahle**.",
    },
    { type: "h2", id: "verdun-843", text: "Vertrag von Verdun 843" },
    {
      type: "figure",
      src: "/articles/verdun/vertrag.jpg",
      alt: "Vertrag von Verdun 843: drei Brüder teilen das Frankenreich am Verhandlungstisch",
      width: 1200,
      height: 675,
      caption: "843 Verdun: Westen Karl, Osten Ludwig, Mitte und Kaiserwürde Lothar.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**843** teilen die Brüder das Reich in **Verdun**: **Karl der Kahle** erhält den **Westen**, **Ludwig der Deutsche** den **Osten**, **Lothar I.** das **Mittelreich** mit der **Kaiserwürde**.",
    },
    {
      type: "p",
      text: "Nach Lothar ist **Lothringen** benannt – **Lotharii regnum**. Das Mittelreich zerfällt später weiter; Teile wandern an Ost und West (siehe Meersen/Ribemont im Artikel [Ostfrankenreich](/spiel/epoche/epoche-01/artikel/ostfranken)).",
    },
    {
      type: "p",
      text: "Quiz-Fallen: Westen ≠ Lothar, Osten ≠ Karl der Kahle, Kaiserwürde 843 = **Lothar**. Verdun teilt – es krönt niemanden neu in Rom.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – Fontenoy **841**. Zweitens – Straßburger Eide **842** (Altfranzösisch & Althochdeutsch). Drittens – Verdun **843** mit West, Ost und Mitte/Lothar. Dann: Wissen beweisen.",
    },
    {
      type: "callout",
      title: "Weiter",
      text: "Ostfranken, Lothringen, Ende der Karolinger: [Ostfrankenreich](/spiel/epoche/epoche-01/artikel/ostfranken).",
    },
  ],
  faq: [
    {
      q: "Welche Schlacht 841 gilt als besonders blutig?",
      a: "Fontenoy – Brüder kämpften gegeneinander.",
    },
    {
      q: "In welchen Sprachen sind die Straßburger Eide überliefert?",
      a: "In Altfranzösisch und Althochdeutsch.",
    },
    {
      q: "Was regelte der Vertrag von Verdun 843?",
      a: "Die Teilung des Frankenreichs in drei Teile.",
    },
    {
      q: "Wer erhielt das Ostfrankenreich?",
      a: "Ludwig der Deutsche.",
    },
    {
      q: "Wer erhielt Mittelreich und Kaiserwürde?",
      a: "Lothar I.",
    },
    {
      q: "Welche Region ist nach Lothar benannt?",
      a: "Lothringen (Lotharii regnum).",
    },
    {
      q: "Wer erhielt den Westen?",
      a: "Karl der Kahle.",
    },
    {
      q: "Wann wurden die Straßburger Eide geschworen?",
      a: "842 – Bündnis vor Verdun.",
    },
  ],
  sources: [
    "Nithard, Historiae",
    "Schieffer, R.: Die Karolinger, 2014",
    "Deutsche Eroberung Lexikon: Saison 01 / Folge 5",
  ],
  questions: [
    q("Welche Schlacht 841 gilt als besonders blutig?", ["Fontenoy", "Lechfeld", "Poitiers", "Andernach"], 0, "Brüder kämpften gegeneinander."),
    q("In welchen Sprachen sind die Straßburger Eide überliefert?", ["Latein und Griechisch", "Altfranzösisch und Althochdeutsch", "Altsächsisch und Latein", "Gotisch und Fränkisch"], 1, "Frühe Zeugnisse beider Sprachen."),
    q("Was regelte der Vertrag von Verdun 843?", ["Die Kaiserkrönung", "Die Teilung des Frankenreichs", "Frieden mit Byzanz", "Die Christianisierung Sachsens"], 1, "Die Enkel Karls teilten das Reich in drei Teile."),
    q("Welcher Enkel Karls erhielt das Ostfrankenreich?", ["Lothar I.", "Karl der Kahle", "Ludwig der Deutsche", "Pippin II."], 2, "Ludwig der Deutsche herrschte bis 876."),
    q("Wer erhielt das Mittelreich und die Kaiserwürde?", ["Lothar I.", "Ludwig der Deutsche", "Karl der Kahle", "Arnulf"], 0, "Nach ihm ist Lothringen benannt."),
    q("Welche Region ist nach Lothar benannt?", ["Lausitz", "Lothringen", "Lombardei", "Limburg"], 1, "Lotharii regnum – Lothringen."),
    q("Wann wurden die Straßburger Eide geschworen?", ["841", "842", "843", "870"], 1, "Bündnis vor Verdun."),
    q("Wer erhielt 843 den Westen?", ["Lothar I.", "Ludwig der Deutsche", "Karl der Kahle", "Heinrich I."], 2, "Westfrankenreich."),
  ],
  body: [
    "Nach der blutigen Schlacht von Fontenoy (841) verbündeten sich Ludwig der Deutsche und Karl der Kahle 842 mit den Straßburger Eiden – überliefert in Altfranzösisch und Althochdeutsch, frühe Zeugnisse beider Sprachen.",
    "843 teilten die Brüder das Reich in Verdun: Karl erhielt den Westen, Ludwig den Osten, Lothar I. das Mittelreich mit der Kaiserwürde.",
  ],
};
