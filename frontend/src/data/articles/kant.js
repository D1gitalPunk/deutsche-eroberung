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
    image: "/articles/kant/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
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
      type: "figure",
      src: "/articles/kant/hero.jpg",
      alt: "Immanuel Kant in Königsberg: Philosophie der Aufklärung und Vernunftkritik",
      width: 1200,
      height: 675,
      caption: "1724–1804 – denken in Ostpreußen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Während [Friedrich II.](/spiel/epoche/epoche-05/artikel/friedrich-ii-schlesien) Kriege führte und [Hubertusburg](/spiel/epoche/epoche-05/artikel/siebenjaehriger-krieg) die Großmacht Preußen bestätigte, dachte in **Königsberg** ein Professor die Bedingungen von Erkenntnis und Moral neu: **Immanuel Kant**.",
    },
    {
      type: "p",
      text: "Vertiefung zu [Deutsche Aufklärung](/spiel/epoche/epoche-05/artikel/aufklaerung-deutschland) – dort auch **Lessing** und **Mendelssohn**.",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Kant, I.: Kritik der reinen Vernunft (1781)** und **Kant, I.: Was ist Aufklärung? (1784)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Königsberg** – **Kritik der reinen Vernunft 1781** – **Was ist Aufklärung? 1784** – **Sapere aude** – **selbstverschuldete Unmündigkeit**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Kant (1724–1804)** ≠ Luther (1517) ≠ Marx (19. Jh.). **1781** (Kritik) ≠ **1784** (Aufklärungsaufsatz) – beide Daten oft getrennt abgefragt.",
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
      text: "Kant verließ Königsberg **kaum** – seine Wirkung war dennoch **europäisch**. Für Quizfragen: Ort **Königsberg**, nicht Berlin allein, nicht Paris oder Rom.",
    },
    {
      type: "p",
      text: "Quiz: Wann lebte Kant? → **1724–1804** – nicht 1640–1688, nicht 1517–1546 (Reformation).",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **Königsberg** · **1781 Kritik** · **1784 Sapere aude** · **Unmündigkeit überwinden**.",
    },
    {
      type: "p",
      text: "Parent-Artikel: [Deutsche Aufklärung](/spiel/epoche/epoche-05/artikel/aufklaerung-deutschland). Kant ist **Vertiefung** zu Folge 6, nicht eigenständige Epochenfolge.",
    },
    { type: "h2", id: "koenigsberg", text: "Leben in Königsberg" },
    {
      type: "figure",
      src: "/articles/kant/leben.jpg",
      alt: "Leben Immanuel Kants in Königsberg: Universität und Alltag",
      width: 1200,
      height: 675,
      caption: "Stadt, Universität, eingeschriebene Bürgerlichkeit.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Kant wurde **1724** in **Königsberg** geboren und starb dort **1804**. Er lehrte an der **Universität** und wurde zur festen Größe des städtischen Geisteslebens – Spaziergänge zur gleichen Stunde sind legendär.",
    },
    {
      type: "p",
      text: "**Königsberg** war **preußisch** – derselbe Raum, in dem 1701 die [Königskrönung](/spiel/epoche/epoche-05/artikel/koenig-in-preussen) stattgefunden hatte. Philosophie und Dynastie teilten die Stadt, nicht dasselbe Programm.",
    },
    {
      type: "p",
      text: "Quiz: Wo wirkte Kant? → **Königsberg** – Ostpreußen; heute **Kaliningrad**, historisch anderes Staatsgebiet.",
    },
    {
      type: "p",
      text: "Quiz: Verließ er Königsberg oft? → **Nein, er blieb weitgehend in Königsberg** – nicht „ständig um die Welt“, nicht als König oder General.",
    },
    {
      type: "p",
      text: "Kant stammte aus **Handwerkerfamilie** (Sattler), studierte Theologie und Philosophie, wurde **Dozent** und später **Professor für Logik und Metaphysik** – ein Bildungsweg ohne Adel, typisch für Aufklärungsgelehrte.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Königsberg** (Kant, Krönung 1701) ≠ **Weimar** (Klassik später) ≠ **Berlin** (Hauptstadt ohne Kant-Lebensmittelpunkt).",
    },
    {
      type: "p",
      text: "In Königsberg lernte und lehrte Kant **Newtonsche Naturwissenschaft**, **Rousseau** und die **deutsche Schulmetaphysik** – daraus wuchs die Frage, was der Verstand **überhaupt leisten kann**.",
    },
    { type: "h2", id: "kritik", text: "Kritik der reinen Vernunft 1781" },
    {
      type: "figure",
      src: "/articles/kant/kritik.jpg",
      alt: "Kritik der reinen Vernunft 1781: Erkenntnistheorie und Grenzen der Vernunft",
      width: 1200,
      height: 675,
      caption: "1781 – Grundbuch moderner Philosophie.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1781** erschien die **Kritik der reinen Vernunft**. Kant fragt, was Menschen **überhaupt erkennen können** und welche **Grenzen** die Vernunft hat – nicht nur, *was* wahr ist, sondern *wie* Erkenntnis möglich ist.",
    },
    {
      type: "p",
      text: "Quiz: Wann erschien die Kritik? → **1781** – nicht 1648, nicht 1740 (Friedrich II. Thron), nicht 1848.",
    },
    {
      type: "p",
      text: "Das Buch ist **schwierig** – für Schule und Quiz reicht der **Kern**: Jahr **1781**, Ort Königsberg, Thema **Vernunftkritik**, Begriff **transzendentale** Fragestellung (ohne ganze Werkanalyse).",
    },
    {
      type: "p",
      text: "Später folgten weitere „**Kritiken**“: **praktische Vernunft** (Moral, u. a. kategorischer Imperativ) und **Urteilskraft** (Ästhetik und Teleologie). Für das Spiel: **1781** bleibt die Hauptschulleitplan-Marke.",
    },
    {
      type: "p",
      text: "Kants berühmte Formel: Dinge, wie sie **erscheinen**, vs. Dinge **an sich** – ein Schulstoff-Klassiker; hier nur als Hinweis, dass die Kritik nicht bloß „Lexikon“ ist, sondern **Epochemache**.",
    },
    {
      type: "callout",
      title: "Zwei Jahre",
      text: "**1781** Kritik der reinen Vernunft · **1784** Was ist Aufklärung? – beide prägen Kants Image.",
    },
    { type: "h2", id: "aufklaerung", text: "Was ist Aufklärung? 1784" },
    {
      type: "figure",
      src: "/articles/kant/aufklaerung.jpg",
      alt: "Was ist Aufklärung? 1784: Sapere aude und Unmündigkeit",
      width: 1200,
      height: 675,
      caption: "Sapere aude – aus der Enge des Nur-Befehligen-Hörens.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Im Aufsatz **„Beantwortung der Frage: Was ist Aufklärung?“** (**1784**) definiert Kant Aufklärung als **Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit**. Das Motto: **Sapere aude** – habe Mut, dich deines eigenen Verstandes zu bedienen.",
    },
    {
      type: "p",
      text: "Quiz: Wann der Aufklärungsaufsatz? → **1784** – nicht 1701, nicht 1756, nicht 1763.",
    },
    {
      type: "p",
      text: "Quiz: Was bedeutet Sapere aude? → **Wage es, dich deines eigenen Verstandes zu bedienen** – nicht nur gehorchen, nicht nur beten oder Krieg führen.",
    },
    {
      type: "p",
      text: "Quiz: Wie definiert Kant Aufklärung? → **Als Ausgang aus selbstverschuldeter Unmündigkeit** – nicht Hofzeremoniell, nicht Steuerreform allein, nicht Heeresdrill.",
    },
    {
      type: "p",
      text: "**Unmündigkeit** ist bei Kant nicht Minderjährigkeit im Rechtssinn, sondern die **Faulheit und Feigheit**, sich des eigenen Verstands ohne fremde Leitung zu bedienen – Aufklärung ist also **Haltung**, nicht nur Buchwissen.",
    },
    {
      type: "p",
      text: "Kant betont **öffentlichen Gebrauch der Vernunft** (als Gelehrter für die Welt) vs. **privaten** (als Beamter im Dienst) – eine Nuance, die erklärt, warum Aufklärung und absolutistischer Staat **koexistieren konnten**.",
    },
    {
      type: "callout",
      title: "Lessing & Mendelssohn",
      text: "Parallel: [Lessing](/spiel/epoche/epoche-05/artikel/aufklaerung-deutschland) (Nathan, Toleranz) und Mendelssohn (Haskala) – Kant liefert die **philosophische Definition** der Epoche.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Mit Kant, Lessing und Mendelssohn endet die Inhaltsachse dieser [Saison](/spiel/epoche/epoche-05). **Heer, König und Denker** stehen für dasselbe 18. Jahrhundert.",
    },
    {
      type: "p",
      text: "Die nächste Epoche führt zu **Napoleon** und der Neuordnung Deutschlands – Kants philosophische **Freiheit** und politische **Revolution** werden dort auf harte Probe gestellt.",
    },
    {
      type: "p",
      text: "Quiz: Parent-Artikel? → **[Deutsche Aufklärung](/spiel/epoche/epoche-05/artikel/aufklaerung-deutschland)** – nicht Westfälischer Friede, nicht Siebenjähriger Krieg allein, nicht Luther.",
    },
    {
      type: "p",
      text: "Drei Punkte: **Königsberg** – **1781 / 1784** – **Sapere aude**. Dann: Wissen beweisen.",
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