import { q } from "@/data/helpers";

/** SEO long-form article: Das Konzil von Konstanz (Saison 03 / Folge 5) */
export const ARTICLE_KONSTANZ = {
  id: "konstanz",
  episode: "e03-5",
  parent: null,
  title: "Das Konzil von Konstanz (1414–1418)",
  headline: "Konstanz 1414–1418: Drei Päpste, Martin V. und Jan Hus",
  summary:
    "Zeitweise beanspruchten drei Päpste die Kirchenführung. Das Konzil von Konstanz (1414–1418) wählte 1417 mit Martin V. einen allgemein anerkannten Papst. Jan Hus wurde 1415 trotz Geleit als Ketzer verbrannt; danach brachen die Hussitenkriege aus.",
  seo: {
    title: "Konzil von Konstanz: Hus & Martin V. | Deutsche Eroberung",
    description:
      "Konzil von Konstanz 1414–1418: Ende der Kirchenspaltung mit Martin V. 1417, Verbrennung des Jan Hus 1415 und Beginn der Hussitenkriege.",
    image: "/articles/konstanz/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was leistete das Konzil von Konstanz?",
    text:
      "Auf Betreiben König Sigismunds tagte 1414–1418 in Konstanz ein Konzil, das die Kirchenspaltung mit mehreren Päpsten beendete und 1417 Martin V. wählte. 1415 wurde Jan Hus trotz zugesichertem Geleit verbrannt; in Böhmen folgten die Hussitenkriege.",
  },
  takeaways: [
    "Konzil tagte 1414–1418 auf Betreiben König Sigismunds.",
    "Problem: Kirchenspaltung mit zeitweise drei Päpsten.",
    "1417 Wahl Martins V. als allgemein anerkannter Papst.",
    "1415: Jan Hus trotz Geleit als Ketzer verbrannt.",
    "Danach Hussitenkriege in Böhmen (bis in die 1430er).",
  ],
  glossary: [
    { term: "Kirchenspaltung", text: "Zustand mit mehreren konkurrierenden Päpsten; Anlass des Konzils." },
    { term: "Martin V.", text: "1417 gewählter, allgemein anerkannter Papst." },
    { term: "Jan Hus", text: "Böhmischer Reformer; 1415 in Konstanz verbrannt." },
    { term: "Hussitenkriege", text: "Kriege in Böhmen nach dem Tod des Hus; bis in die 1430er Jahre." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Während [Universitäten](/spiel/epoche/epoche-03/artikel/universitaeten) Wissen ordnen, ringt die lateinische Kirche um **Einheit**. In **Konstanz** tagt 1414–1418 ein Konzil mit welthistorischer Wirkung.",
    },
    {
      type: "p",
      text: "Folge 5 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Konzil von Konstanz" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Zeit", "1414–1418"],
        ["Initiator", "König Sigismund"],
        ["Problem", "Mehrere Päpste / Kirchenspaltung"],
        ["Lösung 1417", "Wahl Martins V."],
        ["Hus", "1415 verbrannt"],
        ["Folge", "Hussitenkriege"],
      ],
    },
    { type: "h2", id: "drei-paepste", text: "Drei Päpste – eine Krise" },
    {
      type: "p",
      text: "Zeitweise beanspruchen **drei Päpste** die Kirchenführung. Das ist die **Kirchenspaltung**, die das Konzil lösen soll – nicht der Investiturstreit, nicht die Pest, nicht der Hundertjährige Krieg als Hauptaufgabe.",
    },
    {
      type: "p",
      text: "Auf Betreiben **König Sigismunds** tritt das Konzil in Konstanz zusammen.",
    },
    { type: "h2", id: "martin-v", text: "1417: Martin V." },
    {
      type: "p",
      text: "**1417** wählt das Konzil mit **Martin V.** einen **allgemein anerkannten Papst**. Damit endet die Spaltung der Papstwürde in der hier behandelten Form.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Konzilszeit = **1414–1418**, Papst = **Martin V.**, Jahr der Wahl = **1417**.",
    },
    { type: "h2", id: "hus", text: "Jan Hus 1415 und die Hussitenkriege" },
    {
      type: "p",
      text: "Der böhmische Reformer **Jan Hus** wird **1415** trotz zugesichertem **Geleit** als Ketzer **verbrannt**. Daraufhin brechen in Böhmen die **Hussitenkriege** aus; sie dauern bis in die **1430er** Jahre.",
    },
    {
      type: "callout",
      title: "Nicht Luther",
      text: "1415 = Jan Hus in Konstanz. Martin Luther gehört ins 16. Jahrhundert. John Wyclif und Thomas Müntzer sind andere Figuren – Quiz-Falle vermeiden.",
    },
    { type: "h2", id: "quellen", text: "Wie wir das wissen" },
    {
      type: "p",
      text: "Vertiefend u. a. **Braun, K.-H. u. a. (Hg.): Das Konstanzer Konzil (2013)** und das **Rosgartenmuseum Konstanz**. Konzilsakten und Chroniken dokumentieren Ablauf, Hus-Prozess und Papstwahl.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Folge 6 führt an die Neuzeit: [Gutenberg](/spiel/epoche/epoche-03/artikel/gutenberg) und [Maximilian I.](/spiel/epoche/epoche-03/artikel/maximilian).",
    },
    {
      type: "p",
      text: "Drei Punkte: 1414–1418; Martin V. 1417; Hus 1415 und Hussitenkriege. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann tagte das Konzil von Konstanz?", a: "1414–1418, auf Betreiben König Sigismunds." },
    { q: "Welches Problem löste das Konzil?", a: "Die Kirchenspaltung mit mehreren Päpsten; 1417 wurde Martin V. gewählt." },
    { q: "Welcher Reformer wurde 1415 verbrannt?", a: "Jan Hus, trotz zugesichertem Geleit." },
    { q: "Welche Kriege folgten in Böhmen?", a: "Die Hussitenkriege." },
  ],
  sources: [
    "Rosgartenmuseum Konstanz",
    "Braun, K.-H. u. a. (Hg.): Das Konstanzer Konzil, 2013",
    "Deutsche Eroberung Lexikon: Saison 03 / Folge 5",
  ],
  questions: [
    q("Wann tagte das Konzil von Konstanz?", ["1348–1351", "1414–1418", "1517–1521", "1545–1563"], 1, "Auf Betreiben König Sigismunds."),
    q("Welches Problem löste das Konzil?", ["Den Investiturstreit", "Die Kirchenspaltung mit mehreren Päpsten", "Die Pest", "Den Hundertjährigen Krieg"], 1, "1417 wurde Martin V. gewählt."),
    q("Welcher Reformer wurde 1415 in Konstanz verbrannt?", ["Martin Luther", "Jan Hus", "John Wyclif", "Thomas Müntzer"], 1, "Trotz zugesichertem freien Geleit."),
    q("Welche Kriege folgten in Böhmen?", ["Bauernkriege", "Hussitenkriege", "Schmalkaldischer Krieg", "Rosenkriege"], 1, "Sie dauerten bis in die 1430er Jahre."),
    q("Wer wurde 1417 zum allgemein anerkannten Papst gewählt?", ["Martin V.", "Leo X.", "Gregor VII.", "Johannes XII."], 0, "Ende der Spaltung."),
    q("Auf wessen Betreiben trat das Konzil zusammen?", ["König Sigismund", "Karl IV.", "Rudolf von Habsburg", "Gutenberg"], 0, "Römisch-deutscher König."),
    q("Was war Jan Hus trotz Geleit vorgeworfen worden?", ["Ketzerei", "Piraterie", "Brunnenvergiftung", "Fehde"], 0, "Als Ketzer verbrannt."),
    q("Bis wann dauerten die Hussitenkriege etwa?", ["Bis in die 1430er Jahre", "Bis 1356", "Bis 1273", "Bis 1495"], 0, "Nachwirkungen in Böhmen."),
  ],
  body: [
    "Zeitweise beanspruchten drei Päpste die Kirchenführung. Auf Betreiben König Sigismunds trat in Konstanz ein Konzil zusammen, das 1417 mit Martin V. einen allgemein anerkannten Papst wählte.",
    "Der böhmische Reformer Jan Hus wurde 1415 trotz zugesichertem Geleit als Ketzer verbrannt. Daraufhin brachen in Böhmen die Hussitenkriege aus.",
  ],
};
