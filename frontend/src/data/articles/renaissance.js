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
      "Admonitio generalis 789, Alkuin von York, Hofschule, karolingische Minuskel und antike Abschriften – Bildungsreform unter Karl dem Großen erklärt.",
    image: "/articles/renaissance/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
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
    { term: "Hofschule", text: "Lernort am reisenden Königshof; unter Alkuin ein Zentrum der Bildungsreform." },
    { term: "Karolingische Minuskel", text: "Klarere Schrift der Bildungsreform; Vorläufer heutiger Kleinbuchstaben." },
    { term: "Paulus Diaconus", text: "Gelehrter am Hof Karls; Teil der Hofgelehrtenrunde." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/renaissance/hero.jpg",
      alt: "Karolingisches Skriptorium mit Gelehrten und Schreibschülern an der Hofschule",
      width: 1200,
      height: 675,
      caption: "Bildungsreform: Schulen, Alkuin, Minuskel – Lernen als Herrschaftsmittel.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Neben [Kaiserkrönung](/spiel/epoche/epoche-01/artikel/karl-der-grosse) und [Aachen](/spiel/epoche/epoche-01/artikel/aachen) steht in Folge 4 der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01) die **Bildungsreform**: Schrift, Schulen, Gelehrte.",
    },
    {
      type: "p",
      text: "„Renaissance“ heißt hier Wiederbelebung von Lernen und Klarheit – nicht die italienische Kunst der Neuzeit. Karl will ein Reich, das lesen, schreiben und beten kann. Merke: **789**, **Alkuin**, **Minuskel**.",
    },
    {
      type: "p",
      text: "Einhard schreibt später die Vita; Alkuin organisiert Lernen am Hof. Beide gehören zur gleichen Kulturpolitik, mit unterschiedlichen Rollen: einer erinnert, einer unterrichtet.",
    },
    {
      type: "p",
      text: "Ohne lesbare Schrift und geschulte Hände bleiben Erlasse Papierversprechen. Die Renaissance der Karolinger ist deshalb Herrschaftstechnik: Schule, Skriptorium, Hofgelehrte – parallel zu Krone und [Pfalz](/spiel/epoche/epoche-01/artikel/aachen).",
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
        ["Nicht verwechseln", "Italienische Renaissance (Neuzeit)"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: Alkuin ≠ Bonifatius (Mission 8. Jh.), Minuskel ≠ Fraktur, 789 ≠ 800, Alkuin ≠ Einhard (Vita).",
    },
    {
      type: "p",
      text: "Für Spielerinnen und Spieler reicht die harte Kante: Erlass, Schulen, Alkuin, Minuskel, Abschriften. Der Rest erklärt, warum Bildung Herrschaftstechnik ist.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Drei Säulen: Verordnung (789) · Personen (Alkuin, Paulus Diaconus) · Schrift (Minuskel + Abschriften).",
    },
    { type: "h2", id: "admonitio", text: "Admonitio generalis 789" },
    {
      type: "figure",
      src: "/articles/renaissance/admonitio.jpg",
      alt: "Karl der Große übergibt die Admonitio generalis an Kleriker und Grafen",
      width: 1200,
      height: 675,
      caption: "789: Admonitio generalis – Schulen an Klöstern und Bischofssitzen als Reichsaufgabe.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Mit der **Admonitio generalis (789)** forderte Karl **Schulen** an **Klöstern** und **Bischofssitzen**. Bildung wird Reichsaufgabe – wenigstens als Programm. Ohne Schrift keine stabile Herrschaft über Distanz.",
    },
    {
      type: "p",
      text: "Ziel: Kleriker und Verwaltung sollen lesen, schreiben, Liturgie und Recht beherrschen. Ein Grafenbericht, eine Urkunde, ein Psalm – alles braucht lesbare Hände. Die Admonitio ist der Merksatz für diese Offensive.",
    },
    {
      type: "p",
      text: "„Admonitio generalis“ heißt sinngemäß allgemeine Ermahnung oder Verordnung. Es ist kein modernes Schulgesetz mit Pflichtschuljahren – aber es ist der klassische Beleg, dass Karl Bildung politisch denkt.",
    },
    {
      type: "p",
      text: "Praktisch meint das: An Klöstern und Bischofssitzen sollen Lehrer und Schüler sitzen, die Liturgie, Latein und Verwaltungstexte beherrschen. Der Hof allein reicht nicht – das Netz der Schulen soll das Reich tragen.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Jahr **789**, Name **Admonitio generalis**, Ort der Schulen = **Klöster und Bischofssitze** – nicht „nur Kriegsdienst“, nicht 800.",
    },
    {
      type: "callout",
      title: "Name",
      text: "Merke den lateinischen Titel. In Prüfungen fällt, wer nur „Schulgesetz Karls“ sagt und das Jahr vergisst.",
    },
    { type: "h2", id: "gelehrte", text: "Alkuin und der Hof" },
    {
      type: "figure",
      src: "/articles/renaissance/alkuin.jpg",
      alt: "Alkuin von York unterrichtet junge Kleriker an der Hofschule Karls",
      width: 1200,
      height: 675,
      caption: "Alkuin von York: Gelehrter aus England, Leiter der Hofschule.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "An den Hof holte Karl Gelehrte wie **Alkuin von York** und **Paulus Diaconus**. Alkuin stammte aus England und leitete die **Hofschule**. Der reisende Königshof wird so auch Lernort: Texte, Lehrer, Schüler – parallel zur Pfalzkapelle in [Aachen](/spiel/epoche/epoche-01/artikel/aachen).",
    },
    {
      type: "p",
      text: "Paulus Diaconus gehört zur gleichen Runde: Gelehrte aus verschiedenen Regionen, die Wissen und Prestige an den Hof bringen. Karl kauft keine „Universität“ – er sammelt Köpfe.",
    },
    {
      type: "p",
      text: "Quiz: Gelehrter aus England = **Alkuin von York** – nicht Beda (früher), nicht Bonifatius (Mission), nicht Thomas Becket (hochmittelalterlich). Biografie Karls = **Einhard**, nicht Alkuin.",
    },
    {
      type: "p",
      text: "Die Hofschule macht aus Herrschaft auch Kulturpolitik. Wer lesen lehrt, formt die nächste Generation von Bischöfen und Schreibern – und damit die Verwaltung des Reichs.",
    },
    {
      type: "p",
      text: "Alkuin bringt angelsächsisches Schulwissen an den fränkischen Hof. Das ist keine Zufallsbekanntschaft: Karl wirbt gezielt um Gelehrte, die Latein, Theologie und Unterrichtspraxis beherrschen.",
    },
    { type: "h2", id: "minuskel", text: "Karolingische Minuskel und antike Texte" },
    {
      type: "figure",
      src: "/articles/renaissance/minuskel.jpg",
      alt: "Skriptorium mit Pergament, Feder und karolingischer Minuskel-Handschrift",
      width: 1200,
      height: 675,
      caption: "Karolingische Minuskel: klarere Schrift – Vorläufer unserer Kleinbuchstaben.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Die neue **karolingische Minuskel** machte Texte besser lesbar. Klare Buchstabenformen, weniger Verwechslung – ein Werkzeug der Reform. Sie ist ein **Vorläufer unserer heutigen Kleinbuchstaben**.",
    },
    {
      type: "p",
      text: "Viele **antike Texte** sind nur durch **karolingische Abschriften** erhalten. Ohne diese Kopierarbeit in Klöstern und Schulen wären Werke verloren. Die Renaissance hier ist also auch Rettung durch Wiederabschreiben.",
    },
    {
      type: "p",
      text: "Skriptorien kopieren nicht nur Bibel und Liturgie. Sie retten Klassiker, Grammatiken und Kirchenväter – oft die einzige Brücke, über die wir antike Werke heute noch lesen.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: Minuskel ≠ Fraktur, ≠ Runen, ≠ Unziale als „die“ Reformantwort. Abschriften bewahren **Antike**, nicht „Zeitungen“ oder Ottonenurkunden.",
    },
    {
      type: "callout",
      title: "Schrift als Werkzeug",
      text: "Minuskel = Lesbarkeit. Abschrift = Überleben. Beides gehört zur Bildungsreform – nicht nur „schöne Buchstaben“.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – **Admonitio 789**, Schulen an Klöstern und Bischofssitzen. Zweitens – **Alkuin** und die Hofschule (plus Paulus Diaconus). Drittens – **Minuskel** und antike Abschriften. Dann: Wissen beweisen.",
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
    {
      q: "Wo sollten laut Admonitio Schulen entstehen?",
      a: "An Klöstern und Bischofssitzen.",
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
