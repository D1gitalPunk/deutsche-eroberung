import { q } from "@/data/helpers";

/** SEO long-form article: Herero und Nama (Saison 07 / Folge 4 Vertiefung) */
export const ARTICLE_HERERO_NAMA = {
  id: "herero-nama",
  episode: "e07-4",
  parent: "kolonialismus",
  title: "Herero und Nama",
  headline: "Völkermord in Deutsch-Südwestafrika 1904–1908",
  summary:
    "Nach Aufständen der Herero (1904) und Nama in Deutsch-Südwestafrika führten deutsche Kolonialtruppen einen Vernichtungskrieg. Zehntausende starben; die Tat gilt als Völkermord.",
  seo: {
    title: "Völkermord an Herero und Nama | Deutsche Eroberung",
    description:
      "Aufstände 1904, Vernichtungsbefehl von Trothas und Völkermord an Herero und Nama in Deutsch-Südwestafrika – faktisch und kritisch.",
    image: "/articles/herero-nama/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was war der Völkermord an Herero und Nama?",
    text:
      "1904 erhoben sich die Herero in Deutsch-Südwestafrika, später auch die Nama. Unter General Lothar von Trotha führten deutsche Truppen einen Vernichtungskrieg; viele Menschen starben durch Militärgewalt, Vertreibung in die Wüste und Lager. Historiker und später auch die deutsche Politik bezeichnen dies als Völkermord.",
  },
  takeaways: [
    "Ort: Deutsch-Südwestafrika (heutiges Namibia).",
    "Herero-Aufstand: 1904; Nama folgten.",
    "Befehlshaber: Lothar von Trotha.",
    "Vernichtungskrieg, Vertreibung, Lager – zehntausende Todesopfer.",
    "Heute als Völkermord anerkannt und kritisch erinnert.",
  ],
  glossary: [
    { term: "Herero", text: "Volk in Südwestafrika; Opfer des Völkermords." },
    { term: "Nama", text: "Volk in Südwestafrika; ebenfalls Opfer des Völkermords." },
    { term: "von Trotha", text: "Lothar von Trotha; deutscher General mit Vernichtungsbefehl 1904." },
    { term: "Völkermord", text: "Vorsätzliche Zerstörung einer Gruppe als solcher; hier auf 1904–1908 bezogen." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Die Geschichte der deutschen Kolonien ist ohne den **Völkermord an den Herero und Nama** nicht ehrlich erzählbar. Hier geht es um Fakten, Verantwortung und Erinnerung – ohne Spektakel.",
    },
    {
      type: "p",
      text: "Vertiefung zu [Kolonialismus](/spiel/epoche/epoche-07/artikel/kolonialismus).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Herero und Nama" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Kolonie", "Deutsch-Südwestafrika"],
        ["Heute", "Namibia"],
        ["Herero-Aufstand", "1904"],
        ["Zeitraum Vernichtung", "1904–1908"],
        ["Befehlshaber", "Lothar von Trotha"],
        ["Bewertung", "Völkermord"],
      ],
    },
    {
      type: "p",
      text: "Anlass waren koloniale Landnahme, Entrechtung und Gewalt. Die Antwort des Reichs war keine bloße „Strafexpedition“, sondern systematische Vernichtungspolitik.",
    },
    { type: "h2", id: "aufstand", text: "Aufstände 1904" },
    {
      type: "p",
      text: "**1904** erhoben sich die **Herero** gegen die deutsche Kolonialherrschaft. Später kämpften auch die **Nama** gegen die Kolonialmacht.",
    },
    {
      type: "p",
      text: "Nach militärischen Niederlagen der Aufständischen verschärfte die deutsche Führung den Krieg gegen die gesamte Bevölkerung der betroffenen Gruppen.",
    },
    { type: "h2", id: "voelkermord", text: "Vernichtung und Völkermord" },
    {
      type: "p",
      text: "General **Lothar von Trotha** erließ **1904** einen Befehl, der auf Vertreibung und Vernichtung der Herero zielte. Überlebende wurden in die Wüste abgedrängt; viele starben an Hunger und Durst.",
    },
    {
      type: "p",
      text: "Lager und Zwangsarbeit forderten weitere Opfer unter Herero und Nama (**1904–1908**). Die Tat wird in der Geschichtswissenschaft als **Völkermord** bewertet; die Erinnerung bleibt Teil deutscher Verantwortung.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Zurück zu [Kolonialismus](/spiel/epoche/epoche-07/artikel/kolonialismus). Folge 5 führt in die Julikrise und den Weg in den Weltkrieg.",
    },
  ],
  faq: [
    { q: "Wo geschah der Völkermord?", a: "In Deutsch-Südwestafrika (heutiges Namibia)." },
    { q: "Wann begann der Herero-Aufstand?", a: "1904." },
    { q: "Wer erließ den Vernichtungsbefehl?", a: "General Lothar von Trotha." },
    { q: "Wie wird die Tat bewertet?", a: "Als Völkermord." },
  ],
  sources: [
    "Zimmerer, J. / Zeller, J. (Hg.): Völkermord in Deutsch-Südwestafrika, 2003",
    "Gewald, J.-B.: Herero Heroes, 1999",
    "Deutsche Eroberung Lexikon: Saison 07 / Herero und Nama",
  ],
  questions: [
    q("In welcher Kolonie geschah der Völkermord an Herero und Nama?", ["Deutsch-Ostafrika allein", "Deutsch-Südwestafrika", "Nur Togo ohne Krieg", "Nur dem Pazifik ohne Afrika"], 1, "Heutiges Namibia."),
    q("Wann begann der Herero-Aufstand?", ["1871", "1904", "1914", "1918"], 1, "Gegen die Kolonialherrschaft."),
    q("Wer erließ 1904 einen Vernichtungsbefehl?", ["Bismarck", "Lothar von Trotha", "Tirpitz allein", "Metternich"], 1, "Deutscher General in Südwestafrika."),
    q("Welchen Zeitraum nennt man für den Vernichtungskrieg oft?", ["1815–1819", "1904–1908", "1848–1849", "1939–1940 nur"], 1, "Herero und Nama."),
    q("Wie bewerten Historiker die Tat?", ["Nur als Handelsstreit", "Als Völkermord", "Nur als Schulreform", "Nur als zufällige Naturkatastrophe"], 1, "Systematische Vernichtungspolitik."),
    q("Welches heutige Land entspricht dem Kolonialgebiet?", ["Schweiz", "Namibia", "Kanada", "Japan"], 1, "Deutsch-Südwestafrika."),
    q("Wer waren neben den Herero weitere Opfer des Völkermords?", ["Nur die Hanse", "Die Nama", "Nur preußische Offiziere", "Nur britische Touristen"], 1, "Ebenfalls verfolgt und dezimiert."),
    q("Zu welchem Parent-Thema gehört Herero und Nama?", ["Sozialgesetzgebung", "Kolonialismus", "Paulskirche", "Kant"], 1, "Vertiefung Folge 4."),
  ],
  body: [
    "1904 erhoben sich Herero und später Nama gegen die deutsche Kolonialherrschaft.",
    "Unter von Trotha führten deutsche Truppen einen Vernichtungskrieg; die Tat gilt als Völkermord.",
  ],
};
