import { q } from "@/data/helpers";

/** SEO long-form article: Westfälischer Friede (Saison 05 / Folge 1) */
export const ARTICLE_WESTFAELISCHER_FRIEDE = {
  id: "westfaelischer-friede",
  episode: "e05-1",
  parent: null,
  title: "Westfälischer Friede",
  headline: "1648: Münster, Osnabrück und die Souveränität der Fürsten",
  summary:
    "Der Westfälische Friede von 1648 beendete den Dreißigjährigen Krieg. In Münster und Osnabrück wurden die Reichsstände gestärkt, die Reformierten anerkannt und die Landeshoheit der Fürsten gefestigt – eine Grundlage für den Absolutismus in den Territorien.",
  seo: {
    title: "Westfälischer Friede 1648: Münster & Osnabrück | Deutsche Eroberung",
    description:
      "Westfälischer Friede 1648: Ende des Dreißigjährigen Kriegs, Souveränität der Fürsten, Anerkennung der Reformierten – Kernfakten für Schule und Quiz.",
    image: "/articles/westfaelischer-friede/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was brachte der Westfälische Friede?",
    text:
      "1648 beendete der Friede von Münster und Osnabrück den Dreißigjährigen Krieg. Die Reichsstände erhielten weitgehende Landeshoheit, die Konfessionen inklusive der Reformierten wurden gleichgestellt. Damit entstand der Rahmen für absolutistische Fürstenherrschaft im Reich.",
  },
  takeaways: [
    "1648 endete der Dreißigjährige Krieg mit dem Westfälischen Frieden.",
    "Verhandelt wurde in Münster und Osnabrück (ab 1643).",
    "Die Reichsstände erhielten starke Landeshoheit.",
    "Reformierte (Calvinisten) wurden reichsrechtlich anerkannt.",
    "Die Ordnung stärkte die Fürstenmacht – Basis für Absolutismus in den Territorien.",
  ],
  glossary: [
    { term: "Westfälischer Friede", text: "Friedensschluss 1648 in Münster und Osnabrück; Ende des Dreißigjährigen Kriegs." },
    { term: "Landeshoheit", text: "Weitgehende innere Souveränität der Reichsstände in ihrem Territorium." },
    { term: "Reformierte", text: "Calvinisten; 1555 noch ausgeschlossen, 1648 anerkannt." },
    { term: "Reichsstände", text: "Fürsten und Städte mit Sitz und Stimme im Reichstag." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Nach drei Jahrzehnten Krieg suchte Europa einen Ausweg. Der **Westfälische Friede** von **1648** schloss nicht nur Waffenstillstand – er ordnete Macht und Konfession im Reich neu.",
    },
    {
      type: "p",
      text: "Folge 1 der [Saison Absolutismus & Aufstieg Preußens](/spiel/epoche/epoche-05): Von Westfalen führt der Weg zu Brandenburg-Preußen und dem Absolutismus der Fürsten.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Westfälischer Friede" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Jahr", "1648"],
        ["Orte", "Münster und Osnabrück"],
        ["Verhandlungen", "ab 1643"],
        ["Vorgeschichte", "Dreißigjähriger Krieg 1618–1648"],
        ["Konfessionen", "Katholiken, Lutheraner, Reformierte gleichberechtigt"],
        ["Kernfolge", "Stärkung der Landeshoheit der Reichsstände"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Merke: Orte = **Münster und Osnabrück**, Jahr = **1648**, nicht Augsburg 1555.",
    },
    { type: "h2", id: "verhandlungen", text: "Münster und Osnabrück" },
    {
      type: "p",
      text: "Die Friedensverhandlungen liefen **1643–1648** parallel in zwei westfälischen Städten: In **Münster** verhandelten vor allem Kaiser, katholische Stände und Frankreich; in **Osnabrück** Schweden und die Protestanten.",
    },
    {
      type: "p",
      text: "Zwei Verträge vom Oktober **1648** bilden zusammen den Westfälischen Frieden. Er beendete den Krieg im Reich und band zugleich die europäischen Großmächte ein.",
    },
    { type: "h2", id: "landeshoheit", text: "Landeshoheit der Fürsten" },
    {
      type: "p",
      text: "Entscheidend für die deutsche Geschichte: Die **Reichsstände** erhielten eine weitgehende **Landeshoheit**. Sie konnten in ihren Territorien Religion, Verwaltung und Außenbeziehungen stärker selbst bestimmen – solange sie dem Kaiser und dem Reich formal verbunden blieben.",
    },
    {
      type: "p",
      text: "Diese Ordnung begünstigte den **Absolutismus** auf Territoriumsebene: Der Landesherr baute Heer, Bürokratie und Hof aus. Brandenburg-Preußen nutzte genau diesen Spielraum.",
    },
    { type: "h2", id: "konfession", text: "Konfessionen und Reformierte" },
    {
      type: "p",
      text: "Der Augsburger Religionsfrieden von 1555 hatte die **Reformierten** ausgeschlossen. Westfalen holte das nach: Katholiken, Lutheraner und Reformierte galten fortan als gleichberechtigte Konfessionen im Reich.",
    },
    {
      type: "p",
      text: "Das Normaljahr **1624** legte fest, welcher Besitzstand in Religionssachen gelten sollte. So wurde der Konfessionsfrieden praktischer und dauerhafter geregelt.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Auf dieser Basis steigt Brandenburg-Preußen auf. Folge 2 gilt dem [Großen Kurfürsten](/spiel/epoche/epoche-05/artikel/grosser-kurfuerst): Heer, Peuplierung und der Weg zur Großmacht.",
    },
  ],
  faq: [
    { q: "Wann wurde der Westfälische Friede geschlossen?", a: "1648." },
    { q: "In welchen Städten wurde verhandelt?", a: "In Münster und Osnabrück." },
    { q: "Was bedeutet Landeshoheit?", a: "Weitgehende innere Souveränität der Reichsstände in ihrem Territorium." },
    { q: "Welche Konfession wurde 1648 neu anerkannt?", a: "Die Reformierten (Calvinisten)." },
  ],
  sources: [
    "Schmidt, G.: Der Dreißigjährige Krieg, 2018",
    "Whaley, J.: Das Heilige Römische Reich deutscher Nation, Bd. 2, 2014",
    "Deutsche Eroberung Lexikon: Saison 05 / Westfälischer Friede",
  ],
  questions: [
    q("In welchem Jahr wurde der Westfälische Friede geschlossen?", ["1555", "1618", "1648", "1701"], 2, "Er beendete den Dreißigjährigen Krieg."),
    q("In welchen Städten wurde der Westfälische Friede geschlossen?", ["Köln und Bonn", "Münster und Osnabrück", "Augsburg und Ulm", "Prag und Wien"], 1, "Verhandlungen ab 1643 in beiden Städten."),
    q("Was stärkte der Westfälische Friede besonders?", ["Nur den Papst", "Die Landeshoheit der Reichsstände", "Nur die Hanse", "Nur Frankreichs König"], 1, "Grundlage für Absolutismus in den Territorien."),
    q("Welche Konfession wurde 1648 reichsrechtlich anerkannt?", ["Nur Lutheraner", "Nur Katholiken", "Reformierte (Calvinisten)", "Nur Täufer"], 2, "1555 noch ausgeschlossen."),
    q("Wann begannen die Verhandlungen etwa?", ["1618", "1643", "1685", "1740"], 1, "Ab 1643 in Münster und Osnabrück."),
    q("Welches Normaljahr galt für den Konfessionsbesitz?", ["1555", "1618", "1624", "1648"], 2, "Besitzstand in Religionssachen."),
    q("Wofür legte Westfalen den Rahmen?", ["Für die Hanse", "Für Absolutismus in den Territorien", "Für den Bauernkrieg", "Für die Goldene Bulle"], 1, "Fürsten bauten Heer und Verwaltung aus."),
    q("Welchen Krieg beendete der Westfälische Friede?", ["Siebenjährigen Krieg", "Dreißigjährigen Krieg", "Ersten Schlesischen Krieg", "Bauernkrieg"], 1, "1618–1648."),
  ],
  body: [
    "Der Westfälische Friede von 1648 in Münster und Osnabrück beendete den Dreißigjährigen Krieg.",
    "Er stärkte die Landeshoheit der Reichsstände und anerkannte die Reformierten – Grundlage für Absolutismus in den Territorien.",
  ],
};
