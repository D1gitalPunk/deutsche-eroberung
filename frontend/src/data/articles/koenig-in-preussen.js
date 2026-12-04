import { q } from "@/data/helpers";

/** SEO long-form article: König in Preußen (Saison 05 / Folge 3) */
export const ARTICLE_KOENIG_IN_PREUSSEN = {
  id: "koenig-in-preussen",
  episode: "e05-3",
  parent: null,
  title: "König in Preußen",
  headline: "1701: Krönung in Königsberg – Friedrich I. und der Königsanspruch",
  summary:
    "Am 18. Januar 1701 krönte sich Friedrich III. von Brandenburg in Königsberg zum König in Preußen (Friedrich I.). Der Titel galt für das außerhalb des Reichs liegende Herzogtum Preußen und hob Brandenburg-Preußen unter die europäischen Königreiche.",
  seo: {
    title: "König in Preußen 1701: Krönung Königsberg | Deutsche Eroberung",
    description:
      "Krönung Friedrichs I. 1701 in Königsberg zum König in Preußen – Titel, Diplomatie und Weg zum Soldatenkönig erklärt.",
    image: "/articles/koenig-in-preussen/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was bedeutet „König in Preußen“?",
    text:
      "1701 ließ sich Kurfürst Friedrich III. in Königsberg als Friedrich I. zum König in Preußen krönen. Der Titel bezog sich auf das Herzogtum Preußen außerhalb des Heiligen Römischen Reichs; innerhalb des Reichs blieb er Kurfürst von Brandenburg.",
  },
  takeaways: [
    "18. Januar 1701: Krönung in Königsberg.",
    "Friedrich III. von Brandenburg wird König Friedrich I.",
    "Titel „König in Preußen“ – bezogen auf das Herzogtum Preußen.",
    "Innerhalb des Reichs blieb er Kurfürst von Brandenburg.",
    "Nachfolger ab 1713: Friedrich Wilhelm I., der Soldatenkönig.",
  ],
  glossary: [
    { term: "König in Preußen", text: "Titel ab 1701; bezog sich auf Preußen außerhalb des Reichs." },
    { term: "Königsberg", text: "Krönungsort am 18. Januar 1701; heute Kaliningrad." },
    { term: "Friedrich I.", text: "Erster König in Preußen; zuvor Kurfürst Friedrich III. von Brandenburg." },
    { term: "Herzogtum Preußen", text: "Gebiet an der Ostsee, seit 1618 mit Brandenburg in Personalunion." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Um **1700** wollte Brandenburg denselben Rang wie andere europäische Höfe. Die Lösung: eine Königskrone – aber nicht „im Reich“, sondern **in Preußen**.",
    },
    {
      type: "p",
      text: "Folge 3 der [Saison Absolutismus & Aufstieg Preußens](/spiel/epoche/epoche-05). Vertiefung: [Soldatenkönig](/spiel/epoche/epoche-05/artikel/soldatenkoenig).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Königskrone 1701" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Datum", "18. Januar 1701"],
        ["Ort", "Königsberg"],
        ["Person", "Friedrich III. → König Friedrich I."],
        ["Titel", "König in Preußen"],
        ["Bezug", "Herzogtum Preußen (außerhalb des Reichs)"],
        ["Nachfolger", "Friedrich Wilhelm I. ab 1713"],
      ],
    },
    {
      type: "p",
      text: "Kaiser Leopold I. stimmte im Kontext des Spanischen Erbfolgekriegs zu – Brandenburg stellte Truppen.",
    },
    { type: "h2", id: "kroenung", text: "Krönung in Königsberg" },
    {
      type: "p",
      text: "Am **18. Januar 1701** krönte sich Friedrich in **Königsberg** selbst und ließ seine Frau Sophie Charlotte zur Königin krönen. Pracht und Zeremonie sollten den neuen Rang sichtbar machen.",
    },
    {
      type: "p",
      text: "Königsberg lag im Herzogtum Preußen – deshalb der Ort der Krönung, nicht Berlin oder Brandenburg.",
    },
    { type: "h2", id: "titel", text: "„In“ statt „von“ Preußen" },
    {
      type: "p",
      text: "Der Titel lautete bewusst **König in Preußen**, nicht „von Preußen“. Er galt für das Gebiet östlich der Reichsgrenze. Innerhalb des Heiligen Römischen Reichs blieb Friedrich **Kurfürst von Brandenburg**.",
    },
    {
      type: "p",
      text: "Erst später setzte sich die kürzere Redeweise „König von Preußen“ durch. Für Schule und Quiz gilt die Formel von **1701**: **König in Preußen**.",
    },
    { type: "h2", id: "bedeutung", text: "Rang und Dynastie" },
    {
      type: "p",
      text: "Mit der Krone stieg Brandenburg-Preußen in den Kreis der europäischen Königreiche auf. Hof, Diplomatie und Prestige wuchsen – auch wenn die Finanzen darunter litten.",
    },
    {
      type: "p",
      text: "Nach Friedrichs Tod **1713** übernahm **Friedrich Wilhelm I.**: weniger Prunk, mehr Armee und Beamtenstaat – der [Soldatenkönig](/spiel/epoche/epoche-05/artikel/soldatenkoenig).",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Unter dem Soldatenkönig wird der Beamtenstaat geschmiedet. Ab **1740** greift **Friedrich II.** nach Schlesien.",
    },
  ],
  faq: [
    { q: "Wann fand die Krönung statt?", a: "Am 18. Januar 1701." },
    { q: "Wo wurde gekrönt?", a: "In Königsberg." },
    { q: "Wie lautete der Titel?", a: "König in Preußen." },
    { q: "Wer folgte 1713?", a: "Friedrich Wilhelm I., der Soldatenkönig." },
  ],
  sources: [
    "Clark, C.: Preußen. Aufstieg und Niedergang, 2007",
    "Duchhardt, H.: Barock und Aufklärung, 2007",
    "Deutsche Eroberung Lexikon: Saison 05 / König in Preußen",
  ],
  questions: [
    q("Wann wurde Friedrich I. zum König in Preußen gekrönt?", ["1648", "1685", "1701", "1740"], 2, "Am 18. Januar 1701."),
    q("Wo fand die Krönung statt?", ["Berlin", "Königsberg", "Potsdam", "Breslau"], 1, "Im Herzogtum Preußen."),
    q("Wie lautete der Titel von 1701?", ["Kaiser von Deutschland", "König in Preußen", "König von Brandenburg", "Herzog von Österreich"], 1, "Bezug auf Preußen außerhalb des Reichs."),
    q("Wie hieß der Kurfürst vor der Krönung?", ["Friedrich II.", "Friedrich III. von Brandenburg", "Wilhelm I.", "August II."], 1, "Er wurde König Friedrich I."),
    q("Warum „in“ Preußen?", ["Weil Preußen im Reich lag", "Weil der Titel das Herzogtum Preußen außerhalb des Reichs meinte", "Weil der Papst es so wollte", "Weil es nur ein Scherz war"], 1, "Innerhalb des Reichs blieb er Kurfürst."),
    q("Wer folgte 1713 auf dem Thron?", ["Friedrich II.", "Friedrich Wilhelm I.", "Leopold I.", "Maria Theresia"], 1, "Der Soldatenkönig."),
    q("Welcher Kaiser stimmte dem Königstitel zu?", ["Karl V.", "Leopold I.", "Napoleon", "Maximilian I."], 1, "Im Kontext des Spanischen Erbfolgekriegs."),
    q("Was blieb Friedrich innerhalb des Reichs?", ["Papst", "Kurfürst von Brandenburg", "Nur Bürger", "Nur Herzog von Bayern"], 1, "Doppelrolle König/Kurfürst."),
  ],
  body: [
    "Am 18. Januar 1701 krönte sich Friedrich III. von Brandenburg in Königsberg zum König in Preußen (Friedrich I.).",
    "Der Titel bezog sich auf das Herzogtum Preußen außerhalb des Reichs; 1713 folgte Friedrich Wilhelm I.",
  ],
};
