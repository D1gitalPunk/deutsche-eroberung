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
    image: "/articles/westfaelischer-friede/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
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
      type: "figure",
      src: "/articles/westfaelischer-friede/hero.jpg",
      alt: "Westfälischer Friede 1648: Münster, Osnabrück und Landeshoheit der Fürsten",
      width: 1200,
      height: 675,
      caption: "1648 – Ende des Dreißigjährigen Kriegs.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach drei Jahrzehnten Krieg suchte Europa einen Ausweg. Der **Westfälische Friede** von **1648** schloss nicht nur Waffenstillstand – er ordnete Macht und Konfession im Reich neu.",
    },
    {
      type: "p",
      text: "Folge 1 der [Saison Absolutismus & Aufstieg Preußens](/spiel/epoche/epoche-05): Von Westfalen führt der Weg zu Brandenburg-Preußen und dem Absolutismus der Fürsten – nach dem [Dreißigjährigen Krieg](/spiel/epoche/epoche-04/artikel/dreissigjaehriger-krieg).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Schmidt, G.: Der Dreißigjährige Krieg (2018)** und **Whaley, J.: Das Heilige Römische Reich (Bd. 2, 2014)**. Für Quiz und Unterricht zählen **1648**, **Münster und Osnabrück**, **Landeshoheit** und **Reformierte**.",
    },
    {
      type: "p",
      text: "Merkspruch: **1643 Verhandlungen** – **1648 Schluss** – **Münster und Osnabrück** – **Landeshoheit** – **1624 Normaljahr** – **Reformierte anerkannt**.",
    },
    {
      type: "p",
      text: "Westfalen ist **kein** Augsburger Religionsfrieden: **1555** regelte nur Katholiken und Lutheraner; **1648** holt die **Reformierten** nach und stärkt die **Territorialherren**.",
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
      text: "Quiz-Merke: Orte = **Münster und Osnabrück**, Jahr = **1648**, nicht Augsburg **1555** und nicht **1701** (König in Preußen).",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **1643** = Beginn der Verhandlungen – **1648** = Friedensschluss; **1618** = Prager Fenstersturz, nicht Westfalen.",
    },
    {
      type: "p",
      text: "Welchen Krieg beendete Westfalen? → **Dreißigjährigen Krieg** – nicht Siebenjährigen Krieg, nicht Ersten Schlesischen Krieg, nicht Bauernkrieg.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: 1648 · Münster und Osnabrück · Landeshoheit · Reformierte anerkannt.",
    },
    {
      type: "p",
      text: "Die **Reichsstände** – Fürsten und Reichsstädte mit Stimme im Reichstag – gewinnen vom Frieden die meiste politische Substanz für die nächsten Generationen.",
    },
    { type: "h2", id: "verhandlungen", text: "Münster und Osnabrück" },
    {
      type: "figure",
      src: "/articles/westfaelischer-friede/verhandlungen.jpg",
      alt: "Friedensverhandlungen 1643–1648 in Münster und Osnabrück zum Westfälischen Frieden",
      width: 1200,
      height: 675,
      caption: "Zwei Städte – ein Frieden 1648.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Die Friedensverhandlungen liefen **1643–1648** parallel in zwei westfälischen Städten: In **Münster** verhandelten vor allem Kaiser, katholische Stände und Frankreich; in **Osnabrück** Schweden und die Protestanten.",
    },
    {
      type: "p",
      text: "Zwei Verträge vom Oktober **1648** bilden zusammen den Westfälischen Frieden. Er beendete den Krieg im Reich und band zugleich die europäischen Großmächte ein.",
    },
    {
      type: "p",
      text: "Quiz: „In welchen Städten?“ → **Münster und Osnabrück** – nicht Köln und Bonn, nicht Augsburg und Ulm, nicht Prag und Wien.",
    },
    {
      type: "p",
      text: "Quiz: „Wann begannen die Verhandlungen etwa?“ → **1643** – nicht 1618 (Kriegsbeginn), nicht 1685 (Edikt von Potsdam).",
    },
    {
      type: "p",
      text: "Die Doppelstadt-Lösung trennte katholische und protestantische Verhandlungsrunden räumlich – ein praktisches Symbol für die Konfessionsfrage des gesamten Krieges.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Westfälischer Friede 1648** beendet den Dreißigjährigen Krieg – **[Augsburg 1555](/spiel/epoche/epoche-04/artikel/augsburg)** war die erste reichsrechtliche Konfessionsordnung ohne Reformierte.",
    },
    {
      type: "p",
      text: "Frankreich und Schweden traten als **Garanten** der protestantischen und territorialen Interessen auf – der Friede ist deshalb auch **europäisches** Staatenrecht, nicht nur Reichsangelegenheit.",
    },
    { type: "h2", id: "landeshoheit", text: "Landeshoheit der Fürsten" },
    {
      type: "figure",
      src: "/articles/westfaelischer-friede/landeshoheit.jpg",
      alt: "Landeshoheit der Reichsstände nach dem Westfälischen Frieden 1648",
      width: 1200,
      height: 675,
      caption: "Territorialherren – Basis für Absolutismus.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Entscheidend für die deutsche Geschichte: Die **Reichsstände** erhielten eine weitgehende **Landeshoheit**. Sie konnten in ihren Territorien Religion, Verwaltung und Außenbeziehungen stärker selbst bestimmen – solange sie dem Kaiser und dem Reich formal verbunden blieben.",
    },
    {
      type: "p",
      text: "Diese Ordnung begünstigte den **Absolutismus** auf Territoriumsebene: Der Landesherr baute Heer, Bürokratie und Hof aus. Brandenburg-Preußen nutzte genau diesen Spielraum.",
    },
    {
      type: "p",
      text: "Quiz: „Was stärkte Westfalen besonders?“ → **Landeshoheit der Reichsstände** – nicht nur den Papst, nicht nur die Hanse, nicht nur Frankreichs König als Reichsinhalt.",
    },
    {
      type: "p",
      text: "Quiz: „Wofür legte Westfalen den Rahmen?“ → **Absolutismus in den Territorien** – Fürsten bauten Heer und Verwaltung aus dem gewonnenen Handlungsspielraum.",
    },
    {
      type: "p",
      text: "**Landeshoheit** bedeutet **innere Souveränität** im Territorium – kein vollständiger Bruch mit dem Kaiser, aber deutlich weniger kaiserliche Eingriffsmacht als vor dem langen Krieg.",
    },
    {
      type: "callout",
      title: "Jahr merken",
      text: "**1648** = Frieden und Fürstenmacht – der [Große Kurfürst](/spiel/epoche/epoche-05/artikel/grosser-kurfuerst) nutzt diese Basis ab **1640–1688**.",
    },
    {
      type: "p",
      text: "Der Begriff **Reichsstände** im Quiz: Fürsten **und** Städte mit Reichstagsstimme – nicht nur der Kaiser, nicht nur der Papst.",
    },
    { type: "h2", id: "konfession", text: "Konfessionen und Reformierte" },
    {
      type: "figure",
      src: "/articles/westfaelischer-friede/konfession.jpg",
      alt: "Konfessionsgleichheit 1648: Katholiken, Lutheraner und Reformierte im Reich",
      width: 1200,
      height: 675,
      caption: "Reformierte – 1648 reichsrechtlich anerkannt.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der Augsburger Religionsfrieden von 1555 hatte die **Reformierten** ausgeschlossen. Westfalen holte das nach: Katholiken, Lutheraner und Reformierte galten fortan als gleichberechtigte Konfessionen im Reich.",
    },
    {
      type: "p",
      text: "Das Normaljahr **1624** legte fest, welcher Besitzstand in Religionssachen gelten sollte. So wurde der Konfessionsfrieden praktischer und dauerhafter geregelt.",
    },
    {
      type: "p",
      text: "Quiz: „Welche Konfession 1648 neu?“ → **Reformierte (Calvinisten)** – nicht Täufer als Reichskonfession, nicht „nur Lutheraner“ als Neuerung.",
    },
    {
      type: "p",
      text: "Quiz: „Welches Normaljahr?“ → **1624** – nicht 1555 (Augsburg), nicht 1618 (Fenstersturz), nicht 1648 als Normaljahr.",
    },
    {
      type: "p",
      text: "Die drei Konfessionen im Stub-Quiz sind **katholisch**, **lutherisch**, **reformiert** – Täufer und andere Gruppen bleiben außerhalb der reichsrechtlichen Gleichstellung von 1648.",
    },
    {
      type: "callout",
      title: "Konfessionskette",
      text: "[Augsburg 1555](/spiel/epoche/epoche-04/artikel/augsburg) ohne Reformierte → **Westfalen 1648** mit Reformierten → Territoriale Entscheidung durch Landesherrn.",
    },
    {
      type: "p",
      text: "Whaley betont: Westfalen **stabilisierte** das Reich als Staatenbund der Territorialherren – nicht als einheitlicher Nationalstaat.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Auf dieser Basis steigt Brandenburg-Preußen auf. Folge 2 gilt dem [Großen Kurfürsten](/spiel/epoche/epoche-05/artikel/grosser-kurfuerst): Heer, Peuplierung und der Weg zur Großmacht.",
    },
    {
      type: "p",
      text: "Der Krieg endete, die Territorien waren entvölkert und arm – genau in dieser Lücke baut Friedrich Wilhelm die preußische Macht auf.",
    },
    {
      type: "p",
      text: "Drei Punkte: **1648 Münster und Osnabrück** – **Landeshoheit** – **Reformierte und 1624**. Dann: Wissen beweisen.",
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