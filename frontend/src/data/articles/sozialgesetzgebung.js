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
    image: "/articles/sozialgesetzgebung/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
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
      type: "p",
      text: "Die **Sozialversicherungen** der **1880er Jahre** sind ein Markenzeichen des Kaiserreichs – und ein früher Baustein des deutschen **Sozialstaats**.",
    },
    {
      type: "p",
      text: "Vertiefung zu [Industrie & Sozialstaat](/spiel/epoche/epoche-07/artikel/industrie-sozialstaat).",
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
      type: "p",
      text: "Die Gesetze schufen beitragsfinanzierte Versicherungen. Arbeitgeber und Arbeitnehmer waren je nach Zweig unterschiedlich beteiligt.",
    },
    { type: "h2", id: "kranken", text: "Krankenversicherung 1883" },
    {
      type: "p",
      text: "**1883** wurde die gesetzliche **Krankenversicherung** eingeführt. Sie sicherte Teile der Arbeiterschaft bei Krankheit ab und gilt als erste große Säule.",
    },
    {
      type: "p",
      text: "Damit reagierte der Staat auf Gesundheitsrisiken der Industriearbeit – und auf politischen Druck der sozialen Frage.",
    },
    { type: "h2", id: "unfall-alter", text: "Unfall 1884 und Alter 1889" },
    {
      type: "p",
      text: "**1884** folgte die **Unfallversicherung** für Arbeitsunfälle. **1889** kamen **Invaliditäts- und Altersversicherung** hinzu.",
    },
    {
      type: "p",
      text: "Zusammen bildeten die drei Gesetze den Kern der Bismarckschen Sozialversicherung – lange vor späteren Ausbauten im 20. Jahrhundert.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Zurück zu [Industrie & Sozialstaat](/spiel/epoche/epoche-07/artikel/industrie-sozialstaat). Folge 2 behandelt Kulturkampf und Sozialistengesetz.",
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
