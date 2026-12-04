import { q } from "@/data/helpers";

/** SEO long-form article: EU-Erweiterung (Saison 11 / Folge 3 Vertiefung) */
export const ARTICLE_EU_ERWEITERUNG = {
  id: "eu-erweiterung",
  episode: "e11-3",
  parent: "maastricht-euro",
  title: "EU-Erweiterung",
  headline: "Osterweiterung 2004 und weitere Beitritte im Überblick",
  summary:
    "2004 traten zehn Staaten der EU bei – die sogenannte Osterweiterung. 2007 folgten Rumänien und Bulgarien, 2013 Kroatien. Deutschland unterstützte die Erweiterung politisch.",
  seo: {
    title: "EU-Osterweiterung 2004 | Deutsche Eroberung",
    description:
      "EU-Erweiterung 2004 mit zehn Staaten, Beitritte 2007 und 2013 – Kernfakten zur europäischen Erweiterung nach Maastricht.",
    image: "/articles/eu-erweiterung/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was war die EU-Osterweiterung?",
    text:
      "Am 1. Mai 2004 traten zehn Staaten der Europäischen Union bei, darunter Polen, Tschechien, Ungarn und die baltischen Staaten. 2007 folgten Rumänien und Bulgarien, 2013 Kroatien. Die Erweiterung veränderte Binnenmarkt und politische Gewichte der EU.",
  },
  takeaways: [
    "Große Erweiterung: 1. Mai 2004 (zehn Staaten).",
    "Darunter u. a. Polen, Tschechien, Ungarn, Slowakei, Baltikum.",
    "2007: Rumänien und Bulgarien.",
    "2013: Kroatien.",
    "Erweiterung nach Kopenhagener Kriterien (Demokratie, Marktwirtschaft, Acquis).",
  ],
  glossary: [
    { term: "Osterweiterung", text: "Bezeichnung für den EU-Beitritt vieler mittel- und osteuropäischer Staaten 2004 (und Folgebeitritte)." },
    { term: "1. Mai 2004", text: "Beitrittsdatum von zehn Staaten zur EU." },
    { term: "Kopenhagener Kriterien", text: "Beitrittskriterien der EU zu Demokratie, Marktwirtschaft und Rechtsübernahme." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Nach [Maastricht und Euro](/spiel/epoche/epoche-11/artikel/maastricht-euro) wuchs die EU geografisch: die **Erweiterung** der 2000er Jahre.",
    },
    {
      type: "p",
      text: "Vertiefung zu Folge 3 der [Saison Bundesrepublik heute](/spiel/epoche/epoche-11).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: EU-Erweiterung" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["1. Mai 2004", "zehn Beitrittsstaaten"],
        ["Beispiele 2004", "Polen, Tschechien, Ungarn, Baltikum u. a."],
        ["2007", "Rumänien, Bulgarien"],
        ["2013", "Kroatien"],
        ["Kriterien", "Kopenhagener Kriterien"],
        ["Wirkung", "größerer Binnenmarkt; neue politische Gewichte"],
      ],
    },
    {
      type: "p",
      text: "Die Erweiterung folgte dem Ende der Teilung Europas nach 1989/91.",
    },
    { type: "h2", id: "2004", text: "Die Erweiterung 2004" },
    {
      type: "p",
      text: "Am **1. Mai 2004** traten **zehn Staaten** der EU bei – die größte Erweiterungsrunde. Dazu gehörten u. a. **Polen**, **Tschechien**, **Ungarn**, die **Slowakei**, die baltischen Staaten sowie Slowenien, Malta und Zypern.",
    },
    {
      type: "p",
      text: "Voraussetzung waren die **Kopenhagener Kriterien**: stabile Demokratie, funktionsfähige Marktwirtschaft und Übernahme des EU-Rechts (Acquis).",
    },
    { type: "h2", id: "folgen", text: "Weitere Beitritte und Folgen" },
    {
      type: "p",
      text: "**2007** traten **Rumänien** und **Bulgarien** bei, **2013** **Kroatien**. Der Binnenmarkt wuchs; Arbeitnehmerfreizügigkeit und Strukturfonds wurden zu zentralen Themen.",
    },
    {
      type: "p",
      text: "Deutschland lag geografisch und wirtschaftlich nah an den neuen Mitgliedern; Handel und Migration innerhalb der EU nahmen zu.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Folge 4: [Migration und Gesellschaft](/spiel/epoche/epoche-11/artikel/migration-gesellschaft).",
    },
  ],
  faq: [
    { q: "Wann war die große EU-Erweiterung?", a: "Am 1. Mai 2004 traten zehn Staaten bei." },
    { q: "Welche Staaten traten 2007 bei?", a: "Rumänien und Bulgarien." },
    { q: "Wann trat Kroatien der EU bei?", a: "2013." },
    { q: "Was sind die Kopenhagener Kriterien?", a: "Beitrittskriterien zu Demokratie, Marktwirtschaft und Rechtsübernahme." },
  ],
  sources: [
    "Europäische Union: Erweiterungsgeschichte",
    "Bundeszentrale für politische Bildung: EU-Osterweiterung",
    "Deutsche Eroberung Lexikon: Saison 11 / EU-Erweiterung",
  ],
  questions: [
    q("Wann traten zehn Staaten der EU bei?", ["1992", "1. Mai 2004", "3. Oktober 1990", "1. Januar 1999"], 1, "Osterweiterung."),
    q("Welches Land gehörte zur Erweiterungsrunde 2004?", ["Nur die Schweiz", "Polen", "Nur die USA", "Nur Russland"], 1, "Mittelosteuropa."),
    q("Welche Staaten traten 2007 bei?", ["Nur Island und Norwegen", "Rumänien und Bulgarien", "Nur Türkei und Ukraine", "Nur DDR und BRD"], 1, "Südosterweiterung."),
    q("Wann trat Kroatien der EU bei?", ["2004", "2013", "1993", "1989"], 1, "Bisher letzter Beitritt in dieser Reihe."),
    q("Was prüfen die Kopenhagener Kriterien u. a.?", ["Nur die Flottengröße 1898", "Demokratie, Marktwirtschaft, Rechtsübernahme", "Nur den Mauerbau", "Nur den Goldstandard"], 1, "Beitrittsvoraussetzungen."),
    q("Was vergrößerte die Erweiterung besonders?", ["Nur das Kaiserreich", "Den EU-Binnenmarkt", "Nur die Hanse", "Nur den Limes"], 1, "Wirtschaftsraum."),
    q("Zu welchem Parent-Thema gehört die Erweiterung?", ["Nur Energiewende", "Maastricht und Euro", "Nur Novemberrevolution", "Nur Bandkeramik"], 1, "Vertiefung Folge 3."),
    q("Wie viele Staaten traten am 1. Mai 2004 bei?", ["Zwei", "Zehn", "Fünfzig", "Genau einer"], 1, "Größte Erweiterungsrunde."),
  ],
  body: [
    "Am 1. Mai 2004 traten zehn Staaten der EU bei – die sogenannte Osterweiterung.",
    "2007 folgten Rumänien und Bulgarien, 2013 Kroatien.",
  ],
};
