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
    image: "/articles/aufklaerung-deutschland/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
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
      type: "p",
      text: "Während Fürsten Heere und Staaten bauten, stritten Gelehrte um **Vernunft** und **Toleranz**. Die **deutsche Aufklärung** ist Teil derselben Epoche – aber kein bloßes Hofprogramm.",
    },
    {
      type: "p",
      text: "Folge 6 der [Saison Absolutismus & Aufstieg Preußens](/spiel/epoche/epoche-05). Vertiefung: [Immanuel Kant](/spiel/epoche/epoche-05/artikel/kant).",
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
      text: "Aufklärung ist europäisch (u. a. Frankreich, Schottland, deutsche Länder) – hier der Fokus auf **Kant, Lessing, Mendelssohn**.",
    },
    { type: "h2", id: "kant-lessing", text: "Kant und Lessing" },
    {
      type: "p",
      text: "**Immanuel Kant** (1724–1804) lehrte in **Königsberg**. In seinem Aufsatz „Beantwortung der Frage: Was ist Aufklärung?“ (1784) formulierte er das Motto **„Sapere aude“** – wage es, dich deines eigenen Verstandes zu bedienen.",
    },
    {
      type: "p",
      text: "**Gotthold Ephraim Lessing** wirkte als Dramatiker und Kritiker. Sein Drama **„Nathan der Weise“ (1779)** wirbt mit der Ringparabel für religiöse **Toleranz** zwischen Judentum, Christentum und Islam.",
    },
    { type: "h2", id: "mendelssohn", text: "Mendelssohn und Toleranz" },
    {
      type: "p",
      text: "**Moses Mendelssohn** (1729–1786) war führender Vertreter der jüdischen Aufklärung (**Haskala**). Er argumentierte für Vernunftreligion und bürgerliche Rechte und war mit Lessing befreundet.",
    },
    {
      type: "p",
      text: "Toleranz meint hier nicht Beliebigkeit, sondern die Forderung, Menschen unterschiedlicher Religion mit Vernunft und Recht zu behandeln – ein Kernthema der Epoche.",
    },
    { type: "h2", id: "absolutismus", text: "Aufklärung und Fürstenmacht" },
    {
      type: "p",
      text: "Manche Fürsten übernahmen Reformideen (Schulen, Recht, Wirtschaft) und blieben zugleich Absolutisten – **aufgeklärter Absolutismus**. Kant und Lessing lieferten Kritik und Maßstäbe, keine Garantie freier Verfassungen.",
    },
    {
      type: "p",
      text: "Für Spiel und Schule: Aufklärung = Vernunft und Toleranz; Absolutismus = Fürstenmacht. Beides gehört in diese Saison, ohne eines auf das andere zu reduzieren.",
    },
    { type: "h2", id: "weiter", text: "Bilanz der Saison" },
    {
      type: "p",
      text: "Von Westfalen 1648 über Brandenburg-Preußen bis Kant und Lessing: Territoriale Souveränität, Großmacht Preußen und Aufklärungsdenken prägen den Weg ins 19. Jahrhundert.",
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
