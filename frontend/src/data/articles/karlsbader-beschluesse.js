import { q } from "@/data/helpers";

/** SEO long-form article: Karlsbader Beschlüsse (Saison 06 / Folge 3 Vertiefung) */
export const ARTICLE_KARLSBADER_BESCHLUESSE = {
  id: "karlsbader-beschluesse",
  episode: "e06-3",
  parent: "deutscher-bund",
  title: "Karlsbader Beschlüsse",
  headline: "1819: Zensur, Universitätskontrolle und Kampf gegen die nationale Bewegung",
  summary:
    "Die Karlsbader Beschlüsse von 1819 verschärften Zensur und Überwachung im Deutschen Bund. Anlass war die Ermordung August von Kotzebues; Ziel war die Eindämmung von Burschenschaften und liberal-nationaler Kritik.",
  seo: {
    title: "Karlsbader Beschlüsse 1819: Zensur | Deutsche Eroberung",
    description:
      "Karlsbader Beschlüsse 1819: Anlass Kotzebue-Mord, Pressezensur, Universitätsaufsicht und Verbot radikaler Burschenschaften – Kernfakten.",
    image: "/articles/karlsbader-beschluesse/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was waren die Karlsbader Beschlüsse?",
    text:
      "1819 beschlossen Vertreter deutscher Staaten in Karlsbad Maßnahmen gegen die liberale und nationale Bewegung: strenge Pressezensur, Kontrolle der Universitäten und Maßnahmen gegen Burschenschaften. Sie prägten den repressiven Vormärz.",
  },
  takeaways: [
    "Karlsbader Beschlüsse: 1819.",
    "Anlass: Ermordung Kotzebues durch den Burschenschafter Sand.",
    "Pressezensur und Universitätskontrolle.",
    "Maßnahmen gegen Burschenschaften.",
    "Teil des „Systems Metternich“ im Deutschen Bund.",
  ],
  glossary: [
    { term: "Karlsbader Beschlüsse", text: "Repressionsmaßnahmen des Deutschen Bundes von 1819." },
    { term: "Zensur", text: "Staatliche Vor- und Kontrolle der Presse und Publikationen." },
    { term: "Kotzebue", text: "Schriftsteller; 1819 von Karl Ludwig Sand ermordet." },
    { term: "Metternich", text: "Österreichischer Staatskanzler; treibende Kraft der Beschlüsse." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "**1819** antwortet der Deutsche Bund auf Unruhe und Gewalt mit **Zensur** und Polizeimaßnahmen. Die **Karlsbader Beschlüsse** werden zum Symbol der Restauration.",
    },
    {
      type: "p",
      text: "Vertiefung zu [Deutscher Bund & Vormärz](/spiel/epoche/epoche-06/artikel/deutscher-bund).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Karlsbader Beschlüsse" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Jahr", "1819"],
        ["Ort der Beratungen", "Karlsbad (Böhmen)"],
        ["Anlass", "Ermordung Kotzebues"],
        ["Maßnahmen", "Zensur, Uni-Kontrolle, Burschenschaften"],
        ["Leitfigur", "Metternich"],
        ["Rahmen", "Deutscher Bund"],
      ],
    },
    {
      type: "p",
      text: "Die Beschlüsse wurden vom Bundestag in Frankfurt übernommen und in den Mitgliedstaaten umgesetzt.",
    },
    { type: "h2", id: "anlass", text: "Anlass: Kotzebue und Sand" },
    {
      type: "p",
      text: "Im März **1819** ermordete der Burschenschafter **Karl Ludwig Sand** den Schriftsteller **August von Kotzebue**, der als Gegner der nationalen Bewegung galt.",
    },
    {
      type: "p",
      text: "Die Tat lieferte den Vorwand für eine bundeseinheitliche Verschärfung der inneren Sicherheit.",
    },
    { type: "h2", id: "massnahmen", text: "Zensur und Kontrolle" },
    {
      type: "p",
      text: "Zu den Kernmaßnahmen gehörten **Pressezensur**, die Aufsicht über **Universitäten** (einschließlich Absetzung verdächtiger Lehrender) und Schritte gegen **Burschenschaften**.",
    },
    {
      type: "p",
      text: "Eine Zentraluntersuchungskommission sollte „revolutionäre Umtriebe“ verfolgen. Freiheitliche Öffentlichkeit wurde stark eingeschränkt.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Die Beschlüsse prägten den **Vormärz**. Opposition verschwand nicht – sie brach 1848 offen aus. Zurück zum [Deutschen Bund](/spiel/epoche/epoche-06/artikel/deutscher-bund).",
    },
  ],
  faq: [
    { q: "Wann waren die Karlsbader Beschlüsse?", a: "1819." },
    { q: "Was war der Anlass?", a: "Die Ermordung Kotzebues durch Karl Ludwig Sand." },
    { q: "Welche Maßnahmen folgten?", a: "Pressezensur, Universitätskontrolle und Maßnahmen gegen Burschenschaften." },
    { q: "Wer war treibende Kraft?", a: "Metternich." },
  ],
  sources: [
    "Siemann, W.: Metternich, 2016",
    "Nipperdey, T.: Deutsche Geschichte 1800–1866, 1983",
    "Deutsche Eroberung Lexikon: Saison 06 / Karlsbader Beschlüsse",
  ],
  questions: [
    q("In welchem Jahr wurden die Karlsbader Beschlüsse gefasst?", ["1806", "1815", "1819", "1848"], 2, "Nach dem Kotzebue-Mord."),
    q("Was war der Anlass der Beschlüsse?", ["Schlacht bei Leipzig", "Ermordung Kotzebues", "Reichsgründung", "Bau der Mauer"], 1, "Durch Karl Ludwig Sand."),
    q("Welche Maßnahme gehörte zentral dazu?", ["Abschaffung aller Fürsten", "Pressezensur", "Sofortige Demokratie", "Anschluss an Frankreich"], 1, "Kontrolle der Öffentlichkeit."),
    q("Wen betraf die Kontrolle besonders an den Hochschulen?", ["Nur Soldaten", "Universitäten und verdächtige Lehrende", "Nur Bauern", "Nur Kaufleute"], 1, "Aufsicht und Disziplinierung."),
    q("Gegen wen richteten sich Maßnahmen auch?", ["Nur gegen Napoleon", "Gegen Burschenschaften", "Nur gegen die Hanse", "Nur gegen Preußen"], 1, "Nationale studentische Bewegung."),
    q("Wer galt als treibende Kraft hinter den Beschlüssen?", ["Bismarck", "Metternich", "Blücher", "Wilhelm I."], 1, "Österreichischer Staatskanzler."),
    q("Wo wurden die Beschlüsse beraten?", ["In Versailles", "In Karlsbad", "In Sedan", "In Königsberg"], 1, "Böhmen; danach Bundestag."),
    q("Zu welchem Parent-Thema gehören die Karlsbader Beschlüsse?", ["Befreiungskriege", "Deutscher Bund & Vormärz", "Reichsgründung 1871", "Sanssouci"], 1, "Vertiefung Folge 3."),
  ],
  body: [
    "Die Karlsbader Beschlüsse von 1819 verschärften Zensur und Überwachung im Deutschen Bund.",
    "Anlass war der Kotzebue-Mord; Ziel war die Eindämmung liberal-nationaler Bewegungen.",
  ],
};
