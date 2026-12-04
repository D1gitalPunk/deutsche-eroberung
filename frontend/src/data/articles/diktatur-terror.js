import { q } from "@/data/helpers";

/** SEO long-form article: Diktatur & Terror (Saison 09 / Folge 2) */
export const ARTICLE_DIKTATUR_TERROR = {
  id: "diktatur-terror",
  episode: "e09-2",
  parent: null,
  title: "Diktatur & Terror",
  headline: "Frühe Konzentrationslager, Gestapo und Ausschaltung der Opposition",
  summary:
    "Ab 1933 errichtete das NS-Regime ein System von Terror und Kontrolle: politische Gegner wurden inhaftiert, die Gestapo ausgebaut, Opposition und Öffentlichkeit mundtot gemacht.",
  seo: {
    title: "NS-Diktatur und Terror ab 1933 | Deutsche Eroberung",
    description:
      "Frühe Konzentrationslager, Gestapo und Ausschaltung der Opposition – faktische, kritische Kernfakten ohne Gewaltbilder.",
    image: "/articles/diktatur-terror/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wie sicherte das NS-Regime seine Herrschaft ab 1933?",
    text:
      "Ab 1933 schaltete das Regime politische Gegner aus: Frühe Konzentrationslager inhaftierten vor allem Kommunisten, Sozialdemokraten und andere Oppositionelle. Die Gestapo wurde zur politischen Geheimpolizei ausgebaut. Parteien, Gewerkschaften und kritische Öffentlichkeit wurden zerschlagen.",
  },
  takeaways: [
    "Ab 1933: frühe Konzentrationslager als Herrschaftsinstrument.",
    "Opfer zunächst vor allem politische Gegner.",
    "Gestapo: politische Geheimpolizei.",
    "Ausschaltung von Parteien, Gewerkschaften und Opposition.",
    "Terror und Angst sicherten die Diktatur ab.",
  ],
  glossary: [
    { term: "Konzentrationslager (früh)", text: "Haftlager ab 1933 zur Internierung politischer Gegner; später ausgeweitet und verändert." },
    { term: "Gestapo", text: "Geheime Staatspolizei; Instrument politischer Verfolgung." },
    { term: "Opposition", text: "Politische Gegner der NSDAP – Parteien, Gewerkschaften, Einzelpersonen." },
    { term: "Diktatur", text: "Herrschaft ohne freie Parteien, ohne Gewaltenteilung und ohne Grundrechte." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Die NS-Herrschaft stützte sich nicht nur auf Gesetze, sondern auf **Terror, Polizei und Einschüchterung**. Diese Folge bleibt **sachlich und kritisch** – ohne grafische Gewaltdarstellung.",
    },
    {
      type: "p",
      text: "Folge 2 der [Saison NS-Zeit & Zweiter Weltkrieg](/spiel/epoche/epoche-09).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Diktatur & Terror" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Ab 1933", "Frühe Konzentrationslager"],
        ["Erste Opfer", "Politische Gegner"],
        ["Geheimpolizei", "Gestapo"],
        ["Ziel", "Ausschaltung der Opposition"],
        ["Gewerkschaften", "zerschlagen (Mai 1933)"],
        ["Parteien", "verboten / aufgelöst"],
      ],
    },
    {
      type: "p",
      text: "Erinnerung und Verantwortung verlangen klare Begriffe: Es ging um **systematische Unterdrückung**, nicht um „Ordnungspolitik“.",
    },
    { type: "h2", id: "lager-gestapo", text: "Frühe Lager und Gestapo" },
    {
      type: "p",
      text: "Bereits **1933** entstanden **frühe Konzentrationslager** (u. a. Dachau). Zunächst wurden vor allem **politische Gegner** inhaftiert – Kommunisten, Sozialdemokraten, Gewerkschafter und andere Oppositionelle.",
    },
    {
      type: "p",
      text: "Die **Gestapo** (Geheime Staatspolizei) wurde zum zentralen Instrument der **politischen Verfolgung**. Denunziation, Überwachung und willkürliche Haft erzeugten ein Klima der Angst.",
    },
    { type: "h2", id: "opposition", text: "Ausschaltung der Opposition" },
    {
      type: "p",
      text: "Gewerkschaften wurden im **Mai 1933** zerschlagen; Parteien verboten oder zur Selbstauflösung gezwungen. Die **NSDAP** blieb als Einheitspartei übrig.",
    },
    {
      type: "p",
      text: "Widerstand gab es – von Einzelnen und Gruppen –, aber unter den Bedingungen von Terror und Überwachung war er lebensgefährlich. Die Diktatur duldete keine demokratische Opposition.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Die nächste Folge behandelt die **Judenverfolgung bis 1939**: Nürnberger Gesetze und Novemberpogrom 1938 – faktisch und kritisch.",
    },
  ],
  faq: [
    { q: "Wann entstanden frühe Konzentrationslager?", a: "Bereits ab 1933." },
    { q: "Wen inhaftierte das Regime zuerst vor allem?", a: "Politische Gegner wie Kommunisten, Sozialdemokraten und Gewerkschafter." },
    { q: "Was war die Gestapo?", a: "Die Geheime Staatspolizei – Instrument politischer Verfolgung." },
    { q: "Was geschah mit den Parteien?", a: "Sie wurden verboten oder zur Auflösung gezwungen; die NSDAP blieb Einheitspartei." },
  ],
  sources: [
    "Benz, W.: Geschichte des Dritten Reiches, 2000",
    "Evans, R. J.: Das Dritte Reich, Bd. 1–2, 2004–2005",
    "Deutsche Eroberung Lexikon: Saison 09 / Diktatur & Terror",
  ],
  questions: [
    q("Ab wann gab es frühe Konzentrationslager?", ["1945", "Ab 1933", "1871", "1918"], 1, "Herrschaftsinstrument der Diktatur."),
    q("Wen inhaftierte das Regime 1933 zuerst vor allem?", ["Nur Touristen", "Politische Gegner", "Nur Hansekaufleute", "Nur Schulkinder"], 1, "Opposition und Linke."),
    q("Was war die Gestapo?", ["Nur ein Sportverein", "Die Geheime Staatspolizei", "Nur der Reichstag 1848", "Nur die Hanse"], 1, "Politische Verfolgung."),
    q("Was geschah mit den Gewerkschaften 1933?", ["Sie wurden gestärkt", "Sie wurden zerschlagen", "Sie gründeten die EU", "Sie führten den Euro ein"], 1, "Mai 1933."),
    q("Was blieb als Einheitspartei übrig?", ["Nur die SPD allein", "Die NSDAP", "Nur die KPD allein", "Nur der Adel"], 1, "Einparteienstaat."),
    q("Wozu dienten frühe Lager vor allem?", ["Nur Tourismus", "Zur Internierung und Einschüchterung von Gegnern", "Nur zum Kirchenbau", "Nur zur Flottenparade"], 1, "Terror als Herrschaftsmittel."),
    q("Was erzeugte Gestapo und Denunziation?", ["Nur Schulferien", "Ein Klima der Angst", "Nur die Goldene Bulle", "Nur den Wiener Kongress"], 1, "Kontrolle der Gesellschaft."),
    q("Was folgte thematisch als nächste Stufe der Verfolgung?", ["Nur Agrarreform", "Judenverfolgung bis 1939", "Nur die Hanse", "Nur 1848"], 1, "Nächste Folge."),
  ],
  body: [
    "Ab 1933 sicherte das NS-Regime die Herrschaft durch Terror, frühe Konzentrationslager und Gestapo.",
    "Opposition, Parteien und Gewerkschaften wurden ausgeschaltet.",
  ],
};
