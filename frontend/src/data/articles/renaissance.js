import { q } from "@/data/helpers";

/** SEO long-form article: Karolingische Renaissance (Saison 01 / Folge 4) */
export const ARTICLE_RENAISSANCE = {
  id: "renaissance",
  episode: "e01-4",
  parent: null,
  title: "Die karolingische Renaissance",
  headline: "Karolingische Renaissance: Admonitio 789, Alkuin, Minuskel",
  summary:
    "Mit der Admonitio generalis (789) forderte Karl Schulen an Klöstern und Bischofssitzen. An den Hof holte er Gelehrte wie Alkuin von York. Die karolingische Minuskel wurde Vorläufer unserer Kleinbuchstaben; viele antike Texte sind nur durch karolingische Abschriften erhalten.",
  seo: {
    title: "Karolingische Renaissance: Alkuin & Minuskel | Deutsche Eroberung",
    description:
      "Admonitio generalis 789, Alkuin von York, karolingische Minuskel und antike Abschriften – Bildungsreform unter Karl dem Großen erklärt.",
    image: "/articles/renaissance/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was war die karolingische Renaissance?",
    text:
      "Unter Karl dem Großen entstand ein Bildungsaufschwung: Die Admonitio generalis von 789 forderte Schulen an Klöstern und Bischofssitzen. Gelehrte wie Alkuin von York und Paulus Diaconus prägten den Hof. Die karolingische Minuskel machte Texte besser lesbar und wurde Vorläufer unserer Kleinbuchstaben. Viele antike Werke sind nur durch karolingische Abschriften erhalten.",
  },
  takeaways: [
    "Die Admonitio generalis (789) forderte Schulen an Klöstern und Bischofssitzen.",
    "Alkuin von York prägte Karls Hof und leitete die Hofschule.",
    "Auch Paulus Diaconus gehörte zu den gelehrten Hofgästen.",
    "Die karolingische Minuskel ist ein Vorläufer unserer Kleinbuchstaben.",
    "Viele antike Texte sind nur durch karolingische Abschriften erhalten.",
  ],
  glossary: [
    { term: "Admonitio generalis", text: "Erlass Karls von 789; fordert Schulen an Klöstern und Bischofssitzen." },
    { term: "Alkuin von York", text: "Gelehrter aus England; prägte den Hof und leitete die Hofschule." },
    { term: "Karolingische Minuskel", text: "Klarere Schrift der Bildungsreform; Vorläufer heutiger Kleinbuchstaben." },
    { term: "Paulus Diaconus", text: "Gelehrter am Hof Karls; Teil der Hofgelehrtenrunde." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Neben [Kaiserkrönung](/spiel/epoche/epoche-01/artikel/karl-der-grosse) und [Aachen](/spiel/epoche/epoche-01/artikel/aachen) steht in Folge 4 der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01) die **Bildungsreform**: Schrift, Schulen, Gelehrte.",
    },
    {
      type: "p",
      text: "„Renaissance“ heißt hier Wiederbelebung von Lernen und Klarheit – nicht die italienische Kunst der Neuzeit. Merke: **789**, **Alkuin**, **Minuskel**.",
    },
    {
      type: "p",
      text: "Einhard schreibt später die Vita; Alkuin organisiert Lernen am Hof. Beide gehören zur gleichen Kulturpolitik, mit unterschiedlichen Rollen.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Bildungsreform" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Erlass", "Admonitio generalis (789)"],
        ["Inhalt", "Schulen an Klöstern und Bischofssitzen"],
        ["Hofgelehrter", "Alkuin von York (Hofschule)"],
        ["Weitere Figur", "Paulus Diaconus"],
        ["Schrift", "Karolingische Minuskel"],
        ["Erbe", "Antike Texte oft nur als karolingische Abschrift"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: Alkuin ≠ Bonifatius (Mission 8. Jh.), Minuskel ≠ Fraktur, 789 ≠ 800.",
    },
    { type: "h2", id: "admonitio", text: "Admonitio generalis 789" },
    {
      type: "p",
      text: "Mit der **Admonitio generalis (789)** forderte Karl **Schulen** an **Klöstern** und **Bischofssitzen**. Bildung wird Reichsaufgabe – wenigstens als Programm.",
    },
    {
      type: "p",
      text: "Ziel: Kleriker und Verwaltung sollen lesen, schreiben, Liturgie und Recht beherrschen. Ohne Schrift keine stabile Herrschaft über Distanz.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Jahr **789**, Name **Admonitio generalis**, Ort der Schulen = Klöster und Bischofssitze.",
    },
    {
      type: "callout",
      title: "Name",
      text: "„Admonitio generalis“ heißt sinngemäß allgemeine Ermahnung/Verordnung. Es ist ein Reformprogramm, kein modernes Schulgesetz – aber der Merksatz für die karolingische Bildungsoffensive.",
    },
    { type: "h2", id: "gelehrte", text: "Alkuin und der Hof" },
    {
      type: "p",
      text: "An den Hof holte Karl Gelehrte wie **Alkuin von York** und **Paulus Diaconus**. Alkuin stammte aus England und leitete die **Hofschule**.",
    },
    {
      type: "p",
      text: "Quiz: Gelehrter aus England = **Alkuin von York** – nicht Beda (früher), nicht Bonifatius (Mission), nicht Thomas Becket (hochmittelalterlich).",
    },
    {
      type: "p",
      text: "Die Hofschule macht aus dem reisenden Königshof auch einen Lernort. Texte, Lehrer, Schüler – parallel zur Pfalzkapelle in Aachen.",
    },
    { type: "h2", id: "minuskel", text: "Karolingische Minuskel und antike Texte" },
    {
      type: "p",
      text: "Die neue **karolingische Minuskel** machte Texte besser lesbar. Sie ist ein **Vorläufer unserer heutigen Kleinbuchstaben**.",
    },
    {
      type: "p",
      text: "Viele **antike Texte** sind nur durch **karolingische Abschriften** erhalten. Ohne diese Kopierarbeit wären Werke verloren.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – Admonitio 789. Zweitens – Alkuin und Hofschule. Drittens – Minuskel und Abschriften. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    {
      q: "Was forderte die Admonitio generalis 789?",
      a: "Schulen an Klöstern und Bischofssitzen.",
    },
    {
      q: "Welcher Gelehrte aus England prägte Karls Hof?",
      a: "Alkuin von York; er leitete die Hofschule.",
    },
    {
      q: "Welche Schrift entstand im Zuge der Bildungsreform?",
      a: "Die karolingische Minuskel – Vorläufer unserer Kleinbuchstaben.",
    },
    {
      q: "Wer war Paulus Diaconus?",
      a: "Ein Gelehrter am Hof Karls.",
    },
    {
      q: "Warum sind karolingische Abschriften wichtig?",
      a: "Viele antike Texte sind nur durch sie erhalten.",
    },
    {
      q: "Wer schrieb die Biografie Karls?",
      a: "Einhard (Vita Karoli Magni) – nicht Alkuin.",
    },
    {
      q: "Was meint „karolingische Renaissance“ hier?",
      a: "Bildungs- und Schriftreform unter Karl, nicht die italienische Renaissance.",
    },
  ],
  sources: [
    "McKitterick, R.: Charlemagne, 2008",
    "Fried, J.: Karl der Große, 2013",
    "Deutsche Eroberung Lexikon: Saison 01 / Folge 4",
  ],
  questions: [
    q("Welcher Gelehrte aus England prägte Karls Hof?", ["Beda", "Alkuin von York", "Bonifatius", "Thomas Becket"], 1, "Alkuin leitete die Hofschule."),
    q("Welche Schrift entstand im Zuge der Bildungsreform?", ["Fraktur", "Runenschrift", "Karolingische Minuskel", "Unziale"], 2, "Ein Vorläufer unserer Kleinbuchstaben."),
    q("Wann erging die Admonitio generalis?", ["768", "789", "800", "814"], 1, "Karl forderte Schulen an Klöstern und Bischofssitzen."),
    q("Was forderte die Admonitio generalis vor allem?", ["Nur Kriegsdienst", "Schulen an Klöstern und Bischofssitzen", "Nur Wikingerbündnisse", "Nur Städtebau in Rom"], 1, "Bildungsprogramm von 789."),
    q("Wer schrieb die bekannteste Biografie Karls?", ["Gregor von Tours", "Einhard", "Alkuin", "Widukind von Corvey"], 1, "Einhards „Vita Karoli Magni“ entstand um 830."),
    q("Welcher weitere Gelehrte war am Hof Karls?", ["Paulus Diaconus", "Tacitus", "Cicero", "Luther"], 0, "Teil der Hofgelehrten."),
    q("Was bewahrten karolingische Abschriften oft?", ["Nur Runen", "Antike Texte", "Nur Zeitungen", "Nur Ottonenurkunden"], 1, "Viele Antiken nur so erhalten."),
    q("Wovon ist die karolingische Minuskel ein Vorläufer?", ["Der Hieroglyphen", "Unserer Kleinbuchstaben", "Der Keilschrift", "Der Notenschrift allein"], 1, "Bessere Lesbarkeit."),
  ],
  body: [
    "Mit der Admonitio generalis (789) forderte Karl Schulen an Klöstern und Bischofssitzen. An seinen Hof holte er Gelehrte wie Alkuin von York und Paulus Diaconus.",
    "Die neue karolingische Minuskel machte Texte besser lesbar – sie ist ein Vorläufer unserer heutigen Kleinbuchstaben. Viele antike Texte sind nur durch karolingische Abschriften erhalten.",
  ],
};
