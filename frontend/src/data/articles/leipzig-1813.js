import { q } from "@/data/helpers";

/** SEO long-form article: Leipzig 1813 (Saison 06 / Folge 2 Vertiefung) */
export const ARTICLE_LEIPZIG_1813 = {
  id: "leipzig-1813",
  episode: "e06-2",
  parent: "befreiungskriege",
  title: "Leipzig 1813",
  headline: "Völkerschlacht bei Leipzig: 16.–19. Oktober 1813",
  summary:
    "Die Völkerschlacht bei Leipzig vom 16. bis 19. Oktober 1813 war eine der größten Schlachten der napoleonischen Kriege. Die Verbündeten besiegten Napoleon; der Rheinbund brach zusammen.",
  seo: {
    title: "Völkerschlacht Leipzig 1813 | Deutsche Eroberung",
    description:
      "Leipzig 16.–19. Oktober 1813: Völkerschlacht, Koalition gegen Napoleon, Folgen für Rheinbund und Befreiungskriege – Kernfakten.",
    image: "/articles/leipzig-1813/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was war die Völkerschlacht bei Leipzig?",
    text:
      "Vom 16. bis 19. Oktober 1813 schlug die Koalition aus Preußen, Österreich, Russland und Schweden Napoleon bei Leipzig. Die Niederlage zwang ihn zum Rückzug; viele Rheinbundstaaten wechselten die Seiten.",
  },
  takeaways: [
    "Völkerschlacht: 16.–19. Oktober 1813 bei Leipzig.",
    "Verbündete: u. a. Preußen, Österreich, Russland, Schweden.",
    "Napoleon unterlag und zog sich zurück.",
    "Der Rheinbund brach danach zusammen.",
    "Wendepunkt der Befreiungskriege in Deutschland.",
  ],
  glossary: [
    { term: "Völkerschlacht", text: "Bezeichnung für die Schlacht bei Leipzig 1813 wegen der vielen beteiligten Völker." },
    { term: "Koalition", text: "Bündnis mehrerer Mächte gegen Napoleon." },
    { term: "Rheinbund", text: "Napoleonischer Staatenbund; zerfiel nach Leipzig." },
    { term: "Leipzig", text: "Ort der Schlacht in Sachsen." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Im Oktober **1813** trifft bei **Leipzig** eine riesige Koalitionsarmee auf **Napoleon**. Die Schlacht entscheidet den Krieg in Deutschland.",
    },
    {
      type: "p",
      text: "Vertiefung zu den [Befreiungskriegen](/spiel/epoche/epoche-06/artikel/befreiungskriege).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Leipzig 1813" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Datum", "16.–19. Oktober 1813"],
        ["Ort", "Leipzig (Sachsen)"],
        ["Bezeichnung", "Völkerschlacht"],
        ["Sieger", "Koalition gegen Napoleon"],
        ["Beteiligte u. a.", "Preußen, Österreich, Russland, Schweden"],
        ["Folge", "Rückzug Napoleons, Zerfall des Rheinbunds"],
      ],
    },
    {
      type: "p",
      text: "Der Name **Völkerschlacht** betont die internationale Zusammensetzung der Armeen.",
    },
    { type: "h2", id: "verlauf", text: "Verlauf der Schlacht" },
    {
      type: "p",
      text: "Mehrere Tage tobten Kämpfe um Leipzig. Die Verbündeten drängten Napoleons Truppen zurück; am **19. Oktober** musste er die Stadt räumen.",
    },
    {
      type: "p",
      text: "Verluste und Materialverbrauch waren enorm. Die Schlacht gilt als eine der größten des 19. Jahrhunderts vor den Weltkriegen.",
    },
    { type: "h2", id: "folgen", text: "Folgen für Deutschland" },
    {
      type: "p",
      text: "Nach Leipzig brach der **Rheinbund** zusammen. Viele deutsche Staaten schlossen sich der Koalition an oder wurden neu ausgerichtet.",
    },
    {
      type: "p",
      text: "Der Weg nach Westen war offen: 1814 besetzten die Verbündeten Paris; 1815 folgte noch Waterloo nach Napoleons Rückkehr.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Zurück zum Überblick der [Befreiungskriege](/spiel/epoche/epoche-06/artikel/befreiungskriege) – und weiter zum Deutschen Bund.",
    },
  ],
  faq: [
    { q: "Wann war die Völkerschlacht?", a: "16.–19. Oktober 1813." },
    { q: "Wo fand sie statt?", a: "Bei Leipzig in Sachsen." },
    { q: "Wer siegte?", a: "Die Koalition gegen Napoleon." },
    { q: "Was geschah mit dem Rheinbund?", a: "Er brach nach der Niederlage Napoleons zusammen." },
  ],
  sources: [
    "Planert, U.: Der Mythos vom Befreiungskrieg, 2007",
    "Deutsche Eroberung Lexikon: Saison 06 / Leipzig 1813",
  ],
  questions: [
    q("Wann fand die Völkerschlacht bei Leipzig statt?", ["1806", "16.–19. Oktober 1813", "18. Juni 1815", "März 1848"], 1, "Höhepunkt der Befreiungskriege."),
    q("Wo lag das Schlachtfeld?", ["Bei Waterloo", "Bei Leipzig", "Bei Königgrätz", "Bei Sedan"], 1, "In Sachsen."),
    q("Warum heißt sie Völkerschlacht?", ["Weil nur ein Volk kämpfte", "Wegen der vielen beteiligten Völker/Armeen", "Weil sie im Mittelalter lag", "Weil Bismarck sie so nannte"], 1, "Internationale Koalition."),
    q("Wer unterlag bei Leipzig?", ["Blücher", "Napoleon", "Wellington allein", "Metternich"], 1, "Rückzug aus Deutschland."),
    q("Welche Mächte kämpften u. a. gegen Napoleon?", ["Nur Dänemark allein", "Preußen, Österreich, Russland, Schweden", "Nur die Schweiz", "Nur die Hanse"], 1, "Große Koalition."),
    q("Was geschah mit dem Rheinbund nach Leipzig?", ["Er wurde zum Kaiserreich", "Er brach zusammen", "Er annektierte Frankreich", "Er gründete die EU"], 1, "Viele Staaten wechselten die Seiten."),
    q("Wann räumte Napoleon Leipzig etwa?", ["Am 6. August 1806", "Am 19. Oktober 1813", "Am 18. Januar 1871", "Am 3. Juli 1866"], 1, "Letzter Schlachttag."),
    q("Zu welchem Parent-Thema gehört Leipzig 1813?", ["Paulskirche", "Befreiungskriege", "Reichsgründung 1871", "Kant"], 1, "Vertiefung Folge 2."),
  ],
  body: [
    "Die Völkerschlacht bei Leipzig vom 16. bis 19. Oktober 1813 besiegte Napoleon.",
    "Der Rheinbund zerfiel; die Befreiungskriege wendeten sich zugunsten der Koalition.",
  ],
};
