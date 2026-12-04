import { q } from "@/data/helpers";

/** SEO long-form article: Martin Luther und die 95 Thesen (Saison 04) */
export const ARTICLE_LUTHER = {
  id: "luther",
  parent: null,
  title: "Martin Luther und die 95 Thesen",
  headline: "Luther 1517: Ablasskritik, Worms, Wartburg und Bauernkrieg",
  summary:
    "Am 31. Oktober 1517 verschickte der Wittenberger Theologieprofessor Martin Luther seine 95 Thesen gegen den Ablasshandel. Auf dem Reichstag zu Worms 1521 weigerte er sich zu widerrufen; auf der Wartburg übersetzte er das Neue Testament. 1524/25 erschütterte der Deutsche Bauernkrieg das Reich.",
  seo: {
    title: "Martin Luther & 95 Thesen 1517 | Deutsche Eroberung",
    description:
      "Luther 1517 gegen den Ablasshandel, Reichstag zu Worms 1521, Wartburg-Übersetzung, Bauernkrieg 1524/25 und Schmalkaldischer Bund – quellenbasiert erklärt.",
    image: "/articles/luther/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was löste Luthers 95 Thesen aus?",
    text:
      "Am 31. Oktober 1517 verschickte Martin Luther in Wittenberg 95 Thesen gegen den Ablasshandel. Der Konflikt eskalierte: 1521 weigerte er sich in Worms zu widerrufen und wurde geächtet; auf der Wartburg übersetzte er das Neue Testament. Die Reformation spaltete die Christenheit und prägte Kriege und Friedensordnungen des 16. und 17. Jahrhunderts.",
  },
  takeaways: [
    "Am 31. Oktober 1517 – heute Reformationstag – veröffentlichte Luther seine 95 Thesen.",
    "Sie richteten sich vor allem gegen den Ablasshandel.",
    "1521 weigerte sich Luther in Worms zu widerrufen; auf der Wartburg übersetzte er das Neue Testament.",
    "Der Deutsche Bauernkrieg fand 1524/25 statt und endete u. a. mit der Niederlage bei Frankenhausen.",
    "Der Schmalkaldische Bund kämpfte gegen Kaiser Karl V.; 1547 siegte der Kaiser bei Mühlberg.",
  ],
  glossary: [
    { term: "Ablass", text: "Kirchlicher Erlass von Sündenstrafen; im frühen 16. Jh. oft mit dem Verkauf von Ablassbriefen verbunden – Kern von Luthers Kritik." },
    { term: "Wartburg", text: "Burg bei Eisenach; hier übersetzte Luther 1521/22 das Neue Testament ins Deutsche." },
    { term: "Bauernkrieg", text: "Aufstandsbewegung 1524/25 im Reich; endete u. a. mit der Niederlage bei Frankenhausen." },
    { term: "Schmalkaldischer Bund", text: "Bündnis protestantischer Fürsten und Städte gegen Kaiser Karl V.; 1547 bei Mühlberg besiegt." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Die [Saison Reformation & Religionskriege](/spiel/epoche/epoche-04) beginnt mit einem Theologen in **Wittenberg**: **Martin Luther**. Seine Kritik am Ablasshandel 1517 wurde zum Anstoß einer Bewegung, die die lateinische Christenheit spaltete.",
    },
    {
      type: "p",
      text: "Dieser Artikel sammelt die Kernstationen für Schule und Quiz: Thesen, Worms, Wartburg, Bauernkrieg, Schmalkaldischer Bund. Die kritische Vertiefung zu Luthers Judenschriften folgt unter [Luthers Judenschriften](/spiel/epoche/epoche-04/artikel/luther-juden).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Luther und 1517" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Person", "Martin Luther, Theologieprofessor in Wittenberg"],
        ["95 Thesen", "31. Oktober 1517 (Reformationstag)"],
        ["Kernkritik", "Ablasshandel"],
        ["Worms", "1521: Weigerung zu widerrufen, Ächtung"],
        ["Wartburg", "Übersetzung des Neuen Testaments 1521/22"],
        ["Bauernkrieg", "1524/25, u. a. Frankenhausen"],
        ["Schmalkalden", "Bund gegen Karl V.; Niederlage 1547 bei Mühlberg"],
      ],
    },
    {
      type: "p",
      text: "Ob Luther die Thesen tatsächlich an die Schlosskirche schlug, ist umstritten. Unstrittig fürs Quiz: **Jahr = 1517**, **Ziel = Ablasshandel**.",
    },
    { type: "h2", id: "thesen", text: "95 Thesen gegen den Ablasshandel" },
    {
      type: "p",
      text: "Am **31. Oktober 1517** verschickte Luther seine **95 Thesen**. Sie richteten sich vor allem gegen den **Ablasshandel** – den Verkauf von Ablassbriefen, der in der damaligen Frömmigkeit und Kirchenfinanzierung eine große Rolle spielte.",
    },
    {
      type: "p",
      text: "Der Tag ist heute **Reformationstag**. Aus akademischer Disputation wurde schnell ein öffentlicher Konflikt um Schrift, Gnade und Kirchenmacht.",
    },
    { type: "h2", id: "worms-wartburg", text: "Worms 1521 und die Wartburg" },
    {
      type: "p",
      text: "Auf dem **Reichstag zu Worms 1521** weigerte sich Luther zu widerrufen und wurde **geächtet**. Versteckt auf der **Wartburg** bei Eisenach übersetzte er 1521/22 das **Neue Testament** ins Deutsche.",
    },
    {
      type: "p",
      text: "Quiz-Merksatz: Ort der Übersetzung = **Wartburg** – nicht Wittenberg, nicht Worms selbst.",
    },
    { type: "h2", id: "bauernkrieg", text: "Bauernkrieg 1524/25" },
    {
      type: "p",
      text: "Der **Deutsche Bauernkrieg** fand **1524/25** statt. Er endete unter anderem mit der Niederlage bei **Frankenhausen**. Die Reformation und die soziale Unruhe der Zeit greifen ineinander – ohne dass daraus eine einfache „Luther-Ursache“ wird.",
    },
    {
      type: "p",
      text: "Fürs Quiz zählt das Jahr: **1524/25**, nicht 1517 und nicht 1618.",
    },
    { type: "h2", id: "schmalkalden", text: "Schmalkaldischer Bund gegen Karl V." },
    {
      type: "p",
      text: "Protestantische Fürsten und Städte schlossen den **Schmalkaldischen Bund**. Er kämpfte gegen **Kaiser Karl V.** Der Kaiser besiegte den Bund **1547 bei Mühlberg**.",
    },
    {
      type: "p",
      text: "Damit ist die politische Eskalation der Reformation markiert: aus Thesen werden Bündnisse und Kriege – bis der [Augsburger Religionsfrieden](/spiel/epoche/epoche-04/artikel/augsburg) 1555 eine erste reichsrechtliche Ordnung versucht.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Zuerst die kritische Vertiefung: [Luthers Judenschriften](/spiel/epoche/epoche-04/artikel/luther-juden). Dann Augsburg 1555 und der [Dreißigjährige Krieg](/spiel/epoche/epoche-04/artikel/dreissigjaehriger-krieg) bis zum Westfälischen Frieden.",
    },
    {
      type: "p",
      text: "Drei Punkte: 1517 gegen den Ablass – Worms und Wartburg – Bauernkrieg und Schmalkalden. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "In welchem Jahr veröffentlichte Luther die 95 Thesen?", a: "1517 – am 31. Oktober, heute Reformationstag." },
    { q: "Wogegen richteten sich die Thesen?", a: "Vor allem gegen den Ablasshandel." },
    { q: "Wo übersetzte Luther das Neue Testament?", a: "Auf der Wartburg bei Eisenach (1521/22)." },
    { q: "Wann fand der Deutsche Bauernkrieg statt?", a: "1524/25; u. a. Niederlage bei Frankenhausen." },
    { q: "Gegen wen kämpfte der Schmalkaldische Bund?", a: "Gegen Kaiser Karl V.; 1547 bei Mühlberg besiegt." },
  ],
  sources: [
    "Schilling, H.: Martin Luther. Rebell in einer Zeit des Umbruchs, 2012",
    "Deutsche Eroberung Lexikon: Saison 04 / Quest Thesen & Kriege",
  ],
  questions: [
    q("In welchem Jahr veröffentlichte Luther seine 95 Thesen?", ["1505", "1517", "1521", "1530"], 1, "Am 31. Oktober 1517 – heute Reformationstag."),
    q("Wogegen richteten sich die 95 Thesen vor allem?", ["Zölibat", "Ablasshandel", "Kreuzzüge", "Kaiserwahl"], 1, "Luther kritisierte den Verkauf von Ablassbriefen."),
    q("Wo übersetzte Luther das Neue Testament?", ["Wittenberg", "Erfurt", "Wartburg", "Worms"], 2, "Auf der Wartburg bei Eisenach, 1521/22."),
    q("Wann fand der Deutsche Bauernkrieg statt?", ["1476", "1524/25", "1555", "1618"], 1, "Er endete 1525 u. a. mit der Niederlage bei Frankenhausen."),
    q("Gegen wen kämpfte der Schmalkaldische Bund?", ["Kaiser Karl V.", "Die Osmanen", "Frankreich", "Die Hanse"], 0, "Der Kaiser besiegte den protestantischen Bund 1547 bei Mühlberg."),
  ],
  body: [
    "Am 31. Oktober 1517 verschickte der Wittenberger Theologieprofessor Martin Luther seine 95 Thesen gegen den Ablasshandel. Ob er sie tatsächlich an die Schlosskirche schlug, ist umstritten.",
    "Auf dem Reichstag zu Worms 1521 weigerte sich Luther zu widerrufen und wurde geächtet. Auf der Wartburg übersetzte er das Neue Testament ins Deutsche.",
  ],
};
