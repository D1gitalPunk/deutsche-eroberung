import { q } from "@/data/helpers";

/** SEO long-form article: Pippin der Juengere (Saison 01 / Folge 2) */
export const ARTICLE_PIPPIN = {
  id: "pippin",
  episode: "e01-2",
  parent: "hausmeier",
  title: "Pippin der Jüngere wird König",
  headline: "Pippin 751: Dynastiewechsel, Salbung und Pippinsche Schenkung",
  summary:
    "751 setzt Pippin der Jüngere den letzten Merowinger Childerich III. ab und lässt sich zum König erheben und salben. Mit der Pippinschen Schenkung (754/756) entsteht die Grundlage des Kirchenstaates.",
  seo: {
    title: "Pippin 751: Koenigssalbung & Pippinsche Schenkung | Deutsche Eroberung",
    description:
      "Pippin der Juengere wird 751 Koenig, Childerich III. abgesetzt, paepstlicher Segen, Pippinsche Schenkung 754/756 und Kirchenstaat – Karolinger-Dynastiewechsel erklärt.",
    image: "/articles/pippin/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-05",
  },
  takeaways: [
    "751 lässt sich Pippin der Jüngere zum König erheben und salben.",
    "Der letzte Merowinger Childerich III. wird abgesetzt und kommt ins Kloster.",
    "Der Papst legitimiert: Wer die Macht ausübt, soll auch König heißen.",
    "Pippin hilft dem Papst gegen die Langobarden.",
    "Die Pippinsche Schenkung (754/756) legt die Grundlage des Kirchenstaates.",
  ],
  glossary: [
    { term: "Pippin der Jüngere", text: "Sohn Karl Martells; Hausmeier, ab 751 König der Franken; Vater Karls des Großen." },
    { term: "Childerich III.", text: "Letzter Merowingerkönig; 751 abgesetzt und ins Kloster geschickt." },
    { term: "Salbung", text: "Sakrale Königserhebung mit Öl; religiöse Legitimation der neuen Dynastie." },
    { term: "Pippinsche Schenkung", text: "Übergabe mittelitalienischer Gebiete an den Papst (754/756); Basis des Kirchenstaates." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/pippin/hero.jpg",
      alt: "Pippin wird 751 zum Frankenkönig erhoben, Childerich wird abgeführt",
      width: 1200,
      height: 675,
      caption: "751 – der Titel folgt der Macht.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach [Karl Martell](/spiel/epoche/epoche-01/artikel/hausmeier) und parallel zu [Bonifatius](/spiel/epoche/epoche-01/artikel/bonifatius) kommt der Schnitt: **Pippin der Jüngere** nimmt 751 nicht nur die Verwaltung – er nimmt die **Krone**. Die Merowinger enden. Die Karolinger beginnen als Könige.",
    },
    {
      type: "p",
      text: "Dieser Artikel schließt Folge 2 der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01). Parent: Hausmeier. Kind-Logik: ohne Amt keine Krone; ohne Papst keine saubere Legitimation.",
    },
    {
      type: "p",
      text: "Drei Merker: **751** Dynastiewechsel, **Salbung**, **Pippinsche Schenkung 754/756**.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Pippin 751" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Person", "Pippin der Juengere"],
        ["Jahr", "751 Koenigserhebung und Salbung"],
        ["Abgesetzter", "Childerich III. (letzter Merowinger)"],
        ["Legitimation", "Paepstliche Zustimmung"],
        ["Gegnerhilfe", "Papst gegen Langobarden"],
        ["Schenkung", "754/756 Grundlage des Kirchenstaates"],
        ["Parent", "Hausmeier / Karl Martell"],
      ],
    },
    {
      type: "p",
      text: "Die berühmte Formel lautet sinngemäß: Wer die Macht ausübt, soll auch König heißen. Faktische Herrschaft und Titel werden wieder zusammengezogen – mit Rom als Zeugen.",
    },
    { type: "h2", id: "751", text: "751: Absetzung und Erhebung" },
    {
      type: "p",
      text: "**751** setzt Pippin **Childerich III.** ab – den letzten Merowinger – und lässt sich selbst zum König erheben. Childerich geht ins **Kloster**. Das ist weniger romantische Revolution als kontrollierter Dynastiewechsel.",
    },
    {
      type: "p",
      text: "Pippin war bereits der starke Mann als Hausmeier. 751 macht er aus Macht Recht. Fürs Quiz: Jahr **751**, Akteur **Pippin der Juengere**, Opfer der Absetzung **Childerich III.**",
    },
    {
      type: "p",
      text: "Nicht verwechseln mit 732 (Martell bei Tours/Poitiers) oder 800 (Kaiserkrönung Karls). 751 ist der Königsschritt.",
    },
    {
      type: "callout",
      title: "Warum Kloster?",
      text: "Klosterhaft entmachtet ohne Blutbad und signalisiert: Der alte König lebt – aber politisch ist er tot. Typisches Mittel frühmittelalterlicher Herrschaftswechsel.",
    },
    { type: "h2", id: "salbung", text: "Salbung und paepstlicher Segen" },
    {
      type: "figure",
      src: "/articles/pippin/salbung.jpg",
      alt: "Salbung König Pippins durch einen Bischof in einer steinernen Kirche",
      width: 1200,
      height: 675,
      caption: "Salbung: sakrale Sprache für einen politischen Coup.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Pippin wird **gesalbt**. Die Salbung holt Gott und Kirche in den Thronwechsel. Der **Papst** hatte zuvor grünes Licht gegeben: Titel und reale Gewalt sollen übereinstimmen.",
    },
    {
      type: "p",
      text: "Das ist der Deal der Karolingerzeit im Kern: Franken schützen den Papst – der Papst heiligt die neue Dynastie. Später wiederholt sich das Muster größer bei Karl 800.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Nicht „der Papst war egal“, sondern **paepstlicher Segen** als Legitimationsanker.",
    },
    { type: "h2", id: "schenkung", text: "Pippinsche Schenkung und Kirchenstaat" },
    {
      type: "figure",
      src: "/articles/pippin/schenkung.jpg",
      alt: "Pippinsche Schenkung: König übergibt dem Papst eine Urkunde vor italienischer Stadt",
      width: 1200,
      height: 675,
      caption: "754/756: Gebiete in Mittelitalien – Grundlage des Kirchenstaates.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Im Gegenzug zieht Pippin gegen die **Langobarden** und sichert den Papst. Mit der **Pippinschen Schenkung** (**754/756**) übergibt er dem Papst Gebiete in Mittelitalien – die **Grundlage des Kirchenstaates**.",
    },
    {
      type: "p",
      text: "Damit entsteht eine politische Geographie, die bis in die Neuzeit nachwirkt: ein weltlicher Besitz des Papsttums, gestützt von fränkischer Macht.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: Kirchenstaat ≠ Byzanz-Geschenk allein; 754/756 ≠ 751. Erst Krone, dann Schenkung.",
    },
    { type: "h2", id: "erbe", text: "Was Pippin an Karl vererbt" },
    {
      type: "p",
      text: "Pippin stirbt 768. Seine Söhne **Karl** und **Karlmann** folgen – bald regiert Karl allein. Ohne 751 gäbe es keinen königlichen Karl, der 800 Kaiser wird.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – 751 Pippin wird König, Childerich III. ab. Zweitens – Salbung und Papst. Drittens – Pippinsche Schenkung 754/756, Kirchenstaat. Dann: Wissen beweisen.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? Die Fragen prüfen Jahr, Absetzung, Schenkung – und trennen Pippin von Martell und von Karl dem Großen.",
    },
  ],
  faq: [
    {
      q: "Wann ließ sich Pippin der Jüngere zum König erheben?",
      a: "751.",
    },
    {
      q: "Wen setzte Pippin ab?",
      a: "Childerich III., den letzten Merowinger; er kam ins Kloster.",
    },
    {
      q: "Welche Rolle spielte der Papst?",
      a: "Er legitimierte den Wechsel: Wer die Macht ausübt, soll auch König heißen; Pippin wurde gesalbt.",
    },
    {
      q: "Was ist die Pippinsche Schenkung?",
      a: "Die Übergabe mittelitalienischer Gebiete an den Papst 754/756 – Grundlage des Kirchenstaates.",
    },
    {
      q: "Gegen wen half Pippin dem Papst?",
      a: "Gegen die Langobarden.",
    },
    {
      q: "Zu welchem Parent-Thema gehört der Artikel?",
      a: "Zu den Hausmeiern / Karl Martell – Pippin macht aus Hausmeier-Macht Königtum.",
    },
    {
      q: "Wer folgt Pippin als berühmtester Sohn?",
      a: "Karl der Große (zunächst mit Karlmann).",
    },
  ],
  sources: [
    "Schieffer, R.: Die Karolinger, 2014",
    "Fouracre, P.: The Age of Charles Martel, 2000",
    "Überblicksdarstellungen zu Pippin und Kirchenstaat",
    "Deutsche Eroberung Lexikon: Saison 01 / Folge 2",
  ],
  questions: [
    q("Wann ließ sich Pippin der Jüngere zum König erheben?", ["714", "732", "751", "768"], 2, "Der letzte Merowinger Childerich III. kam ins Kloster."),
    q("Was entstand aus der „Pippinschen Schenkung“?", ["Das Herzogtum Bayern", "Der Kirchenstaat", "Die Mark Brandenburg", "Das Bistum Mainz"], 1, "Pippin übertrug dem Papst Gebiete in Mittelitalien."),
    q("Wen setzte Pippin 751 ab?", ["Karl Martell", "Childerich III.", "Leo III.", "Widukind"], 1, "Letzter Merowingerkönig."),
    q("Was legitimierte den Dynastiewechsel besonders?", ["Nur eine Volksabstimmung", "Paepstlicher Segen und Salbung", "Nur byzantinische Kronen", "Nur Runensteine"], 1, "Titel und Macht sollten zusammenfallen."),
    q("Gegen wen unterstützte Pippin den Papst?", ["Gegen die Langobarden", "Gegen die Bandkeramiker", "Gegen die Ottonen", "Gegen die Hanse"], 0, "Italienpolitik der Karolinger."),
    q("In welchen Jahren liegt die Pippinsche Schenkung?", ["732", "754/756", "800", "843"], 1, "Nach der Königserhebung."),
    q("Zu welchem Parent-Artikel gehört Pippin?", ["Bonifatius allein", "Hausmeier / Karl Martell", "Verdun 843", "Neandertaler"], 1, "Vertiefung von Folge 2."),
    q("Wohin kam Childerich III. nach der Absetzung?", ["Nach Byzanz als Kaiser", "Ins Kloster", "Nach England als König", "Nach Rom als Papst"], 1, "Politische Entmachtung ohne Hinrichtung."),
  ],
  body: [
    "751 setzte Pippin den letzten Merowinger Childerich III. ab und ließ sich zum König erheben und salben. Der Papst hatte zuvor erklärt, wer die Macht ausübe, solle auch König heißen.",
    "Im Gegenzug unterstützte Pippin den Papst gegen die Langobarden. Mit der „Pippinschen Schenkung“ (754/756) entstand die Grundlage des Kirchenstaates.",
  ],
};
