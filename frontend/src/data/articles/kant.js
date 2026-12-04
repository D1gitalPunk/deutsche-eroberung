import { q } from "@/data/helpers";

/** SEO long-form article: Immanuel Kant (Saison 05 / Folge 6 Vertiefung) */
export const ARTICLE_KANT = {
  id: "kant",
  episode: "e05-6",
  parent: "aufklaerung-deutschland",
  title: "Immanuel Kant",
  headline: "Königsberg: Vernunftkritik und „Sapere aude“",
  summary:
    "Immanuel Kant (1724–1804) lehrte in Königsberg. Seine Kritik der reinen Vernunft (1781) und der Aufsatz „Was ist Aufklärung?“ (1784) mit dem Motto „Sapere aude“ prägen das Bild der deutschen Aufklärung.",
  seo: {
    title: "Immanuel Kant Königsberg: Sapere aude | Deutsche Eroberung",
    description:
      "Kant in Königsberg: Kritik der reinen Vernunft 1781, Aufklärungsaufsatz 1784, Sapere aude – Kernfakten für Schule und Quiz.",
    image: "/articles/kant/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wer war Immanuel Kant?",
    text:
      "Immanuel Kant (1724–1804) war Philosoph in Königsberg. Er gilt als Zentralgestalt der deutschen Aufklärung; bekannt sind die Kritik der reinen Vernunft (1781) und das Motto „Sapere aude“ aus dem Aufklärungsaufsatz von 1784.",
  },
  takeaways: [
    "Kant lebte 1724–1804 und wirkte in Königsberg.",
    "Kritik der reinen Vernunft erschien 1781.",
    "1784: Aufsatz „Was ist Aufklärung?“ mit „Sapere aude“.",
    "Aufklärung heißt bei ihm Ausgang aus selbstverschuldeter Unmündigkeit.",
    "Vertiefung zur Folge Deutsche Aufklärung.",
  ],
  glossary: [
    { term: "Königsberg", text: "Wirkungsort Kants; damals Hauptstadt Ostpreußens." },
    { term: "Kritik der reinen Vernunft", text: "Hauptwerk Kants von 1781 zur Erkenntnistheorie." },
    { term: "Sapere aude", text: "„Wage es, weise zu sein“ / eigenen Verstand zu gebrauchen." },
    { term: "Unmündigkeit", text: "Bei Kant: Unvermögen, sich ohne Leitung eines anderen des Verstandes zu bedienen." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Während Friedrich II. Kriege führte, dachte in **Königsberg** ein Professor die Bedingungen von Erkenntnis und Moral neu: **Immanuel Kant**.",
    },
    {
      type: "p",
      text: "Vertiefung zu [Deutsche Aufklärung](/spiel/epoche/epoche-05/artikel/aufklaerung-deutschland).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Kant" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Leben", "1724–1804"],
        ["Ort", "Königsberg"],
        ["Hauptwerk (Erkenntnis)", "Kritik der reinen Vernunft (1781)"],
        ["Aufklärungsaufsatz", "1784"],
        ["Motto", "Sapere aude"],
        ["Definition", "Ausgang aus selbstverschuldeter Unmündigkeit"],
      ],
    },
    {
      type: "p",
      text: "Kant verließ Königsberg kaum – seine Wirkung war dennoch europäisch.",
    },
    { type: "h2", id: "koenigsberg", text: "Leben in Königsberg" },
    {
      type: "p",
      text: "Kant wurde **1724** in **Königsberg** geboren und starb dort **1804**. Er lehrte an der Universität und wurde zur festen Größe des städtischen Geisteslebens.",
    },
    {
      type: "p",
      text: "Königsberg war preußisch – derselbe Raum, in dem 1701 die Königskrönung stattgefunden hatte.",
    },
    { type: "h2", id: "kritik", text: "Kritik der reinen Vernunft 1781" },
    {
      type: "p",
      text: "1781 erschien die **Kritik der reinen Vernunft**. Kant fragt, was Menschen überhaupt erkennen können und welche Grenzen die Vernunft hat – ein Grundbuch der modernen Philosophie.",
    },
    {
      type: "p",
      text: "Später folgten weitere „Kritiken“ (u. a. praktische Vernunft, Urteilskraft). Für Schule und Quiz reicht der Kern: **1781**, Königsberg, Vernunftkritik.",
    },
    { type: "h2", id: "aufklaerung", text: "Was ist Aufklärung? 1784" },
    {
      type: "p",
      text: "Im Aufsatz **1784** definiert Kant Aufklärung als **Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit**. Das Motto: **Sapere aude**.",
    },
    {
      type: "p",
      text: "Damit wird Aufklärung nicht nur Gelehrtenwissen, sondern eine Haltung: selbst denken, öffentlich argumentieren – im Rahmen der damaligen Ordnung.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Mit Kant, Lessing und Mendelssohn endet die Inhaltsachse dieser Saison. Die nächste Epoche führt zu Napoleon und der Neuordnung Deutschlands.",
    },
  ],
  faq: [
    { q: "Wo wirkte Kant?", a: "In Königsberg." },
    { q: "Wann erschien die Kritik der reinen Vernunft?", a: "1781." },
    { q: "Was ist Sapere aude?", a: "Das Motto: Wage es, dich deines eigenen Verstandes zu bedienen." },
    { q: "Wie definiert Kant Aufklärung?", a: "Als Ausgang aus selbstverschuldeter Unmündigkeit." },
  ],
  sources: [
    "Kant, I.: Kritik der reinen Vernunft, 1781",
    "Kant, I.: Beantwortung der Frage: Was ist Aufklärung?, 1784",
    "Deutsche Eroberung Lexikon: Saison 05 / Kant",
  ],
  questions: [
    q("Wann lebte Immanuel Kant?", ["1640–1688", "1724–1804", "1815–1898", "1517–1546"], 1, "Philosoph der Aufklärung."),
    q("Wo wirkte Kant?", ["Berlin allein", "Königsberg", "Paris", "Rom"], 1, "Ostpreußen."),
    q("Wann erschien die Kritik der reinen Vernunft?", ["1648", "1740", "1781", "1848"], 2, "Hauptwerk zur Erkenntnistheorie."),
    q("Wann erschien Kants Aufklärungsaufsatz?", ["1701", "1756", "1784", "1763"], 2, "Mit dem Motto Sapere aude."),
    q("Was bedeutet Sapere aude?", ["Nur gehorchen", "Wage es, dich deines eigenen Verstandes zu bedienen", "Nur Krieg", "Nur beten"], 1, "Motto der Aufklärung."),
    q("Wie definiert Kant Aufklärung?", ["Als bloßes Hofzeremoniell", "Als Ausgang aus selbstverschuldeter Unmündigkeit", "Als nur Steuerreform", "Als nur Heeresdrill"], 1, "Aufsatz 1784."),
    q("Zu welchem Parent-Artikel gehört Kant?", ["Westfälischer Friede", "Deutsche Aufklärung", "Siebenjähriger Krieg", "Luther"], 1, "Vertiefung Folge 6."),
    q("Verließ Kant Königsberg oft für große Reisen?", ["Ja, ständig um die Welt", "Nein, er blieb weitgehend in Königsberg", "Nur als König", "Nur als General"], 1, "Lokale Wirkung, europäische Ausstrahlung."),
  ],
  body: [
    "Immanuel Kant (1724–1804) lehrte in Königsberg und prägte die deutsche Aufklärung.",
    "Kritik der reinen Vernunft 1781 und „Sapere aude“ 1784 sind seine bekanntesten Marken.",
  ],
};
