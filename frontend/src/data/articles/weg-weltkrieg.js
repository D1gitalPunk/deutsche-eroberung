import { q } from "@/data/helpers";

/** SEO long-form article: Weg in den Weltkrieg (Saison 07 / Folge 5) */
export const ARTICLE_WEG_WELTKRIEG = {
  id: "weg-weltkrieg",
  episode: "e07-5",
  parent: null,
  title: "Weg in den Weltkrieg",
  headline: "Bündnisse und Julikrise 1914",
  summary:
    "Vor 1914 standen sich in Europa Bündnisblöcke gegenüber. Nach dem Attentat von Sarajevo löste die Julikrise eine Kettenreaktion aus, die in den Ersten Weltkrieg mündete.",
  seo: {
    title: "Weg in den Ersten Weltkrieg 1914 | Deutsche Eroberung",
    description:
      "Bündnisse vor 1914, Attentat von Sarajevo und Julikrise – Kernfakten zum Weg in den Ersten Weltkrieg.",
    image: "/articles/weg-weltkrieg/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wie kam es zum Ersten Weltkrieg?",
    text:
      "Spannungen, Wettrüsten und Bündnisse (u. a. Dreibund vs. Triple Entente) schufen ein explosibles System. Nach dem Attentat auf Franz Ferdinand in Sarajevo (28. Juni 1914) eskalierte die Julikrise binnen Wochen zum europäischen Krieg.",
  },
  takeaways: [
    "Bündnisblöcke: Mittelmächte vs. Entente.",
    "Attentat von Sarajevo: 28. Juni 1914.",
    "Julikrise: Eskalation Juli/August 1914.",
    "Deutschland erklärte u. a. Russland und Frankreich den Krieg.",
    "Kriegsbeginn in Europa: August 1914.",
  ],
  glossary: [
    { term: "Julikrise", text: "Diplomatische Eskalation nach Sarajevo bis zum Kriegsausbruch 1914." },
    { term: "Sarajevo", text: "Ort des Attentats auf Franz Ferdinand am 28. Juni 1914." },
    { term: "Dreibund", text: "Bündnis u. a. von Deutschland, Österreich-Ungarn und Italien (Italien später wechselnd)." },
    { term: "Triple Entente", text: "Zusammenwirken von Frankreich, Russland und Großbritannien." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "**1914** stürzt Europa in den Krieg. Der Weg dorthin führt über **Bündnisse**, Krisen – und die **Julikrise** nach Sarajevo.",
    },
    {
      type: "p",
      text: "Folge 5 der [Saison Deutsches Kaiserreich](/spiel/epoche/epoche-07).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Weg in den Weltkrieg" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Sarajevo", "28. Juni 1914"],
        ["Opfer", "Thronfolger Franz Ferdinand"],
        ["Krise", "Julikrise 1914"],
        ["Blöcke", "Mittelmächte vs. Entente"],
        ["Kriegsbeginn Europa", "August 1914"],
        ["Deutsches Reich", "Kriegserklärungen u. a. an Russland und Frankreich"],
      ],
    },
    {
      type: "p",
      text: "Nationalismus, Wettrüsten und die Flottenrivalität hatten das Klima vergiftet. Die Bündnisse verwandelten einen regionalen Konflikt in einen Flächenbrand.",
    },
    { type: "h2", id: "buendnisse", text: "Bündnisse vor 1914" },
    {
      type: "p",
      text: "Deutschland und **Österreich-Ungarn** standen eng zusammen; Italien war zeitweise im **Dreibund**. Gegenüber standen **Frankreich**, **Russland** und zunehmend **Großbritannien** (**Triple Entente**).",
    },
    {
      type: "p",
      text: "Mobilmachungspläne und Zeitdruck erhöhten das Risiko: Wer zuerst mobilisierte, schien Vorteile zu haben – das beschleunigte die Eskalation.",
    },
    { type: "h2", id: "julikrise", text: "Julikrise 1914" },
    {
      type: "p",
      text: "Am **28. Juni 1914** wurde in **Sarajevo** der österreichisch-ungarische Thronfolger **Franz Ferdinand** ermordet. Österreich-Ungarn stellte Serbien ein Ultimatum.",
    },
    {
      type: "p",
      text: "Deutschland gab Österreich-Ungarn Rückhalt („Blankoscheck“). Binnen Wochen folgten Kriegserklärungen; Anfang **August 1914** war aus der Krise ein europäischer Krieg geworden.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Folge 6: **Erster Weltkrieg** – Fronten, Niederlage 1918 und Auftakt der Novemberrevolution.",
    },
  ],
  faq: [
    { q: "Wann war das Attentat von Sarajevo?", a: "28. Juni 1914." },
    { q: "Was war die Julikrise?", a: "Die Eskalation nach Sarajevo bis zum Kriegsausbruch." },
    { q: "Welche Blöcke standen sich gegenüber?", a: "Mittelmächte und Entente." },
    { q: "Wann begann der Krieg in Europa?", a: "Im August 1914." },
  ],
  sources: [
    "Clark, C.: Die Schlafwandler, 2013",
    "Mommsen, W. J.: Die Urkatastrophe des 20. Jahrhunderts, 2002",
    "Deutsche Eroberung Lexikon: Saison 07 / Weg in den Weltkrieg",
  ],
  questions: [
    q("Wann wurde Franz Ferdinand in Sarajevo ermordet?", ["1871", "28. Juni 1914", "9. November 1918", "1888"], 1, "Auslöser der Julikrise."),
    q("Was war die Julikrise?", ["Nur eine Handelsmesse", "Diplomatische Eskalation zum Kriegsausbruch 1914", "Nur die Reichsgründung", "Nur der Kulturkampf"], 1, "Juli/August 1914."),
    q("Welche Mächte zählten zur Triple Entente?", ["Nur Deutschland und Österreich", "Frankreich, Russland und Großbritannien", "Nur Italien und die Schweiz", "Nur das Osmanische Reich allein"], 1, "Gegenblock zu den Mittelmächten."),
    q("Mit wem war Deutschland besonders eng verbündet?", ["Nur mit Serbien", "Mit Österreich-Ungarn", "Nur mit Japan 1914 sofort", "Nur mit den USA 1914"], 1, "Doppelbündnis / Mittelmächte."),
    q("Wann begann der europäische Krieg weitgehend?", ["März 1848", "August 1914", "Januar 1871", "Juni 1888"], 1, "Nach der Julikrise."),
    q("Was bezeichnet man als „Blankoscheck“?", ["Nur einen Bahnfahrschein", "Deutsche Rückendeckung für Österreich-Ungarn", "Nur ein Schulgesetz", "Nur die Goldene Bulle"], 1, "Juli 1914."),
    q("Welches Attentatsopfer war Franz Ferdinand?", ["Deutscher Kaiser", "Österreichisch-ungarischer Thronfolger", "Nur französischer Premier", "Nur britischer König"], 1, "In Sarajevo."),
    q("Was erhöhte das Eskalationsrisiko vor 1914?", ["Nur Agrarromantik", "Bündnisse, Wettrüsten und Mobilmachungspläne", "Nur Klosterbau", "Nur die Hanse"], 1, "Explosive Staatenordnung."),
  ],
  body: [
    "Bündnisse und Spannungen schufen vor 1914 ein explosives System.",
    "Nach Sarajevo eskalierte die Julikrise binnen Wochen zum Weltkrieg.",
  ],
};
