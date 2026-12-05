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
    image: "/articles/konstanz/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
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
      type: "figure",
      src: "/articles/konstanz/hero.jpg",
      alt: "Konzil von Konstanz 1414–1418: Kirchenspaltung, Martin V. und Jan Hus",
      width: 1200,
      height: 675,
      caption: "1414–1418 – drei Päpste – Hus und Martin V.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Während [Universitäten](/spiel/epoche/epoche-03/artikel/universitaeten) Wissen ordnen, ringt die lateinische Kirche um **Einheit**. In **Konstanz** tagt **1414–1418** ein Konzil mit welthistorischer Wirkung – auf Betreiben **König Sigismunds**.",
    },
    {
      type: "p",
      text: "Folge 5 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03). Die [Pest](/spiel/epoche/epoche-03/artikel/pest) liegt zeitlich davor; [Gutenberg](/spiel/epoche/epoche-03/artikel/gutenberg) und [Maximilian I.](/spiel/epoche/epoche-03/artikel/maximilian) folgen am Saisonende.",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Braun, K.-H. u. a. (Hg.): Das Konstanzer Konzil (2013)** und das **Rosgartenmuseum Konstanz**. Konzilsakten und Chroniken dokumentieren Ablauf, Hus-Prozess und Papstwahl.",
    },
    {
      type: "p",
      text: "Merkspruch: **1414–1418** – **drei Päpste** (Spaltung) – **Martin V. 1417** – **Hus 1415** – **Hussitenkriege** in Böhmen.",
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
    {
      type: "p",
      text: "Quiz-Fallen: **1414–1418** ≠ **1348–1351** (Pest) ≠ **1517** (Luther) ≠ **1545–1563** (Trient); das Konzil löst die **Kirchenspaltung**, nicht den Investiturstreit allein oder die Pest.",
    },
    {
      type: "p",
      text: "Initiator: **König Sigismund** – nicht Karl IV., nicht Rudolf von Habsburg, nicht Gutenberg. Sigismund ist römisch-deutscher König und treibt die Einberufung.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: 1414–1418 · Sigismund · Martin V. 1417 · Hus 1415 und Hussitenkriege.",
    },
    { type: "h2", id: "drei-paepste", text: "Drei Päpste – eine Krise" },
    {
      type: "figure",
      src: "/articles/konstanz/drei-paepste.jpg",
      alt: "Kirchenspaltung: zeitweise drei konkurrierende Päpste als Anlass des Konzils von Konstanz",
      width: 1200,
      height: 675,
      caption: "Mehrere Päpste – keine Einheit.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Zeitweise beanspruchen **drei Päpste** die Kirchenführung. Das ist die **Kirchenspaltung**, die das Konzil lösen soll – nicht der Investiturstreit als Hauptaufgabe, nicht die Pest, nicht der Hundertjährige Krieg.",
    },
    {
      type: "p",
      text: "Auf Betreiben **König Sigismunds** tritt das Konzil in **Konstanz** am Bodensee zusammen. Die Stadt wird zum Schauplatz europäischer Kirchenpolitik – mit Gelehrten, Fürsten und Gesandten.",
    },
    {
      type: "p",
      text: "Quiz: „Welches Problem löste das Konzil?“ → **Die Kirchenspaltung mit mehreren Päpsten**. „Den Investiturstreit“ oder „Die Pest“ sind bewusste Alternativen im Multiple-Choice.",
    },
    {
      type: "p",
      text: "Die Spaltung ist nicht dasselbe wie die spätere **Reformation** (16. Jh.): 1414–1418 geht es um **mehrere Päpste**, nicht um Luthers Thesen von 1517.",
    },
    {
      type: "p",
      text: "Drei Päpste ≠ drei Kurfürsten der [Goldenen Bulle](/spiel/epoche/epoche-03/artikel/goldene-bulle) – weltliche Königswahl und päpstliche Spaltung getrennt merken.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "Konzil von Konstanz = 1414–1418 und Papsteinheit – nicht Konzil von Trient, nicht Reichstag zu Worms 1495.",
    },
    { type: "h2", id: "martin-v", text: "1417: Martin V." },
    {
      type: "figure",
      src: "/articles/konstanz/martin-v.jpg",
      alt: "1417: Wahl von Martin V. als allgemein anerkannter Papst auf dem Konzil von Konstanz",
      width: 1200,
      height: 675,
      caption: "Ende der Spaltung – 1417.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1417** wählt das Konzil mit **Martin V.** einen **allgemein anerkannten Papst**. Damit endet die Spaltung der Papstwürde in der hier behandelten Form – ein zentrales Ergebnis des Konzils.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Konzilszeit = **1414–1418**, Papst = **Martin V.**, Jahr der Wahl = **1417**. „Leo X.“ oder „Gregor VII.“ gehören in andere Jahrhunderte.",
    },
    {
      type: "p",
      text: "Martin V. ≠ Martin Luther: Der Papst **Martin V.** steht 1417; Luther tritt erst 1517 in Wittenberg auf – Namensähnlichkeit ist eine typische Prüfungsfalle.",
    },
    {
      type: "p",
      text: "Die Wahl schließt die Phase mehrerer Rivalen um den Stuhl Petri ab. Für das Spiel zählt: **ein** anerkannter Papst nach **1417** als Lösungsmarke.",
    },
    {
      type: "callout",
      title: "Stub-Kern Papst",
      text: "Wer 1417 gewählt wurde: **Martin V.** – nicht Johannes XXIII. als dauerhafte Lösung der Spaltung im Lexikon-Ende.",
    },
    { type: "h2", id: "hus", text: "Jan Hus 1415 und die Hussitenkriege" },
    {
      type: "figure",
      src: "/articles/konstanz/hus.jpg",
      alt: "Jan Hus 1415 in Konstanz: Verbrennung trotz Geleit und Ausbruch der Hussitenkriege in Böhmen",
      width: 1200,
      height: 675,
      caption: "1415 – Geleit gebrochen – Kriege in Böhmen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der böhmische Reformer **Jan Hus** wird **1415** trotz zugesichertem **Geleit** als Ketzer **verbrannt**. Ihm wurde **Ketzerei** vorgeworfen – nicht Piraterie, Brunnenvergiftung oder Fehde.",
    },
    {
      type: "p",
      text: "Daraufhin brechen in Böhmen die **Hussitenkriege** aus; sie dauern bis in die **1430er** Jahre. Quiz: „Welche Kriege folgten?“ → **Hussitenkriege**, nicht Bauernkriege oder Schmalkaldischer Krieg.",
    },
    {
      type: "p",
      text: "Das **Geleit** (freies Geleit) ist ein Rechtsversprechen für sichere Anreise – sein Bruch macht den Fall Hus auch juristisch brisant, nicht nur theologisch.",
    },
    {
      type: "p",
      text: "John Wyclif und Thomas Müntzer sind andere Reformatoren oder Radikale in anderen Kontexten – die Kernfigur in Konstanz **1415** ist **Jan Hus**.",
    },
    {
      type: "callout",
      title: "Nicht Luther",
      text: "1415 = Jan Hus in Konstanz. Martin Luther gehört ins 16. Jahrhundert. Hus–Hussiten ist das Böhmen-Paar für dieses Konzil.",
    },
    {
      type: "p",
      text: "Bis wann dauerten die Hussitenkriege etwa? → **Bis in die 1430er Jahre** – nicht bis 1356 (Goldene Bulle) oder 1495 (Wormser Reichstag).",
    },
    { type: "h2", id: "quellen", text: "Wie wir das wissen" },
    {
      type: "p",
      text: "Vertiefend u. a. **Braun, K.-H. u. a. (Hg.): Das Konstanzer Konzil (2013)** und das **Rosgartenmuseum Konstanz**. Konzilsakten und Chroniken dokumentieren Ablauf, Hus-Prozess und Papstwahl.",
    },
    {
      type: "p",
      text: "Für Spiel und Schule zählen die stabilen Kernfakten: **Sigismund**, **1414–1418**, **Martin V. 1417**, **Hus 1415**, **Hussitenkriege** – ohne jede Teilnehmerliste des Konzils auswendig zu lernen.",
    },
    {
      type: "p",
      text: "Quiz-Falle Konzilsort: **Konstanz** am Bodensee – nicht Köln, nicht Avignon allein als Tagungsort dieser Episode im Stub.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Folge 6 führt an die Neuzeit: [Gutenberg](/spiel/epoche/epoche-03/artikel/gutenberg) und [Maximilian I.](/spiel/epoche/epoche-03/artikel/maximilian). Zurück zu gelehrtem Netz: [Universitäten](/spiel/epoche/epoche-03/artikel/universitaeten).",
    },
    {
      type: "p",
      text: "Drei Punkte: **1414–1418**; **Martin V. 1417**; **Hus 1415** und **Hussitenkriege**. Dann: Wissen beweisen.",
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