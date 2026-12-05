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
    image: "/articles/reichsgruendung-1871/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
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
      type: "figure",
      src: "/articles/reichsgruendung-1871/hero.jpg",
      alt: "Reichsgründung 1871: Deutsches Kaiserreich und kleindeutsche Lösung",
      width: 1200,
      height: 675,
      caption: "18. Januar 1871 – vom Bund zum Kaiserreich.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1871** ist das Jahr der **Reichsgründung**: Im Spiegelsaal von **Versailles** wird **Wilhelm I.** zum Deutschen Kaiser ausgerufen – mitten im Krieg gegen Frankreich.",
    },
    {
      type: "p",
      text: "Folge 6 der [Saison Napoleon & Deutsche Einigung](/spiel/epoche/epoche-06), nach [Bismarcks Einigungskriegen](/spiel/epoche/epoche-06/artikel/bismarck-einigung) und dem gescheiterten Weg der [Paulskirche](/spiel/epoche/epoche-06/artikel/paulskirche).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Nipperdey, T.: Deutsche Geschichte 1866–1918, Bd. 2 (1992)** und **Clark, C.: Preußen. Aufstieg und Niedergang (2007)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **18. Januar 1871** – **Versailles Spiegelsaal** – **Wilhelm I. Kaiser** – **Bismarck Reichskanzler** – **Bundesstaat** – **kleindeutsch**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Kaiserreich 1871** ≠ **Paulskirche 1849** ≠ **Deutscher Bund 1815** ≠ **Heiliges Römisches Reich 1806**.",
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
      text: "Das Datum erinnerte bewusst an die preußische Königskrönung von **1701** (ebenfalls **18. Januar**) – Symbolik für Kontinuität der Hohenzollern-Dynastie.",
    },
    {
      type: "p",
      text: "Quiz: Wann Proklamation? → **18. Januar 1871** – nicht 1848, nicht 1866, nicht 9. November 1918 (Ende).",
    },
    {
      type: "p",
      text: "Quiz: Wer Kaiser? → **Wilhelm I.** – nicht Franz II., nicht Friedrich Wilhelm IV., nicht Napoleon III.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **18.1.1871** · **Versailles** · **Wilhelm I. / Bismarck** · **kleindeutsch & Bundesstaat**.",
    },
    { type: "h2", id: "versailles", text: "Proklamation in Versailles" },
    {
      type: "figure",
      src: "/articles/reichsgruendung-1871/versailles.jpg",
      alt: "Kaiserproklamation 1871 im Spiegelsaal von Versailles",
      width: 1200,
      height: 675,
      caption: "Spiegelsaal – Sieg über Frankreich als Bühnenbild.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Die Proklamation fand im **Spiegelsaal von Versailles** statt – **nicht** in einer deutschen Hauptstadt. Der Ort signalisierte den **Sieg über Frankreich** und die Demütigung des Gegners.",
    },
    {
      type: "p",
      text: "Deutsche **Fürsten** und **Militärs** waren anwesend; die Reichsgründung war ein Akt der **Fürsten** und der preußischen Führung, kein reines Volksparlament wie 1848.",
    },
    {
      type: "p",
      text: "Quiz: Wo? → **Spiegelsaal Versailles** – nicht Paulskirche, nicht Königsberg 1701.",
    },
    {
      type: "p",
      text: "Quiz: An welches Datum erinnerte der 18. Januar? → **Preußische Königskrönung 1701** – nicht Leipzig 1813 oder Karlsbad 1819.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Versailles 1871** (Kaiserproklamation) ≠ **Versailles 1919** (Friedensvertrag nach dem Ersten Weltkrieg) – gleicher Ort, völlig andere Epoche.",
    },
    {
      type: "p",
      text: "Der Deutsch-Französische Krieg lief noch weiter – die Proklamation war **Politik im Krieg**, nicht Friedensschluss.",
    },
    { type: "h2", id: "verfassung", text: "Verfassungsskizze" },
    {
      type: "figure",
      src: "/articles/reichsgruendung-1871/verfassung.jpg",
      alt: "Reichsverfassung 1871: Bundesstaat, Kaiser, Bundesrat und Reichstag",
      width: 1200,
      height: 675,
      caption: "Bundesstaat – Kaiser und Parlament mit preußischer Dominanz.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die Reichsverfassung (aufbauend auf der Verfassung des **Norddeutschen Bundes**) schuf einen **Bundesstaat**: **Kaiser**, **Reichskanzler**, **Bundesrat** und **Reichstag**.",
    },
    {
      type: "p",
      text: "**Preußen** dominierte nach Größe, Militär und Stimmengewicht. Der Kaiser war zugleich **König von Preußen**; der Kanzler war dem Kaiser verantwortlich, nicht dem Reichstag allein.",
    },
    {
      type: "p",
      text: "Quiz: Reichskanzler 1871? → **Otto von Bismarck** – nicht Metternich, nicht Blücher.",
    },
    {
      type: "p",
      text: "Quiz: Staatsform? → **Bundesstaat mit Kaiser, Bundesrat und Reichstag** – nicht reine Stadtrepublik, nicht bloßer Rheinbund.",
    },
    {
      type: "p",
      text: "Der **Reichstag** wurde gewählt – aber **Reichsgewalt** blieb stark bei Kaiser und Bundesrat der Gliedstaaten.",
    },
    {
      type: "callout",
      title: "Oktroyierte Verfassung",
      text: "Die Verfassung wurde **von den Fürsten** und Bismarck gestaltet – Parlamentsarbeit **1848/49** war gescheitert; 1871 ist **Einigung von oben**.",
    },
    { type: "h2", id: "kleindeutsch", text: "Kleindeutsche Lösung" },
    {
      type: "figure",
      src: "/articles/reichsgruendung-1871/kleindeutsch.jpg",
      alt: "Kleindeutsche Lösung 1871: Reich ohne Österreich unter Preußen",
      width: 1200,
      height: 675,
      caption: "Ohne Österreich – preußische Hegemonie.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Das Reich umfasste die deutschen Staaten **ohne Österreich**. Das war die **kleindeutsche Lösung**, die [Bismarck](/spiel/epoche/epoche-06/artikel/bismarck-einigung) seit **1866** durchgesetzt hatte.",
    },
    {
      type: "p",
      text: "Quiz: kleindeutsch 1871? → **Reich ohne Österreich unter Preußen** – nicht großdeutsch mit Wien.",
    },
    {
      type: "p",
      text: "Quiz: dominierender Gliedstaat? → **Preußen** – Größe, Heer, Verfassungspraxis.",
    },
    {
      type: "p",
      text: "Damit endete die Epoche von **1806** bis **1871**: vom **Ende des Alten Reichs** zum **Deutschen Kaiserreich** – Thema der nächsten Saison ist dessen innere Entwicklung.",
    },
    {
      type: "callout",
      title: "Folge in der Spielreihe",
      text: "Saison 07: **Deutsches Kaiserreich 1871–1918** – Industrialisierung, Gesellschaft, Erster Weltkrieg.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Saison 07 behandelt das **Deutsche Kaiserreich** 1871–1918: Industrialisierung, Gesellschaft und Weg in den Ersten Weltkrieg.",
    },
    {
      type: "p",
      text: "Rückblick Saison 06: von [Napoleon](/spiel/epoche/epoche-06) über Bund, [1848](/spiel/epoche/epoche-06/artikel/revolution-1848) und [Bismarck](/spiel/epoche/epoche-06/artikel/bismarck-einigung) bis **1871**. Drei Quiz-Punkte: **Versailles** – **Verfassung** – **kleindeutsch**.",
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