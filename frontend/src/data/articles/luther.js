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
    image: "/articles/luther/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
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
      type: "figure",
      src: "/articles/luther/hero.jpg",
      alt: "Martin Luther: 95 Thesen 1517, Worms, Wartburg und Bauernkrieg",
      width: 1200,
      height: 675,
      caption: "1517 Thesen – Worms 1521 – Wartburg – Bauernkrieg.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die [Saison Reformation & Religionskriege](/spiel/epoche/epoche-04) beginnt mit einem Theologen in **Wittenberg**: **Martin Luther**. Seine Kritik am Ablasshandel **1517** wurde zum Anstoß einer Bewegung, die die lateinische Christenheit spaltete.",
    },
    {
      type: "p",
      text: "Nach [Gutenberg](/spiel/epoche/epoche-03/artikel/gutenberg) und [Maximilian](/spiel/epoche/epoche-03/artikel/maximilian) trifft das Reich auf eine andere Medien- und Machtlage: Thesen werden verbreitet, Fürsten wählen Seiten, der Kaiser setzt Gewalt ein.",
    },
    {
      type: "p",
      text: "Dieser Artikel sammelt die Kernstationen für Schule und Quiz: Thesen, Worms, Wartburg, Bauernkrieg, Schmalkaldischer Bund. Vertiefend u. a. **Schilling, H.: Martin Luther. Rebell in einer Zeit des Umbruchs (2012)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **1517 Ablass** – **1521 Worms** – **Wartburg Bibel** – **1524/25 Bauern** – **Schmalkalden vs. Karl V.**",
    },
    {
      type: "p",
      text: "Die kritische Vertiefung zu Luthers Judenschriften folgt unter [Luthers Judenschriften](/spiel/epoche/epoche-04/artikel/luther-juden) – sie gehört zur vollen Luther-Lektüre.",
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
      text: "Quiz-Fallen: **1517** ≠ **1521** (Thesen vs. Worms) ≠ **1524/25** (Bauernkrieg) ≠ **1547** (Mühlberg) ≠ **1618** (Prager Fenstersturz).",
    },
    {
      type: "p",
      text: "Ob Luther die Thesen tatsächlich an die Schlosskirche schlug, ist umstritten. Unstrittig fürs Quiz: **Jahr = 1517**, **Ziel = Ablasshandel**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: 1517 Thesen · Worms 1521 · Wartburg-Bibel · Bauernkrieg 1524/25.",
    },
    { type: "h2", id: "thesen", text: "95 Thesen gegen den Ablasshandel" },
    {
      type: "figure",
      src: "/articles/luther/thesen.jpg",
      alt: "Luther verschickt 1517 in Wittenberg 95 Thesen gegen den Ablasshandel",
      width: 1200,
      height: 675,
      caption: "31. Oktober 1517 – Reformationstag.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Am **31. Oktober 1517** verschickte Luther seine **95 Thesen**. Sie richteten sich vor allem gegen den **Ablasshandel** – den Verkauf von Ablassbriefen, der in der damaligen Frömmigkeit und Kirchenfinanzierung eine große Rolle spielte.",
    },
    {
      type: "p",
      text: "Quiz: „Wogegen richteten sich die Thesen?“ → **Ablasshandel** – nicht Zölibat als Kern der ersten Disputation, nicht Kreuzzüge, nicht Kaiserwahl.",
    },
    {
      type: "p",
      text: "Der Tag ist heute **Reformationstag**. Aus akademischer Disputation wurde schnell ein öffentlicher Konflikt um Schrift, Gnade und Kirchenmacht.",
    },
    {
      type: "p",
      text: "Tetzel und der Ablasshandel sind oft im Unterricht genannt – fürs Stub-Quiz zählt die **Kernkritik Ablass**, nicht ein einzelner Predigername als Pflichtantwort.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**95 Thesen 1517** = Anstoß – **Augsburger Religionsfrieden 1555** = erste reichsrechtliche Konfessionsordnung ([Augsburg](/spiel/epoche/epoche-04/artikel/augsburg)).",
    },
    {
      type: "p",
      text: "Luther war **Theologieprofessor in Wittenberg** – nicht in Erfurt (Studium), nicht in Worms (Reichstag), nicht auf der Wartburg (Versteck und Übersetzung).",
    },
    { type: "h2", id: "worms-wartburg", text: "Worms 1521 und die Wartburg" },
    {
      type: "figure",
      src: "/articles/luther/worms-wartburg.jpg",
      alt: "Reichstag zu Worms 1521 und Luthers Übersetzung des Neuen Testaments auf der Wartburg",
      width: 1200,
      height: 675,
      caption: "Worms – Ächtung – Wartburg-Bibel.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Auf dem **Reichstag zu Worms 1521** weigerte sich Luther zu widerrufen und wurde **geächtet**. Versteckt auf der **Wartburg** bei Eisenach übersetzte er 1521/22 das **Neue Testament** ins Deutsche.",
    },
    {
      type: "p",
      text: "Quiz-Merksatz: Ort der Übersetzung = **Wartburg** – nicht Wittenberg, nicht Worms selbst, nicht Erfurt.",
    },
    {
      type: "p",
      text: "„Hier stehe ich …“ steht für die **Weigerung zu widerrufen** in Worms – das Jahr **1521** gehört zu diesem Ereignis, nicht zu 1517.",
    },
    {
      type: "p",
      text: "Die deutsche Bibelübersetzung verändert Verbreitung und Lesbarkeit religiöser Texte – sie knüpft an Gutenbergs Druck, ist aber **Luthers Werk der Wartburg-Zeit**.",
    },
    {
      type: "callout",
      title: "Zwei Orte, zwei Rollen",
      text: "**Worms** = politische Ächtung 1521 · **Wartburg** = Übersetzung 1521/22.",
    },
    { type: "h2", id: "bauernkrieg", text: "Bauernkrieg 1524/25" },
    {
      type: "figure",
      src: "/articles/luther/bauernkrieg.jpg",
      alt: "Deutscher Bauernkrieg 1524/25 und Niederlage bei Frankenhausen",
      width: 1200,
      height: 675,
      caption: "1524/25 – soziale Unruhe im Reformationsjahrzehnt.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der **Deutsche Bauernkrieg** fand **1524/25** statt. Er endete unter anderem mit der Niederlage bei **Frankenhausen**. Die Reformation und die soziale Unruhe der Zeit greifen ineinander – ohne dass daraus eine einfache „Luther-Ursache“ wird.",
    },
    {
      type: "p",
      text: "Fürs Quiz zählt das Jahr: **1524/25**, nicht 1517 und nicht 1618.",
    },
    {
      type: "p",
      text: "Quiz: Auslöser des Dreißigjährigen Krieges = **Prager Fenstersturz 1618** – nicht der Bauernkrieg, nicht die Thesen.",
    },
    {
      type: "p",
      text: "Luther verurteilte Gewalt der Aufständischen – die Verwicklung von Reformation und Bauernaufstand ist historisch komplexer als ein Lehrer-Satz.",
    },
    { type: "h2", id: "schmalkalden", text: "Schmalkaldischer Bund gegen Karl V." },
    {
      type: "p",
      text: "Protestantische Fürsten und Städte schlossen den **Schmalkaldischen Bund**. Er kämpfte gegen **Kaiser Karl V.** Der Kaiser besiegte den Bund **1547 bei Mühlberg**.",
    },
    {
      type: "p",
      text: "Quiz: Gegner des Bundes = **Kaiser Karl V.** – nicht die Osmanen, nicht Frankreich als erste Stub-Antwort, nicht die Hanse.",
    },
    {
      type: "p",
      text: "**Mühlberg 1547** markiert die militärische Niederlage – politisch folgt später die Suche nach Frieden, u. a. [Augsburg 1555](/spiel/epoche/epoche-04/artikel/augsburg).",
    },
    {
      type: "callout",
      title: "Eskalation",
      text: "Aus Thesen werden Bündnisse und Kriege – bis Augsburg 1555 eine erste reichsrechtliche Ordnung versucht.",
    },
    {
      type: "p",
      text: "Der Schmalkaldische Bund ist **protestantisches Fürstenbündnis** – nicht identisch mit Bauernaufstand oder mit dem [Dreißigjährigen Krieg](/spiel/epoche/epoche-04/artikel/dreissigjaehriger-krieg) als Ganzes.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Zuerst die kritische Vertiefung: [Luthers Judenschriften](/spiel/epoche/epoche-04/artikel/luther-juden). Dann Augsburg 1555 und der [Dreißigjährige Krieg](/spiel/epoche/epoche-04/artikel/dreissigjaehriger-krieg) bis zum Westfälischen Frieden.",
    },
    {
      type: "p",
      text: "Drei Punkte: **1517 gegen den Ablass** – **Worms und Wartburg** – **Bauernkrieg und Schmalkalden**. Dann: Wissen beweisen.",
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
    "Auf dem Reichstag zu Worms 1521 weigerte er sich zu widerrufen und wurde geächtet. Auf der Wartburg übersetzte er das Neue Testament ins Deutsche.",
  ],
};