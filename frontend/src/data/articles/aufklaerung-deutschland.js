import { q } from "@/data/helpers";

/** SEO long-form article: Deutsche Aufklärung (Saison 05 / Folge 6) */
export const ARTICLE_AUFKLAERUNG_DEUTSCHLAND = {
  id: "aufklaerung-deutschland",
  episode: "e05-6",
  parent: null,
  title: "Deutsche Aufklärung",
  headline: "Vernunft und Toleranz: Kant, Lessing, Mendelssohn",
  summary:
    "Im 18. Jahrhundert prägte die Aufklärung auch die deutschen Länder: Immanuel Kant in Königsberg, Gotthold Ephraim Lessing und Moses Mendelssohn standen für Vernunft, Kritik und religiöse Toleranz – parallel zum aufgeklärten Absolutismus der Fürsten.",
  seo: {
    title: "Deutsche Aufklärung: Kant, Lessing, Mendelssohn | Deutsche Eroberung",
    description:
      "Deutsche Aufklärung im 18. Jahrhundert: Kant in Königsberg, Lessings Nathan, Mendelssohn und Toleranz – faktisch erklärt.",
    image: "/articles/aufklaerung-deutschland/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was war die deutsche Aufklärung?",
    text:
      "Die Aufklärung war eine europäische Bewegung des 17./18. Jahrhunderts, die Vernunft, Kritik und Bildung betonte. In den deutschen Ländern standen Kant, Lessing und Mendelssohn für Philosophie, Literatur und religiöse Toleranz.",
  },
  takeaways: [
    "Aufklärung: Betonung von Vernunft, Kritik und Bildung im 18. Jahrhundert.",
    "Immanuel Kant wirkte in Königsberg; Motto „Sapere aude“.",
    "Lessing schrieb u. a. „Nathan der Weise“ (1779) über Toleranz.",
    "Moses Mendelssohn: zentrale Figur der jüdischen Aufklärung (Haskala).",
    "Aufklärung und aufgeklärter Absolutismus liefen parallel, aber nicht identisch.",
  ],
  glossary: [
    { term: "Aufklärung", text: "Geistige Bewegung: Vernunft, Kritik, Bildung statt blinder Autorität." },
    { term: "Kant", text: "Immanuel Kant (1724–1804); Philosoph in Königsberg." },
    { term: "Lessing", text: "Gotthold Ephraim Lessing (1729–1781); Dramatiker und Kritiker." },
    { term: "Mendelssohn", text: "Moses Mendelssohn (1729–1786); Philosoph der Haskala." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/aufklaerung-deutschland/hero.jpg",
      alt: "Deutsche Aufklärung: Vernunft, Toleranz und Köpfe des 18. Jahrhunderts",
      width: 1200,
      height: 675,
      caption: "18. Jahrhundert – denken, kritisieren, tolerieren.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Während Fürsten Heere und Staaten bauten – etwa im [Siebenjährigen Krieg](/spiel/epoche/epoche-05/artikel/siebenjaehriger-krieg) oder unter [Friedrich II.](/spiel/epoche/epoche-05/artikel/friedrich-ii-schlesien) – stritten Gelehrte um **Vernunft** und **Toleranz**. Die **deutsche Aufklärung** ist Teil derselben Epoche – aber kein bloßes Hofprogramm.",
    },
    {
      type: "p",
      text: "Folge 6 der [Saison Absolutismus & Aufstieg Preußens](/spiel/epoche/epoche-05). Vertiefung: [Immanuel Kant](/spiel/epoche/epoche-05/artikel/kant).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Schneiders, W.: Das Zeitalter der Aufklärung (1997)** und **Kant, I.: Was ist Aufklärung? (1784)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Kant Königsberg** – **„Sapere aude“ 1784** – **Lessing Nathan 1779** – **Mendelssohn / Haskala** – **aufgeklärter Absolutismus ≠ Demokratie**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Kant (Königsberg, Philosoph)** ≠ **Kant als Ort** vs. **Berlin/Weimar** als falsche Quiz-Antworten. **Nathan der Weise** ≠ **Faust** (Goethe) ≠ **Die Räuber** (Schiller). **Haskala** = jüdische Aufklärung, nicht „nur Islam“.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Aufklärung" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Epoche", "vor allem 18. Jahrhundert"],
        ["Leitideen", "Vernunft, Kritik, Bildung, Toleranz"],
        ["Kant", "Königsberg; „Sapere aude“"],
        ["Lessing", "u. a. Nathan der Weise (1779)"],
        ["Mendelssohn", "Haskala / jüdische Aufklärung"],
        ["Bezug Preußen", "parallel zum aufgeklärten Absolutismus"],
      ],
    },
    {
      type: "p",
      text: "Aufklärung ist **europäisch** (u. a. Frankreich mit Voltaire und Encyclopédie, Schottland, England) – hier der Fokus auf **Kant, Lessing, Mendelssohn** in den deutschen Ländern und im preußischen Raum.",
    },
    {
      type: "p",
      text: "Quiz: Wo Kant? → **Königsberg** – nicht Weimar (Goethe/Schiller später), nicht Paris, nicht Wien allein.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **Vernunft** · **Sapere aude** · **Nathan 1779** · **Mendelssohn / Haskala**.",
    },
      {
      type: "p",
      text: "Die Aufklärung kritisiert **Aberglauben, Standeswillkür und religiöse Intoleranz** – ohne die Monarchie automatisch abzuschaffen. Deshalb läuft sie **parallel** zum [aufgeklärten Absolutismus](/spiel/epoche/epoche-05/artikel/friedrich-ii-schlesien).",
    },
    { type: "h2", id: "kant-lessing", text: "Kant und Lessing" },
    {
      type: "figure",
      src: "/articles/aufklaerung-deutschland/sapere.jpg",
      alt: "Sapere aude: Kant und Lessing als Stimmen der deutschen Aufklärung",
      width: 1200,
      height: 675,
      caption: "Eigenen Verstand gebrauchen – Kern der Aufklärung.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**Immanuel Kant** (1724–1804) lehrte in **Königsberg**. In seinem Aufsatz „Beantwortung der Frage: Was ist Aufklärung?“ (**1784**) formulierte er das Motto **„Sapere aude“** – wage es, dich deines eigenen Verstandes zu bedienen.",
    },
    {
      type: "p",
      text: "Quiz: „Was bedeutet Sapere aude?“ → **Wage es, dich deines eigenen Verstandes zu bedienen** – nicht „gehorche dem König“, nicht „nur Latein lernen“.",
    },
    {
      type: "p",
      text: "Quiz: „Jahr Kants Aufklärungsaufsatz?“ → **1784** – nicht 1756 (Siebenjähriger Krieg), nicht 1701 (Krönung), nicht 1815.",
    },
    {
      type: "p",
      text: "**Gotthold Ephraim Lessing** (1729–1781) wirkte als Dramatiker, Literaturkritiker und Publizist. Seine Streitschriften (z. B. mit dem Theologen **Goeze**) verteidigten **freies Denken** in Religion und Kunst.",
    },
    {
      type: "p",
      text: "Sein Drama **„Nathan der Weise“ (1779)** wirbt mit der **Ringparabel** für religiöse **Toleranz** zwischen Judentum, Christentum und Islam – ein Lehrstück für den Unterricht, oft missverstanden als bloße Fabel ohne politischen Kontext.",
    },
    {
      type: "p",
      text: "Quiz: „Welches Lessing-Drama?“ → **Nathan der Weise** – nicht Faust, nicht Wilhelm Tell, nicht Die Räuber.",
    },
    {
      type: "p",
      text: "Quiz: „Wann Nathan?“ → **1779** – nicht 1648, nicht 1701, nicht 1848.",
    },
    {
      type: "callout",
      title: "Vertiefung",
      text: "Einzelartikel [Immanuel Kant](/spiel/epoche/epoche-05/artikel/kant) zu Königsberg, Kritik der reinen Vernunft (1781) und Aufklärungsdefinition.",
    },
    { type: "h2", id: "mendelssohn", text: "Mendelssohn und Toleranz" },
    {
      type: "figure",
      src: "/articles/aufklaerung-deutschland/mendelssohn.jpg",
      alt: "Moses Mendelssohn: Haskala und religiöse Toleranz in der deutschen Aufklärung",
      width: 1200,
      height: 675,
      caption: "Jüdische Aufklärung – Brücke zwischen Glauben und Vernunft.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Moses Mendelssohn** (1729–1786) war führender Vertreter der jüdischen Aufklärung (**Haskala**). Er argumentierte für **Vernunftreligion**, Bildung und **bürgerliche Rechte** und war mit Lessing befreundet – Lessings Text „Die Juden“ und die Figur **Nathan** stehen in diesem Freundschafts- und Streitkontext.",
    },
    {
      type: "p",
      text: "Quiz: „Wer war Mendelssohn?“ → **Philosoph der Haskala / jüdischen Aufklärung** – nicht General, nicht Kurfürst, nicht Papst.",
    },
    {
      type: "p",
      text: "Quiz: „Was betonte die Aufklärung?“ → **Vernunft, Kritik und Bildung** – nicht nur Feudalrecht, nicht nur Kreuzzüge, nicht Aberglauben als Programm.",
    },
    {
      type: "p",
      text: "**Toleranz** meint hier nicht Beliebigkeit („alles gilt gleich“), sondern die Forderung, Menschen unterschiedlicher Religion mit **Vernunft, Recht und Würde** zu behandeln – ein Kernthema gegen Diskriminierung und Zwangsbekehrung.",
    },
    {
      type: "p",
      text: "Mendelssohn übersetzte die **Torah** ins Deutsche und mahnte Juden zur Bildung in der Mehrheitsgesellschaft – ohne den jüdischen Glauben pauschal aufzugeben.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Haskala** (jüdische Aufklärung) ≠ **nur** christliche Kirchenreform ≠ **nur** französische Revolution später.",
    },
    { type: "h2", id: "absolutismus", text: "Aufklärung und Fürstenmacht" },
    {
      type: "figure",
      src: "/articles/aufklaerung-deutschland/lessing.jpg",
      alt: "Salonkultur und literarische Aufklärung neben Fürstenmacht im 18. Jahrhundert",
      width: 1200,
      height: 675,
      caption: "Gelehrte und Salons – nicht nur Schloss und Parade.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Manche Fürsten übernahmen Aufklärungsideen (Schulen, Recht, Wirtschaft, Toleranzedikte) und blieben zugleich **Absolutisten** – das nennt man **aufgeklärten Absolutismus**. Friedrich II., **Joseph II.** in Wien oder **Karl Friedrich** in Baden stehen oft im Vergleich.",
    },
    {
      type: "p",
      text: "Quiz: „Was ist aufgeklärter Absolutismus?“ → **Reformen von oben bei bleibender Fürstenmacht** – nicht Ende jeder Herrschaft, nicht „nur Demokratie“, nicht Anarchie.",
    },
    {
      type: "p",
      text: "Kant und Lessing lieferten **Kritik und Maßstäbe** für öffentliches Denken – keine Garantie freier Verfassungen oder Menschenrechte wie 1948. **Salons**, Zeitschriften und Lesegesellschaften bildeten ein **öffentliches** Gegenpol zum Hof.",
    },
    {
      type: "p",
      text: "In Städten wie **Berlin** wirkten Mendelssohn und Lessing; in **Königsberg** Kant – preußische Hoheit und Aufklärung **koexistierten**, widersprachen sich aber bei Zensur und Krieg.",
    },
    {
      type: "p",
      text: "Für Spiel und Schule: **Aufklärung** = Vernunft und Toleranz; **Absolutismus** = Fürstenmacht. Beides gehört in diese Saison, ohne eines auf das andere zu reduzieren.",
    },
    {
      type: "callout",
      title: "Saison-Bogen",
      text: "Von [Westfälischem Frieden](/spiel/epoche/epoche-04) über [Großen Kurfürsten](/spiel/epoche/epoche-05/artikel/grosser-kurfuerst) und [Siebenjährigen Krieg](/spiel/epoche/epoche-05/artikel/siebenjaehriger-krieg) bis Kant – Territorium, Heer und Denken.",
    },
    { type: "h2", id: "weiter", text: "Bilanz der Saison" },
    {
      type: "p",
      text: "Von Westfalen 1648 über Brandenburg-Preußen bis Kant und Lessing: Territoriale Souveränität, **Großmacht Preußen** und Aufklärungsdenken prägen den Weg ins 19. Jahrhundert.",
    },
    {
      type: "p",
      text: "Die nächste Epoche führt zu **Napoleon** und der Neuordnung Deutschlands – Aufklärung und Revolution werden dort aufs Extrem getestet.",
    },
    {
      type: "p",
      text: "Drei Punkte: **Kant / Sapere aude** – **Nathan / Toleranz** – **Mendelssohn / Haskala**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wo wirkte Kant?", a: "In Königsberg." },
    { q: "Was bedeutet „Sapere aude“?", a: "Wage es, dich deines eigenen Verstandes zu bedienen." },
    { q: "Welches Drama Lessings wirbt für Toleranz?", a: "Nathan der Weise (1779)." },
    { q: "Wer war Moses Mendelssohn?", a: "Philosoph der jüdischen Aufklärung (Haskala)." },
  ],
  sources: [
    "Schneiders, W.: Das Zeitalter der Aufklärung, 1997",
    "Kant, I.: Beantwortung der Frage: Was ist Aufklärung?, 1784",
    "Deutsche Eroberung Lexikon: Saison 05 / Deutsche Aufklärung",
  ],
  questions: [
    q("Wo wirkte Immanuel Kant?", ["Weimar", "Königsberg", "Wien", "Paris"], 1, "Ostpreußen."),
    q("Was bedeutet „Sapere aude“?", ["Gehorche dem König", "Wage es, dich deines eigenen Verstandes zu bedienen", "Nur Krieg führen", "Nur Latein lernen"], 1, "Motto der Aufklärung bei Kant 1784."),
    q("Welches Drama Lessings thematisiert Toleranz?", ["Faust", "Nathan der Weise", "Die Räuber", "Wilhelm Tell"], 1, "1779; Ringparabel."),
    q("Wann erschien „Nathan der Weise“?", ["1648", "1701", "1779", "1848"], 2, "Lessing."),
    q("Wer war Moses Mendelssohn?", ["Nur ein General", "Philosoph der Haskala / jüdischen Aufklärung", "Nur ein Kurfürst", "Nur ein Papst"], 1, "Freund Lessings."),
    q("Was betonte die Aufklärung besonders?", ["Nur Aberglaube", "Vernunft, Kritik und Bildung", "Nur Feudalrecht", "Nur Kreuzzüge"], 1, "Europäische Bewegung des 18. Jh."),
    q("Was ist aufgeklärter Absolutismus?", ["Ende jeder Herrschaft", "Reformen von oben bei bleibender Fürstenmacht", "Nur Demokratie", "Nur Anarchie"], 1, "Parallel zur Geistesbewegung."),
    q("In welchem Jahr erschien Kants Aufklärungsaufsatz mit „Sapere aude“?", ["1740", "1756", "1784", "1815"], 2, "Beantwortung der Frage: Was ist Aufklärung?"),
  ],
  body: [
    "Die deutsche Aufklärung des 18. Jahrhunderts betonte Vernunft, Kritik und Toleranz.",
    "Kant in Königsberg, Lessings Nathan der Weise und Mendelssohn (Haskala) sind zentrale Namen.",
  ],
};