import { q } from "@/data/helpers";

/** SEO long-form article: Sozialgesetzgebung (Saison 07 / Folge 1 Vertiefung) */
export const ARTICLE_SOZIALGESETZGEBUNG = {
  id: "sozialgesetzgebung",
  episode: "e07-1",
  parent: "industrie-sozialstaat",
  title: "Sozialgesetzgebung",
  headline: "Kranken-, Unfall- und Altersversicherung unter Bismarck",
  summary:
    "Zwischen 1883 und 1889 schuf das Deutsche Reich unter Bismarck die Grundlagen der staatlichen Sozialversicherung: Kranken-, Unfall- sowie Invaliditäts- und Altersversicherung.",
  seo: {
    title: "Sozialgesetzgebung Bismarcks 1883–1889 | Deutsche Eroberung",
    description:
      "Krankenversicherung 1883, Unfallversicherung 1884, Invaliditäts- und Altersversicherung 1889 – Kernfakten zur Bismarckschen Sozialgesetzgebung.",
    image: "/articles/sozialgesetzgebung/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was war die Bismarcksche Sozialgesetzgebung?",
    text:
      "Ab 1883 führte das Reich Sozialversicherungen ein: Krankenversicherung (1883), Unfallversicherung (1884) sowie Invaliditäts- und Altersversicherung (1889). Sie gelten als frühe Grundlage des modernen Sozialstaats in Deutschland.",
  },
  takeaways: [
    "Krankenversicherung: 1883.",
    "Unfallversicherung: 1884.",
    "Invaliditäts- und Altersversicherung: 1889.",
    "Staatliche Pflichtversicherung für Teile der Arbeiterschaft.",
    "Politisch verbunden mit Integration und Abwehr der Sozialdemokratie.",
  ],
  glossary: [
    { term: "Krankenversicherung", text: "Gesetzliche Absicherung bei Krankheit; im Reich ab 1883." },
    { term: "Unfallversicherung", text: "Absicherung bei Arbeitsunfällen; ab 1884." },
    { term: "Altersversicherung", text: "Teil der Invaliditäts- und Altersversicherung ab 1889." },
    { term: "Sozialstaat", text: "Staat, der soziale Risiken durch Gesetze und Institutionen absichert." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/sozialgesetzgebung/hero.jpg",
      alt: "Bismarcksche Sozialgesetzgebung: Kranken-, Unfall- und Altersversicherung",
      width: 1200,
      height: 675,
      caption: "1883–1889 – drei Säulen der frühen Sozialversicherung.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die **Sozialversicherungen** der **1880er Jahre** sind ein Markenzeichen des Kaiserreichs – und ein früher Baustein des deutschen **Sozialstaats**.",
    },
    {
      type: "p",
      text: "Vertiefung zu [Industrie & Sozialstaat](/spiel/epoche/epoche-07/artikel/industrie-sozialstaat).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Ritter, G. A.: Der Sozialstaat (1991)** und **Nipperdey, T.: Deutsche Geschichte 1866–1918, Bd. 1 (1990)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **1883 Kranken** – **1884 Unfall** – **1889 Invalidität/Alter** – **Bismarck** – **Pflichtversicherung**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **1883** ≠ **1871** ≠ **1890** (Ende Sozialistengesetz). Reihenfolge merken: Kranken vor Unfall vor Alter.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Sozialgesetzgebung" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Krankenversicherung", "1883"],
        ["Unfallversicherung", "1884"],
        ["Invalidität/Alter", "1889"],
        ["Akteur", "Reich unter Bismarck"],
        ["Zielgruppe", "vor allem Industriearbeiterschaft"],
        ["Charakter", "staatliche Pflichtversicherung"],
      ],
    },
    {
      type: "figure",
      src: "/articles/sozialgesetzgebung/steckbrief.jpg",
      alt: "Steckbrief Sozialgesetzgebung: drei Säulen 1883 bis 1889",
      width: 1200,
      height: 675,
      caption: "Daten fürs Quiz – Jahre und Charakter der Gesetze.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die Gesetze schufen beitragsfinanzierte Versicherungen. Arbeitgeber und Arbeitnehmer waren je nach Zweig unterschiedlich beteiligt; der Staat setzte den gesetzlichen Rahmen.",
    },
    {
      type: "p",
      text: "Quiz: In welchem Jahr wurde die Krankenversicherung eingeführt? → **1883** – erste große Säule.",
    },
    {
      type: "p",
      text: "Quiz: Wer war Reichskanzler zur Zeit dieser Gesetze? → **Otto von Bismarck** – nicht Metternich, nicht Adenauer.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Drei Jahreszahlen: **1883 · 1884 · 1889**. Charakter: **staatliche Pflichtversicherung**, Zielgruppe: **Industriearbeiterschaft**.",
    },
    {
      type: "p",
      text: "Politisch gehörten die Gesetze zur Strategie, Arbeiter an den Staat zu binden und die Sozialdemokratie zu schwächen – parallel zur Repression durch das Sozialistengesetz.",
    },
    { type: "h2", id: "kranken", text: "Krankenversicherung 1883" },
    {
      type: "figure",
      src: "/articles/sozialgesetzgebung/kranken.jpg",
      alt: "Krankenversicherung 1883: gesetzliche Absicherung bei Krankheit",
      width: 1200,
      height: 675,
      caption: "1883 – erste große Säule der Sozialversicherung.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1883** wurde die gesetzliche **Krankenversicherung** eingeführt. Sie sicherte Teile der Arbeiterschaft bei Krankheit ab und gilt als erste große Säule.",
    },
    {
      type: "p",
      text: "Damit reagierte der Staat auf Gesundheitsrisiken der Industriearbeit – und auf politischen Druck der sozialen Frage. Krankenkassen und Beiträge wurden gesetzlich geregelt.",
    },
    {
      type: "p",
      text: "Nicht die gesamte Bevölkerung war sofort erfasst; der Fokus lag auf Teilen der Industriearbeiterschaft. Spätere Ausbauten erweiterten den Kreis im 20. Jahrhundert.",
    },
    {
      type: "p",
      text: "Quiz: Welche Versicherung kam zuerst? → **Krankenversicherung** – vor Unfall und Alter.",
    },
    {
      type: "p",
      text: "Quiz: Wen sicherten die Gesetze vor allem ab? → **Teile der Industriearbeiterschaft** – nicht nur Adel ohne Arbeit, nicht nur Kolonialbeamte.",
    },
    {
      type: "callout",
      title: "Reihenfolge",
      text: "**Kranken 1883** → **Unfall 1884** → **Invalidität/Alter 1889**. Diese Reihenfolge ist quizrelevant.",
    },
    {
      type: "p",
      text: "Krankheit bedeutete für Fabrikarbeiter oft Lohnausfall und Armut. Die Versicherung war ein staatlicher Eingriff in die „soziale Frage“ – und zugleich ein Integrationsangebot.",
    },
    { type: "h2", id: "unfall-alter", text: "Unfall 1884 und Alter 1889" },
    {
      type: "figure",
      src: "/articles/sozialgesetzgebung/unfall-alter.jpg",
      alt: "Unfallversicherung 1884 und Invaliditäts- und Altersversicherung 1889",
      width: 1200,
      height: 675,
      caption: "Zweite und dritte Säule der Bismarckschen Sozialversicherung.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1884** folgte die **Unfallversicherung** für Arbeitsunfälle. **1889** kamen **Invaliditäts- und Altersversicherung** hinzu.",
    },
    {
      type: "p",
      text: "Zusammen bildeten die drei Gesetze den Kern der Bismarckschen Sozialversicherung – lange vor späteren Ausbauten im 20. Jahrhundert (Arbeitslosenversicherung, Pflege u. a.).",
    },
    {
      type: "p",
      text: "Die Unfallversicherung lag stärker bei den Arbeitgebern; sie reagierte auf die Gefahren der Fabrikarbeit. Alter und Invalidität sollten Existenzrisiken jenseits des aktiven Arbeitslebens abfedern.",
    },
    {
      type: "p",
      text: "Quiz: Wann entstand die Unfallversicherung? → **1884**. Quiz: Wann kam Invalidität/Alter? → **1889**.",
    },
    {
      type: "p",
      text: "Quiz: Was war der Charakter der Regelungen? → **Staatliche Pflichtversicherungen** – keine bloßen Almosen ohne Gesetz.",
    },
    {
      type: "callout",
      title: "Parent-Thema",
      text: "Die Sozialgesetzgebung gehört zu **[Industrie & Sozialstaat](/spiel/epoche/epoche-07/artikel/industrie-sozialstaat)** – Vertiefung Folge 1.",
    },
    {
      type: "p",
      text: "Historisch bleibt der Doppelcharakter: soziale Absicherung und politische Strategie. Beides gehört in die Antwort, wenn Quizfragen nach Motiven fragen.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Zurück zu [Industrie & Sozialstaat](/spiel/epoche/epoche-07/artikel/industrie-sozialstaat). Folge 2 behandelt [Kulturkampf und Sozialistengesetz](/spiel/epoche/epoche-07/artikel/kulturkampf-sozialistengesetz).",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **1883 / 1884 / 1889** – **Bismarck** – **Pflichtversicherung für Industriearbeit**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann kam die Krankenversicherung?", a: "1883." },
    { q: "Wann kam die Unfallversicherung?", a: "1884." },
    { q: "Wann kam die Invaliditäts- und Altersversicherung?", a: "1889." },
    { q: "Zu welchem Parent-Thema gehört die Sozialgesetzgebung?", a: "Industrie & Sozialstaat." },
  ],
  sources: [
    "Ritter, G. A.: Der Sozialstaat, 1991",
    "Nipperdey, T.: Deutsche Geschichte 1866–1918, Bd. 1, 1990",
    "Deutsche Eroberung Lexikon: Saison 07 / Sozialgesetzgebung",
  ],
  questions: [
    q("In welchem Jahr wurde die Krankenversicherung eingeführt?", ["1871", "1883", "1890", "1914"], 1, "Erste große Säule."),
    q("Wann entstand die Unfallversicherung?", ["1883", "1884", "1889", "1878"], 1, "Nach der Krankenversicherung."),
    q("Wann kam die Invaliditäts- und Altersversicherung?", ["1883", "1884", "1889", "1918"], 2, "Dritte Säule der 1880er."),
    q("Wer war Reichskanzler zur Zeit dieser Gesetze?", ["Metternich", "Otto von Bismarck", "Hitler", "Adenauer"], 1, "Sozialgesetzgebung der 1880er."),
    q("Wen sicherten die Gesetze vor allem ab?", ["Nur den Adel ohne Arbeit", "Teile der Industriearbeiterschaft", "Nur Kolonialbeamte allein", "Nur das Militär ohne Zivilisten"], 1, "Soziale Frage der Industrie."),
    q("Was war der Charakter der Regelungen?", ["Nur freiwillige Almosen ohne Gesetz", "Staatliche Pflichtversicherungen", "Nur Kirchensteuer", "Nur Hanseprivilegien"], 1, "Gesetzliche Sozialversicherung."),
    q("Welche Versicherung kam zuerst?", ["Altersversicherung", "Krankenversicherung", "Nur Arbeitslosenversicherung 1927", "Nur Pflegeversicherung"], 1, "1883 vor Unfall und Alter."),
    q("Zu welchem Parent-Thema gehört die Sozialgesetzgebung?", ["Kolonialismus", "Industrie & Sozialstaat", "Julikrise", "Novemberrevolution"], 1, "Vertiefung Folge 1."),
  ],
  body: [
    "1883–1889 entstanden Kranken-, Unfall- sowie Invaliditäts- und Altersversicherung.",
    "Die Bismarcksche Sozialgesetzgebung gilt als frühe Grundlage des deutschen Sozialstaats.",
  ],
};
