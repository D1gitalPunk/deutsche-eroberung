import { q } from "@/data/helpers";

/** SEO long-form article: Kolonialismus (Saison 07 / Folge 4) */
export const ARTICLE_KOLONIALISMUS = {
  id: "kolonialismus",
  episode: "e07-4",
  parent: null,
  title: "Kolonialismus",
  headline: "Deutsche Kolonien in Afrika und der Pazifikregion",
  summary:
    "Ab den 1880er Jahren erwarb das Deutsche Reich Kolonien in Afrika und im Pazifik. Kolonialherrschaft bedeutete Ausbeutung und Gewalt; in Deutsch-Südwestafrika verübten deutsche Truppen den Völkermord an Herero und Nama.",
  seo: {
    title: "Deutscher Kolonialismus | Deutsche Eroberung",
    description:
      "Deutsche Kolonien ab den 1880er Jahren, Herrschaftspraxis und Verweis auf den Völkermord an Herero und Nama – Kernfakten.",
    image: "/articles/kolonialismus/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was war der deutsche Kolonialismus?",
    text:
      "Seit den 1880er Jahren besaß das Deutsche Reich Kolonien in Afrika (u. a. Deutsch-Südwestafrika, Deutsch-Ostafrika, Kamerun, Togo) und im Pazifik. Die Herrschaft diente wirtschaftlichen und machtpolitischen Zielen und war mit Gewalt verbunden.",
  },
  takeaways: [
    "Kolonieerwerb vor allem ab den 1880er Jahren.",
    "Gebiete u. a. in Afrika und im Pazifik.",
    "Ziele: Rohstoffe, Märkte, Prestige, Weltpolitik.",
    "Kolonialherrschaft mit Zwang und Ungleichheit.",
    "In Deutsch-Südwestafrika: Völkermord an Herero und Nama (1904–1908).",
  ],
  glossary: [
    { term: "Kolonialismus", text: "Beherrschung und Ausbeutung überseeischer Gebiete durch eine Kolonialmacht." },
    { term: "Deutsch-Südwestafrika", text: "Deutsche Kolonie; Gebiet des heutigen Namibia." },
    { term: "Deutsch-Ostafrika", text: "Deutsche Kolonie in Ostafrika (u. a. Teile des heutigen Tansania)." },
    { term: "Schutzgebiete", text: "Zeitgenössische Bezeichnung für deutsche Kolonien." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Auch das junge Kaiserreich wurde **Kolonialmacht**. Die Geschichte dieser Herrschaft gehört zur kritischen Erinnerung – nicht zur Heldengeschichte.",
    },
    {
      type: "p",
      text: "Folge 4 der [Saison Deutsches Kaiserreich](/spiel/epoche/epoche-07).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Deutscher Kolonialismus" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Beginn intensiv", "1880er Jahre"],
        ["Afrika u. a.", "Südwestafrika, Ostafrika, Kamerun, Togo"],
        ["Pazifik", "u. a. Inselgebiete"],
        ["Motive", "Wirtschaft, Prestige, Weltpolitik"],
        ["Herrschaft", "Zwang, Ungleichheit, Gewalt"],
        ["Schwerstes Verbrechen", "Völkermord an Herero und Nama"],
      ],
    },
    {
      type: "p",
      text: "Auf der Berliner Konferenz **1884/85** regelten europäische Mächte Ansprüche in Afrika – im Geist der Aufteilung ohne Zustimmung der betroffenen Gesellschaften.",
    },
    { type: "h2", id: "kolonien", text: "Deutsche Kolonien" },
    {
      type: "p",
      text: "Zu den deutschen Kolonien zählten u. a. **Deutsch-Südwestafrika**, **Deutsch-Ostafrika**, **Kamerun**, **Togo** sowie Gebiete im **Pazifik**.",
    },
    {
      type: "p",
      text: "Die zeitgenössische Sprache sprach von „Schutzgebieten“. Für die kolonisierten Menschen bedeutete das fremde Herrschaft und oft Land- und Rechtsverlust.",
    },
    { type: "h2", id: "herrschaft", text: "Herrschaft und Gewalt" },
    {
      type: "p",
      text: "Kolonialverwaltung und Unternehmen nutzten Zwangsarbeit, Steuern und militärische Gewalt. Widerstand wurde brutal unterdrückt.",
    },
    {
      type: "p",
      text: "In **Deutsch-Südwestafrika** führten deutsche Truppen 1904–1908 den **Völkermord an den Herero und Nama** – das schwerste Verbrechen deutscher Kolonialgeschichte.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Folge 5: **Weg in den Weltkrieg** – Bündnisse und Julikrise 1914.",
    },
  ],
  faq: [
    { q: "Ab wann erwarb Deutschland intensiv Kolonien?", a: "Ab den 1880er Jahren." },
    { q: "Welche afrikanischen Kolonien gab es u. a.?", a: "Deutsch-Südwestafrika, Deutsch-Ostafrika, Kamerun, Togo." },
    { q: "Was war das schwerste koloniale Verbrechen?", a: "Der Völkermord an Herero und Nama 1904–1908." },
    { q: "Wozu dienten Kolonien dem Reich?", a: "Wirtschaft, Prestige und Weltpolitik." },
  ],
  sources: [
    "Zimmerer, J.: Von Windhuk nach Auschwitz?, 2011",
    "Conrad, S.: Deutsche Kolonialgeschichte, 2008",
    "Deutsche Eroberung Lexikon: Saison 07 / Kolonialismus",
  ],
  questions: [
    q("Ab wann erwarb das Reich intensiv Kolonien?", ["1815", "1880er Jahre", "1848", "1990"], 1, "Hochphase europäischer Aufteilung Afrikas."),
    q("Welche Region gehörte u. a. zu den deutschen Kolonien?", ["Nur Kanada", "Deutsch-Südwestafrika", "Nur die Schweiz", "Nur Bayern allein als Kolonie"], 1, "Heutiges Namibia."),
    q("Welche Motive trieben den Kolonialismus?", ["Nur Klosterreform", "Wirtschaft, Prestige und Weltpolitik", "Nur Abschaffung der Industrie", "Nur Rückkehr zum Rheinbund"], 1, "Rohstoffe, Märkte, Macht."),
    q("Wie nannte man deutsche Kolonien zeitgenössisch oft?", ["Nur Freie Reichsstädte", "Schutzgebiete", "Nur Bundesländer", "Nur Hansestädte"], 1, "Offizielle Bezeichnung."),
    q("Was kennzeichnete die Kolonialherrschaft?", ["Nur gleichberechtigte Partnerschaft", "Zwang, Ungleichheit und Gewalt", "Nur freiwillige EU-Beitritte", "Nur reine Demokratie"], 1, "Unterdrückung und Ausbeutung."),
    q("Wann fand die Berliner Konferenz zu Afrika statt?", ["1815", "1884/85", "1918", "1945"], 1, "Aufteilung Afrikas durch europäische Mächte."),
    q("Welches Verbrechen geschah in Deutsch-Südwestafrika?", ["Nur ein Zollstreit", "Völkermord an Herero und Nama", "Nur eine Schulreform", "Nur ein Handelsvertrag ohne Gewalt"], 1, "1904–1908."),
    q("Zu welcher Saison gehört dieses Thema?", ["Saison 00", "Saison 07 Deutsches Kaiserreich", "Nur Antike", "Nur Nachkriegszeit 1990"], 1, "1871–1918."),
  ],
  body: [
    "Ab den 1880er Jahren besaß das Kaiserreich Kolonien in Afrika und im Pazifik.",
    "Kolonialherrschaft war mit Gewalt verbunden; in Südwestafrika geschah der Völkermord an Herero und Nama.",
  ],
};
