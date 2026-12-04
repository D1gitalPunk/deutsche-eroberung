import { q } from "@/data/helpers";

/** SEO long-form article: Die Pestpogrome (Saison 03 / Folge 4) */
export const ARTICLE_POGROME = {
  id: "pogrome",
  episode: "e03-4",
  parent: "pest",
  title: "Die Pestpogrome 1348–1350",
  headline: "Pestpogrome: Brunnenlüge, Ermordung und Erfurter Schatz",
  summary:
    "Juden wurden fälschlich beschuldigt, Brunnen vergiftet zu haben. In Städten wie Straßburg, Erfurt, Mainz und Köln wurden Gemeinden ermordet oder vertrieben – oft bevor die Pest die Stadt erreichte. Der Erfurter Schatz und die Alte Synagoge Erfurt erinnern daran.",
  seo: {
    title: "Pestpogrome 1348–1350 & Erfurt | Deutsche Eroberung",
    description:
      "Pestpogrome 1348–1350: Brunnenvergiftungs-Lüge, Gewalt in Straßburg, Erfurt, Mainz und Köln, Erfurter Schatz 1349 und Alte Synagoge als UNESCO-Welterbe seit 2023.",
    image: "/articles/pogrome/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was waren die Pestpogrome?",
    text:
      "1348–1350 wurden jüdische Gemeinden auf Grundlage der Lüge, sie hätten Brunnen vergiftet, ermordet oder vertrieben – oft noch bevor die Pest die Stadt erreichte. Der 1998 entdeckte Erfurter Schatz wurde vermutlich 1349 versteckt; die Alte Synagoge Erfurt ist seit 2023 UNESCO-Welterbe.",
  },
  takeaways: [
    "Die Anschuldigung der Brunnenvergiftung war eine antijüdische Lüge.",
    "In zahlreichen Städten wurden Gemeinden ermordet oder vertrieben.",
    "Betroffen u. a. Straßburg, Erfurt, Mainz und Köln.",
    "Oft geschah die Gewalt, bevor die Pest die Stadt erreichte.",
    "Erfurter Schatz (vermutlich 1349 versteckt, entdeckt 1998); Alte Synagoge seit 2023 UNESCO-Welterbe.",
  ],
  glossary: [
    { term: "Brunnenlüge", text: "Falsche Behauptung, Juden hätten Brunnen vergiftet – Vorwand für Pogrome." },
    { term: "Pestpogrom", text: "Gewalt gegen jüdische Gemeinden in der Pestzeit 1348–1350." },
    { term: "Erfurter Schatz", text: "Vermutlich 1349 von einem jüdischen Kaufmann versteckt; 1998 entdeckt." },
    { term: "Alte Synagoge Erfurt", text: "Seit 2023 UNESCO-Welterbe als Teil des jüdisch-mittelalterlichen Erbes." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Zur Pest gehört nicht nur Sterben und Buße – sondern **Verfolgung**. Die [Pest](/spiel/epoche/epoche-03/artikel/pest) wird zum Vorwand für Gewalt gegen jüdische Gemeinden.",
    },
    {
      type: "p",
      text: "Vertiefung zu Folge 4 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Pestpogrome" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Zeit", "1348–1350"],
        ["Lüge", "Brunnenvergiftung"],
        ["Folge", "Ermordung oder Vertreibung"],
        ["Beispiele", "Straßburg, Erfurt, Mainz, Köln"],
        ["Erfurter Schatz", "Vermutlich 1349 versteckt; entdeckt 1998"],
        ["UNESCO", "Alte Synagoge Erfurt seit 2023"],
      ],
    },
    { type: "h2", id: "brunnenluege", text: "Die Brunnenlüge" },
    {
      type: "p",
      text: "Juden werden fälschlich beschuldigt, **Brunnen vergiftet** zu haben. Das ist eine **antijüdische Verschwörungserzählung** – keine Tatsache. Sie dient als Vorwand für Gewalt.",
    },
    {
      type: "p",
      text: "Im Quiz: Die Lüge lautet Brunnenvergiftung – nicht Erntebrand, Rattenzucht oder Papstentführung.",
    },
    { type: "h2", id: "staedte", text: "Gewalt in den Städten" },
    {
      type: "p",
      text: "In zahlreichen Städten – etwa **Straßburg**, **Erfurt**, **Mainz** und **Köln** – werden jüdische Gemeinden **ermordet oder vertrieben**. Oft geschieht das **noch bevor die Pest die Stadt erreicht**.",
    },
    {
      type: "callout",
      title: "Vor der Pest",
      text: "Die Chronologie ist entscheidend: Viele Pogrome laufen der lokalen Pest voraus. Angst und Hetze reichen als Auslöser.",
    },
    { type: "h2", id: "erfurt", text: "Erfurter Schatz und Alte Synagoge" },
    {
      type: "p",
      text: "Der **1998** entdeckte **Erfurter Schatz** wurde vermutlich **1349** von einem jüdischen Kaufmann versteckt. Die **Alte Synagoge Erfurt** gehört seit **2023** zum UNESCO-Welterbe – als Teil des jüdisch-mittelalterlichen Erbes Erfurts.",
    },
    {
      type: "p",
      text: "Schatz und Synagoge sind materielle Zeugen einer zerstörten Gemeinde – nicht Kirchenschatz, nicht Hanse, nicht Reichskleinodien.",
    },
    { type: "h2", id: "quellen", text: "Wie wir das wissen" },
    {
      type: "p",
      text: "Vertiefend u. a. **Haverkamp, A. (Hg.): Geschichte der Juden im Mittelalter (2002)** und die Vermittlung an der **Alten Synagoge Erfurt**. Chroniken und archäologische Funde stützen Ort und Zeit der Gewalt.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Zurück zur Seuche: [Der Schwarze Tod](/spiel/epoche/epoche-03/artikel/pest). Folge 5: [Universitäten](/spiel/epoche/epoche-03/artikel/universitaeten) und [Konzil von Konstanz](/spiel/epoche/epoche-03/artikel/konstanz).",
    },
    {
      type: "p",
      text: "Drei Punkte: Brunnenlüge; Mord und Vertreibung; Erfurt 1349/1998/2023. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Welche Lüge wurde gegen Juden verbreitet?", a: "Sie hätten Brunnen vergiftet." },
    { q: "Was geschah in vielen Städten 1348–1350?", a: "Jüdische Gemeinden wurden ermordet oder vertrieben." },
    { q: "Was ist der Erfurter Schatz?", a: "Ein vermutlich 1349 versteckter Schatz eines jüdischen Kaufmanns; entdeckt 1998." },
    { q: "Seit wann ist die Alte Synagoge Erfurt UNESCO-Welterbe?", a: "Seit 2023." },
  ],
  sources: [
    "Haverkamp, A. (Hg.): Geschichte der Juden im Mittelalter, 2002",
    "Alte Synagoge Erfurt",
    "Deutsche Eroberung Lexikon: Saison 03 / Folge 4",
  ],
  questions: [
    q("Welche Lüge wurde gegen Juden verbreitet?", ["Sie hätten die Ernte verbrannt", "Sie hätten Brunnen vergiftet", "Sie hätten Ratten gezüchtet", "Sie hätten den Papst entführt"], 1, "Eine antijüdische Verschwörungserzählung."),
    q("Was geschah in vielen Städten 1348–1350?", ["Jüdische Gemeinden wurden ermordet oder vertrieben", "Synagogen wurden neu gebaut", "Juden wurden Bürgermeister", "Es gab Friedensfeste"], 0, "Oft schon bevor die Pest die Stadt erreichte."),
    q("Was ist der Erfurter Schatz?", ["Ein Kirchenschatz", "Ein 1349 versteckter Schatz eines jüdischen Kaufmanns", "Der Schatz der Hanse", "Die Reichskleinodien"], 1, "Entdeckt 1998."),
    q("Seit wann ist die Alte Synagoge Erfurt UNESCO-Welterbe?", ["1978", "2001", "2023", "Noch gar nicht"], 2, "Als Teil des jüdisch-mittelalterlichen Erbes Erfurts."),
    q("Wann wurde der Erfurter Schatz entdeckt?", ["1349", "1998", "2023", "1450"], 1, "Archäologischer Fund."),
    q("Welche Städte waren u. a. Schauplatz der Pogrome?", ["Straßburg, Erfurt, Mainz, Köln", "Nur Rom", "Nur Lübeck", "Nur Wien"], 0, "Zahlreiche Städte."),
    q("Wann geschah die Gewalt oft relativ zur Pest?", ["Erst Jahre danach", "Oft bevor die Pest die Stadt erreichte", "Nur im 16. Jahrhundert", "Nie"], 1, "Hetze und Angst."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Der Schwarze Tod", "Gutenberg", "Hanse", "Goldene Bulle"], 0, "Vertiefung von Folge 4."),
  ],
  body: [
    "Juden wurden fälschlich beschuldigt, Brunnen vergiftet zu haben. In zahlreichen Städten – etwa Straßburg, Erfurt, Mainz und Köln – wurden jüdische Gemeinden ermordet oder vertrieben, oft noch bevor die Pest die Stadt erreichte.",
    "Der 1998 entdeckte Erfurter Schatz wurde vermutlich 1349 von einem jüdischen Kaufmann versteckt. Die Alte Synagoge Erfurt gehört seit 2023 zum UNESCO-Welterbe.",
  ],
};
