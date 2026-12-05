import { q } from "@/data/helpers";

/** SEO long-form article: Die Hausmeier und Karl Martell (Saison 01 / Folge 2) */
export const ARTICLE_HAUSMEIER = {
  id: "hausmeier",
  episode: "e01-2",
  parent: null,
  title: "Die Hausmeier und Karl Martell",
  headline: "Hausmeier und Karl Martell: Macht hinter dem Thron, Sieg 732",
  summary:
    "Im 7. Jahrhundert schwindet die Macht der Merowingerkönige. Die Hausmeier – oberste Verwalter des Königshofes – regieren faktisch. Karl Martell („der Hammer“) siegt 732 bei Tours/Poitiers und festigt die karolingische Linie.",
  seo: {
    title: "Hausmeier & Karl Martell: Tours/Poitiers 732 | Deutsche Eroberung",
    description:
      "Hausmeier als wahre Macht hinter den Merowingern, Karl Martell der Hammer, Schlacht von Tours und Poitiers 732 – Aufstieg der Karolinger erklärt.",
    image: "/articles/hausmeier/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-05",
  },
  takeaways: [
    "Hausmeier leiteten den Königshof und wurden im 7. Jahrhundert die eigentlichen Herrscher.",
    "Die spätere Karolingerfamilie stieg über dieses Amt auf.",
    "Karl Martell („der Hammer“, von lat. martellus) besiegte 732 ein arabisch-berberisches Heer zwischen Tours und Poitiers.",
    "Der Sieg festigte die Macht seiner Familie – noch ohne Königstitel.",
    "Danach folgen Mission (Bonifatius) und Dynastiewechsel (Pippin 751).",
  ],
  glossary: [
    { term: "Hausmeier", text: "Oberster Verwalter des fränkischen Königshofes (maior domus); faktischer Machthaber in der späten Merowingerzeit." },
    { term: "Karl Martell", text: "Hausmeier († 741); Beiname „der Hammer“; Sieger von 732; Großvater Karls des Großen." },
    { term: "Tours und Poitiers", text: "Schlacht 732 zwischen Karl Martell und einem arabisch-berberischen Heer aus al-Andalus." },
    { term: "Karolinger", text: "Dynastie, die über Hausmeier-Amt und Pippins Königserhebung (751) die Merowinger ablöst." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/hausmeier/hero.jpg",
      alt: "Hausmeier neben einem merowingischen König auf dem Thron in einer fränkischen Halle",
      width: 1200,
      height: 675,
      caption: "Der Thron bleibt – die Macht wandert in die Verwaltung.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach [Chlodwig](/spiel/epoche/epoche-01/artikel/chlodwig) und den [Reichsteilungen](/spiel/epoche/epoche-01/artikel/lex-salica) wirkt das Frankenreich groß – und zerstritten. Im **7. Jahrhundert** verlieren die **Merowingerkönige** an Handlungsmacht. Wer regiert dann wirklich? Die **Hausmeier**.",
    },
    {
      type: "p",
      text: "Dieser Artikel eröffnet Folge 2 der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01): Amt, Aufstieg, **732**. Die Mission mit [Bonifatius](/spiel/epoche/epoche-01/artikel/bonifatius) und der Königstitel mit [Pippin](/spiel/epoche/epoche-01/artikel/pippin) schließen direkt an.",
    },
    {
      type: "p",
      text: "Merke die Dramaturgie: Erst Macht ohne Krone (Hausmeier) – dann Krone mit päpstlichem Segen (751). Karl Martell ist die Brücke dazwischen.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Hausmeier und Martell" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Amt", "Hausmeier (maior domus)"],
        ["Funktion", "Leitung des Königshofes; faktische Herrschaft"],
        ["Zentrale Figur", "Karl Martell"],
        ["Beiname", "der Hammer (lat. martellus)"],
        ["Schlacht", "732 Tours und Poitiers"],
        ["Gegner 732", "arabisch-berberisches Heer"],
        ["Folge", "Macht der späteren Karolinger gefestigt"],
      ],
    },
    {
      type: "p",
      text: "„Faulkönige“ ist ein späteres Schimpfwort – polemisch, aber die Richtung stimmt: Titel ja, Steuer und Heer oft nein. Die Hausmeier füllen die Lücke.",
    },
    { type: "h2", id: "amt", text: "Was ein Hausmeier war" },
    {
      type: "p",
      text: "Der **Hausmeier** ist kein König und kein einfacher Diener. Er organisiert Hof, Gefolgschaft, Güter und oft das Heer. In Teilreichen (Austrasien, Neustrien, Burgund) gibt es zeitweise eigene Hausmeier – Rivalität inklusive.",
    },
    {
      type: "p",
      text: "Wer das Amt erblich macht, baut eine Dynastie *neben* dem Thron. Genau das gelingt der Familie, die wir später **Karolinger** nennen – über Pippin den Mittleren, Karl Martell, Pippin den Jüngeren bis zu Karl dem Großen.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Das Amt, das den Aufstieg trägt, heißt **Hausmeier** – nicht Bischof, nicht Herzog von Bayern, nicht Kanzler.",
    },
    {
      type: "callout",
      title: "Lateinischer Name",
      text: "maior domus = „der Größere des Hauses“. Daraus wird im Deutschen Hausmeier. Inhaltlich: Chef der königlichen Domäne und Verwaltung.",
    },
    { type: "h2", id: "martell", text: "Karl Martell: der Hammer" },
    {
      type: "figure",
      src: "/articles/hausmeier/hammer.jpg",
      alt: "Karl Martell mit Kriegshammer und Schild vor einem Schlachtfeld",
      width: 1200,
      height: 675,
      caption: "martellus – Beiname mit Programm: zuschlagen, ordnen, halten.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Karl Martell** († 741) setzt sich in Machtkämpfen durch und wird der bestimmende Hausmeier. Sein Beiname kommt von lateinisch **martellus** – **der Hammer**. Er hämmert Gegner und rivalisierende Adlige in eine Ordnung, die seiner Familie dient.",
    },
    {
      type: "p",
      text: "Er trägt noch nicht den Königstitel. Aber er verteilt Land an Gefolgsleute, führt Kriege und entscheidet, wer im Reich zählt. Für die Zeitgenossen ist klar: Hier liegt die Exekutive.",
    },
    {
      type: "p",
      text: "Sein Sohn **Pippin der Jüngere** wird den Titel nachreichen. Sein Enkel **Karl** wird Kaiser. Ohne Martells Fundament fehlt die Stufe.",
    },
    { type: "h2", id: "732", text: "732: Tours und Poitiers" },
    {
      type: "figure",
      src: "/articles/hausmeier/poitiers.jpg",
      alt: "Schlacht von Tours und Poitiers 732: Franken gegen Reiter aus al-Andalus",
      width: 1200,
      height: 675,
      caption: "732: Zwischen Tours und Poitiers trifft Martells Heer auf den Vorstoß aus al-Andalus.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Im Jahr **732** besiegt Karl Martell zwischen **Tours und Poitiers** ein **arabisch-berberisches** Heer, das aus dem muslimisch beherrschten Spanien (al-Andalus) nach Norden vorgestoßen war.",
    },
    {
      type: "p",
      text: "Die Schlacht wurde später zum Mythos („Rettung Europas“). Historisch präziser: ein wichtiger Sieg, der Martells Prestige und die fränkische Kontrolle über Aquitanien stärkt – und die Hausmeier-Macht zementiert.",
    },
    {
      type: "p",
      text: "Für Schule und Quiz: Jahr **732**, Ort **Tours und Poitiers**, Sieger **Karl Martell**, Gegner **arabisch-berberisches Heer**. Nicht verwechseln mit Lechfeld (Ungarn, 955) oder Fontenoy (Brüderkrieg, 841).",
    },
    {
      type: "p",
      text: "Forschung diskutiert Details von Ort, Stärke und Folgen. Der Kanon-Fakt bleibt stabil genug für den Spielbogen.",
    },
    {
      type: "p",
      text: "Politisch zählt vor allem das Signal nach innen: Martell kann mobilisieren, siegen und belohnen. Genau das braucht ein Hausmeier, der Dynastie bauen will.",
    },
    { type: "h2", id: "danach", text: "Was danach kommt" },
    {
      type: "p",
      text: "Martell stirbt 741. Die Söhne teilen Einfluss – Pippin setzt sich durch. Parallel organisiert **Bonifatius** Kirche und Mission im Osten. 751 greift Pippin nach der Krone.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – Hausmeier = faktische Macht. Zweitens – Martell = Hammer. Drittens – 732 Tours/Poitiers. Dann: Wissen beweisen – und weiter zu Mission und Salbung.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? Die Fragen prüfen Amt, Beiname und Schlacht – und trennen Martell von Pippin und Karl dem Großen.",
    },
  ],
  faq: [
    {
      q: "Was war ein Hausmeier?",
      a: "Der oberste Verwalter des fränkischen Königshofes; in der späten Merowingerzeit oft der eigentliche Herrscher.",
    },
    {
      q: "Welches Amt nutzten die Karolinger zum Aufstieg?",
      a: "Das Amt des Hausmeiers.",
    },
    {
      q: "Wer war Karl Martell?",
      a: "Hausmeier († 741), genannt „der Hammer“, Sieger von 732 und Großvater Karls des Großen.",
    },
    {
      q: "Was bedeutet der Beiname „Martell“?",
      a: "Der Hammer – von lateinisch martellus.",
    },
    {
      q: "Welche Schlacht 732 machte Karl Martell berühmt?",
      a: "Die Schlacht zwischen Tours und Poitiers gegen ein arabisch-berberisches Heer.",
    },
    {
      q: "Wurde Karl Martell König?",
      a: "Nein. Den Königstitel nimmt erst sein Sohn Pippin der Jüngere 751 an.",
    },
    {
      q: "Warum zählt 732 für die Karolinger?",
      a: "Der Sieg steigerte Prestige und festigte die familiäre Machtbasis vor dem Dynastiewechsel.",
    },
  ],
  sources: [
    "Fouracre, P.: The Age of Charles Martel, 2000",
    "Schieffer, R.: Die Karolinger, 2014",
    "Überblicksdarstellungen zur späten Merowingerzeit",
    "Deutsche Eroberung Lexikon: Saison 01 / Folge 2",
  ],
  questions: [
    q("Welches Amt nutzten die Karolinger zum Aufstieg?", ["Bischof", "Hausmeier", "Herzog von Bayern", "Kanzler"], 1, "Die Hausmeier leiteten den Königshof."),
    q("Welche Schlacht 732 machte Karl Martell berühmt?", ["Tours und Poitiers", "Lechfeld", "Fontenoy", "Riade"], 0, "Er besiegte ein arabisch-berberisches Heer."),
    q("Was bedeutet der Beiname „Martell“?", ["Der Fromme", "Der Hammer", "Der Große", "Der Kahle"], 1, "Abgeleitet vom lateinischen martellus."),
    q("Wer siegte 732 zwischen Tours und Poitiers?", ["Pippin der Jüngere", "Karl Martell", "Bonifatius", "Ludwig der Fromme"], 1, "Hausmeier, noch ohne Königstitel."),
    q("Gegen wen kämpfte Martell 732?", ["Gegen die Sachsen allein", "Gegen ein arabisch-berberisches Heer", "Gegen die Hunnen", "Gegen Byzanz"], 1, "Vorstoß aus al-Andalus."),
    q("Wann fand die Schlacht von Tours/Poitiers statt?", ["714", "732", "751", "800"], 1, "Klassisches Merksjahr der Hausmeier-Zeit."),
    q("Was waren die Hausmeier vor allem?", ["Nur Mönche", "Oberste Verwalter des Königshofes", "Nur Kaufleute", "Nur Schiffsführer"], 1, "maior domus."),
    q("Wer wird nach Martell König der Franken?", ["Sofort Karl der Große", "Pippin der Jüngere (751)", "Chlodwig I.", "Konrad I."], 1, "Dynastiewechsel mit päpstlichem Segen."),
  ],
  body: [
    "Im 7. Jahrhundert verloren die Merowingerkönige an Macht. Die eigentliche Herrschaft übten die Hausmeier aus, die obersten Verwalter des Königshofes – allen voran die Familie der späteren Karolinger.",
    "Karl Martell („der Hammer“) besiegte 732 zwischen Tours und Poitiers ein arabisch-berberisches Heer und festigte die Macht seiner Familie.",
  ],
};
