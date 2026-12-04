import { q } from "@/data/helpers";

/** SEO long-form article: Kulturkampf & Sozialistengesetz (Saison 07 / Folge 2) */
export const ARTICLE_KULTURKAMPF_SOZIALISTENGESETZ = {
  id: "kulturkampf-sozialistengesetz",
  episode: "e07-2",
  parent: null,
  title: "Kulturkampf & Sozialistengesetz",
  headline: "Bismarcks Innenpolitik gegen Kirche und Sozialdemokratie",
  summary:
    "In den 1870er Jahren führte Bismarck den Kulturkampf gegen den politischen Katholizismus. 1878–1890 beschränkte das Sozialistengesetz die Sozialdemokratie, ohne sie zu zerstören.",
  seo: {
    title: "Kulturkampf & Sozialistengesetz | Deutsche Eroberung",
    description:
      "Kulturkampf der 1870er Jahre und Sozialistengesetz 1878–1890 – Kernfakten zu Bismarcks Innenpolitik.",
    image: "/articles/kulturkampf-sozialistengesetz/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was waren Kulturkampf und Sozialistengesetz?",
    text:
      "Der Kulturkampf richtete sich in den 1870er Jahren gegen den Einfluss der katholischen Kirche und das Zentrum. Das Sozialistengesetz (1878–1890) verbot sozialdemokratische Vereine, Versammlungen und Presse – die SPD blieb dennoch politisch präsent.",
  },
  takeaways: [
    "Kulturkampf: Konflikt Staat vs. katholische Kirche in den 1870er Jahren.",
    "Gegner politisch: u. a. Zentrumspartei.",
    "Sozialistengesetz: 1878 bis 1890.",
    "Verbote von Vereinen, Versammlungen und Presse der Sozialdemokratie.",
    "Die SPD wurde nicht zerstört; nach 1890 wuchs sie weiter.",
  ],
  glossary: [
    { term: "Kulturkampf", text: "Staatlicher Konflikt mit der katholischen Kirche im Kaiserreich der 1870er Jahre." },
    { term: "Zentrum", text: "Katholische Partei; Gegnerin im Kulturkampf." },
    { term: "Sozialistengesetz", text: "Gesetz 1878–1890 gegen die Sozialdemokratie." },
    { term: "Sozialdemokratie", text: "Politische Bewegung der Arbeiter; im Reich als SPD organisiert." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Bismarcks Innenpolitik kannte nicht nur Sozialversicherungen – sondern auch **Repression**: gegen die katholische Kirche und gegen die **Sozialdemokratie**.",
    },
    {
      type: "p",
      text: "Folge 2 der [Saison Deutsches Kaiserreich](/spiel/epoche/epoche-07).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Innenpolitik Bismarcks" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Kulturkampf", "vor allem 1870er Jahre"],
        ["Gegner Kirche/Politik", "katholische Kirche, Zentrum"],
        ["Sozialistengesetz", "1878–1890"],
        ["Ziel Sozialistengesetz", "Schwächung der Sozialdemokratie"],
        ["Mittel", "Vereins-, Versammlungs- und Presseverbote"],
        ["Ergebnis", "SPD nicht zerstört"],
      ],
    },
    {
      type: "p",
      text: "Beide Konflikte zeigen: Das Kaiserreich war ein Obrigkeitsstaat mit Parteienkonkurrenz – aber ohne volle demokratische Gleichberechtigung aller Kräfte.",
    },
    { type: "h2", id: "kulturkampf", text: "Kulturkampf" },
    {
      type: "p",
      text: "Im **Kulturkampf** der **1870er Jahre** verschärfte der Staat die Kontrolle über Schule, Ehe und Kirche. Katholische Geistliche und die **Zentrumspartei** gerieten unter Druck.",
    },
    {
      type: "p",
      text: "Hintergrund war auch der Gegensatz zwischen dem protestantisch geprägten Preußen und dem katholischen Bevölkerungsanteil, verstärkt durch den Unfehlbarkeitsanspruch des Papstes (I. Vatikanum 1870).",
    },
    { type: "h2", id: "sozialistengesetz", text: "Sozialistengesetz 1878–1890" },
    {
      type: "p",
      text: "Nach Attentaten auf Kaiser Wilhelm I. (**1878**) setzte Bismarck das **Sozialistengesetz** durch. Es verbot sozialdemokratische Organisationen, Versammlungen und Presse.",
    },
    {
      type: "p",
      text: "Die Abgeordnetenmandate blieben formal möglich; die Bewegung arbeitete unter Repression weiter. **1890** – nach Bismarcks Entlassung – wurde das Gesetz nicht verlängert.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Folge 3: **Wilhelminisches Zeitalter** – Wilhelm II., Flottenpolitik und Weltpolitik.",
    },
  ],
  faq: [
    { q: "Wann fand der Kulturkampf statt?", a: "Vor allem in den 1870er Jahren." },
    { q: "Wann galt das Sozialistengesetz?", a: "1878–1890." },
    { q: "Gegen wen richtete sich das Sozialistengesetz?", a: "Gegen die Sozialdemokratie." },
    { q: "Wurde die SPD zerstört?", a: "Nein; nach 1890 wuchs sie weiter." },
  ],
  sources: [
    "Wehler, H.-U.: Deutsche Gesellschaftsgeschichte, Bd. 3, 1995",
    "Nipperdey, T.: Deutsche Geschichte 1866–1918, Bd. 2, 1992",
    "Deutsche Eroberung Lexikon: Saison 07 / Kulturkampf & Sozialistengesetz",
  ],
  questions: [
    q("In welchen Jahren lag der Kulturkampf vor allem?", ["1848/49", "1870er Jahre", "1914–1918", "1933–1945"], 1, "Konflikt mit der katholischen Kirche."),
    q("Gegen wen richtete sich der Kulturkampf politisch auch?", ["Nur gegen die Hanse", "Gegen den politischen Katholizismus / das Zentrum", "Nur gegen Frankreichs Bauern", "Nur gegen die SPD allein"], 1, "Zentrumspartei."),
    q("Wann wurde das Sozialistengesetz erlassen?", ["1871", "1878", "1890", "1914"], 1, "Nach Attentaten auf Wilhelm I."),
    q("Bis wann galt das Sozialistengesetz?", ["1878", "1883", "1890", "1918"], 2, "Danach nicht verlängert."),
    q("Was verbot das Sozialistengesetz u. a.?", ["Nur den Reichstag", "Sozialdemokratische Vereine, Versammlungen und Presse", "Nur die Eisenbahn", "Nur alle Kirchen"], 1, "Repression gegen die Arbeiterbewegung."),
    q("Was blieb trotz Verbote formal möglich?", ["Nur Königswahl", "Reichstagsmandate der Sozialdemokratie", "Nur Kolonialämter", "Nur Papstwahl in Berlin"], 1, "Partei unter Druck, aber nicht ausgelöscht."),
    q("Wer war treibende Kraft hinter beiden Konflikten?", ["Nur Marx allein", "Otto von Bismarck", "Nur Wilson", "Nur Clemenceau"], 1, "Reichskanzler bis 1890."),
    q("Was geschah mit der SPD nach 1890?", ["Sie verschwand für immer", "Sie wuchs weiter", "Sie gründete nur den Rheinbund", "Sie wurde zur Zentrumspartei"], 1, "Gesetz endete; Bewegung erstarkte."),
  ],
  body: [
    "Der Kulturkampf der 1870er Jahre richtete sich gegen den politischen Katholizismus.",
    "Das Sozialistengesetz 1878–1890 unterdrückte die Sozialdemokratie, zerstörte sie aber nicht.",
  ],
};
