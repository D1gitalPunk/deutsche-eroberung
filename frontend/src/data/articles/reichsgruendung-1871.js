import { q } from "@/data/helpers";

/** SEO long-form article: Reichsgründung 1871 (Saison 06 / Folge 6) */
export const ARTICLE_REICHSGRUENDUNG_1871 = {
  id: "reichsgruendung-1871",
  episode: "e06-6",
  parent: null,
  title: "Kaiserreich gegründet",
  headline: "1871: Proklamation in Versailles, Verfassung, kleindeutsche Lösung",
  summary:
    "Am 18. Januar 1871 wurde Wilhelm I. im Spiegelsaal von Versailles zum Deutschen Kaiser ausgerufen. Das Deutsche Kaiserreich war ein Bundesstaat unter preußischer Hegemonie – die kleindeutsche Lösung ohne Österreich.",
  seo: {
    title: "Reichsgründung 1871: Versailles & Kaiserreich | Deutsche Eroberung",
    description:
      "18. Januar 1871: Kaiserproklamation in Versailles, Verfassungsskizze des Kaiserreichs und kleindeutsche Lösung – Kernfakten.",
    image: "/articles/reichsgruendung-1871/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wann wurde das Deutsche Kaiserreich gegründet?",
    text:
      "Am 18. Januar 1871 wurde Wilhelm I. im Spiegelsaal von Versailles zum Deutschen Kaiser proklamiert. Das Reich war ein Bundesstaat der deutschen Fürsten unter preußischer Führung ohne Österreich (kleindeutsche Lösung).",
  },
  takeaways: [
    "18. Januar 1871: Kaiserproklamation in Versailles.",
    "Kaiser: Wilhelm I.; Reichskanzler: Bismarck.",
    "Kleindeutsche Lösung: ohne Österreich.",
    "Verfassung: Bundesstaat mit starker preußischer Stellung.",
    "Symbolischer Ort: Spiegelsaal von Versailles während des Kriegs gegen Frankreich.",
  ],
  glossary: [
    { term: "Kaiserproklamation", text: "Ausrufung Wilhelms I. zum Deutschen Kaiser am 18. Januar 1871." },
    { term: "Kleindeutsche Lösung", text: "Deutsche Einheit ohne Österreich unter Preußen." },
    { term: "Bundesstaat", text: "Staat aus Gliedstaaten mit gemeinsamer Reichsgewalt." },
    { term: "Wilhelm I.", text: "König von Preußen und erster Deutscher Kaiser 1871–1888." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "**1871** ist das Jahr der **Reichsgründung**: Im Spiegelsaal von **Versailles** wird **Wilhelm I.** zum Deutschen Kaiser ausgerufen – mitten im Krieg gegen Frankreich.",
    },
    {
      type: "p",
      text: "Folge 6 der [Saison Napoleon & Deutsche Einigung](/spiel/epoche/epoche-06).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Reichsgründung 1871" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Datum", "18. Januar 1871"],
        ["Ort", "Spiegelsaal, Versailles"],
        ["Kaiser", "Wilhelm I."],
        ["Kanzler", "Otto von Bismarck"],
        ["Lösung", "kleindeutsch (ohne Österreich)"],
        ["Form", "Bundesstaat / Kaiserreich"],
      ],
    },
    {
      type: "p",
      text: "Das Datum erinnerte bewusst an die preußische Königskrönung von **1701** (ebenfalls 18. Januar).",
    },
    { type: "h2", id: "versailles", text: "Proklamation in Versailles" },
    {
      type: "p",
      text: "Die Proklamation fand im **Spiegelsaal von Versailles** statt – nicht in einer deutschen Hauptstadt. Der Ort signalisierte den Sieg über Frankreich.",
    },
    {
      type: "p",
      text: "Deutsche Fürsten und Militärs waren anwesend; die Reichsgründung war ein Akt der **Fürsten** und der preußischen Führung, kein reines Volksparlament.",
    },
    { type: "h2", id: "verfassung", text: "Verfassungsskizze" },
    {
      type: "p",
      text: "Die Reichsverfassung (aufbauend auf der Verfassung des Norddeutschen Bundes) schuf einen **Bundesstaat**: Kaiser, Reichskanzler, Bundesrat und Reichstag.",
    },
    {
      type: "p",
      text: "**Preußen** dominierte nach Größe, Militär und Stimmengewicht. Der Kaiser war zugleich König von Preußen; der Kanzler war dem Kaiser verantwortlich, nicht dem Reichstag allein.",
    },
    { type: "h2", id: "kleindeutsch", text: "Kleindeutsche Lösung" },
    {
      type: "p",
      text: "Das Reich umfasste die deutschen Staaten **ohne Österreich**. Das war die **kleindeutsche Lösung**, die Bismarck seit 1866 durchgesetzt hatte.",
    },
    {
      type: "p",
      text: "Damit endete die Epoche von 1806 bis 1871: vom Ende des Alten Reichs zum Deutschen Kaiserreich – Thema der nächsten Saison ist dessen innere Entwicklung.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Saison 07 behandelt das **Deutsche Kaiserreich** 1871–1918: Industrialisierung, Gesellschaft und Weg in den Ersten Weltkrieg.",
    },
  ],
  faq: [
    { q: "Wann war die Kaiserproklamation?", a: "Am 18. Januar 1871." },
    { q: "Wo fand sie statt?", a: "Im Spiegelsaal von Versailles." },
    { q: "Wer wurde Kaiser?", a: "Wilhelm I." },
    { q: "Was bedeutet kleindeutsch?", a: "Einheit ohne Österreich unter preußischer Führung." },
  ],
  sources: [
    "Nipperdey, T.: Deutsche Geschichte 1866–1918, Bd. 2, 1992",
    "Clark, C.: Preußen. Aufstieg und Niedergang, 2007",
    "Deutsche Eroberung Lexikon: Saison 06 / Reichsgründung 1871",
  ],
  questions: [
    q("Wann wurde Wilhelm I. zum Deutschen Kaiser proklamiert?", ["1848", "1866", "18. Januar 1871", "9. November 1918"], 2, "Im Spiegelsaal von Versailles."),
    q("Wo fand die Kaiserproklamation statt?", ["In der Paulskirche", "Im Spiegelsaal von Versailles", "In Königsberg 1701 erneut", "In Wien"], 1, "Während des Kriegs gegen Frankreich."),
    q("Wer wurde 1871 Deutscher Kaiser?", ["Franz II.", "Wilhelm I.", "Napoleon III.", "Friedrich Wilhelm IV."], 1, "Zugleich König von Preußen."),
    q("Wer wurde Reichskanzler?", ["Metternich", "Otto von Bismarck", "Blücher", "Kant"], 1, "Architekt der Einigungskriege."),
    q("Was bedeutet kleindeutsche Lösung 1871?", ["Reich mit Österreich", "Reich ohne Österreich unter Preußen", "Nur der Deutsche Bund erneut", "Nur Stadtstaaten"], 1, "Seit 1866 vorbereitet."),
    q("Welche Staatsform hatte das Kaiserreich?", ["Nur absolutistische Stadtrepublik", "Bundesstaat mit Kaiser, Bundesrat und Reichstag", "Nur reine Demokratie ohne Fürsten", "Nur Rheinbund"], 1, "Auf Basis des Norddeutschen Bundes."),
    q("Welcher Gliedstaat dominierte das Reich?", ["Bayern allein ohne Gewicht", "Preußen", "Nur Luxemburg", "Nur die Schweiz"], 1, "Größe, Heer, Verfassungspraxis."),
    q("An welches Datum erinnerte der 18. Januar bewusst?", ["Leipzig 1813", "Preußische Königskrönung 1701", "Karlsbad 1819", "Wartburg 1817"], 1, "Gleicher Kalendertag."),
  ],
  body: [
    "Am 18. Januar 1871 wurde Wilhelm I. in Versailles zum Deutschen Kaiser proklamiert.",
    "Das Kaiserreich war ein kleindeutscher Bundesstaat unter preußischer Hegemonie.",
  ],
};
