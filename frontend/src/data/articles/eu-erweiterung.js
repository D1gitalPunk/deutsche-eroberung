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
    image: "/articles/eu-erweiterung/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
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
      type: "figure",
      src: "/articles/eu-erweiterung/hero.jpg",
      alt: "EU-Erweiterung: Osterweiterung und weitere Beitritte",
      width: 1200,
      height: 675,
      caption: "2004 – die größte Erweiterungsrunde.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach [Maastricht und Euro](/spiel/epoche/epoche-11/artikel/maastricht-euro) wuchs die EU geografisch: die **Erweiterung** der 2000er Jahre.",
    },
    {
      type: "p",
      text: "Vertiefung zu Folge 3 der [Saison Bundesrepublik heute](/spiel/epoche/epoche-11).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **EU: Erweiterungsgeschichte** und **bpb: EU-Osterweiterung**.",
    },
    {
      type: "p",
      text: "Merkspruch: **1.5.2004 zehn Staaten** – **Kopenhagen-Kriterien** – **2007 RO/BG** – **2013 HR**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **2004** ≠ **1992 Maastricht**. **Zehn Staaten** ≠ zwei. **Kroatien 2013** ≠ 2004.",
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
      type: "figure",
      src: "/articles/eu-erweiterung/steckbrief.jpg",
      alt: "Steckbrief EU-Erweiterung: 2004, 2007, 2013",
      width: 1200,
      height: 675,
      caption: "Erweiterungsdaten fürs Quiz.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die Erweiterung folgte dem Ende der Teilung Europas nach 1989/91.",
    },
    {
      type: "p",
      text: "Quiz: Wann zehn Staaten? → **1. Mai 2004**. Quiz: Wie viele? → **Zehn**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **1.5.2004** · **zehn** · **2007 RO/BG** · **2013 HR**.",
    },
    {
      type: "p",
      text: "Parent: [Maastricht und Euro](/spiel/epoche/epoche-11/artikel/maastricht-euro).",
    },
    { type: "h2", id: "2004", text: "Die Erweiterung 2004" },
    {
      type: "figure",
      src: "/articles/eu-erweiterung/2004.jpg",
      alt: "EU-Erweiterung am 1. Mai 2004 mit zehn Staaten",
      width: 1200,
      height: 675,
      caption: "Zehn neue Mitglieder – eine Runde.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Am **1. Mai 2004** traten **zehn Staaten** der EU bei – die größte Erweiterungsrunde. Dazu gehörten u. a. **Polen**, **Tschechien**, **Ungarn**, die **Slowakei**, die baltischen Staaten sowie Slowenien, Malta und Zypern.",
    },
    {
      type: "p",
      text: "Voraussetzung waren die **Kopenhagener Kriterien**: stabile Demokratie, funktionsfähige Marktwirtschaft und Übernahme des EU-Rechts (Acquis).",
    },
    {
      type: "p",
      text: "Quiz: Welches Land 2004 u. a.? → **Polen**. Quiz: Kopenhagener Kriterien? → **Demokratie, Marktwirtschaft, Rechtsübernahme**.",
    },
    {
      type: "callout",
      title: "Kriterien",
      text: "Beitritt war an Bedingungen gebunden – nicht automatisch.",
    },
    {
      type: "p",
      text: "Für Deutschland lag die Erweiterung geografisch und wirtschaftlich nah – Handel und Mobilität wuchsen.",
    },
    { type: "h2", id: "folgen", text: "Weitere Beitritte und Folgen" },
    {
      type: "figure",
      src: "/articles/eu-erweiterung/folgen.jpg",
      alt: "Folgen der EU-Erweiterung: Binnenmarkt und weitere Beitritte",
      width: 1200,
      height: 675,
      caption: "Binnenmarkt wächst – 2007 und 2013 folgen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**2007** traten **Rumänien** und **Bulgarien** bei, **2013** **Kroatien**. Der Binnenmarkt wuchs; Arbeitnehmerfreizügigkeit und Strukturfonds wurden zu zentralen Themen.",
    },
    {
      type: "p",
      text: "Deutschland lag geografisch und wirtschaftlich nah an den neuen Mitgliedern; Handel und Migration innerhalb der EU nahmen zu.",
    },
    {
      type: "p",
      text: "Quiz: 2007? → **Rumänien und Bulgarien**. Quiz: Kroatien? → **2013**.",
    },
    {
      type: "p",
      text: "Quiz: Was vergrößerte die Erweiterung besonders? → **Den EU-Binnenmarkt**.",
    },
    {
      type: "callout",
      title: "Wirkung",
      text: "Mehr Mitglieder = größerer Markt und neue politische Gewichte.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Folge 4: [Migration und Gesellschaft](/spiel/epoche/epoche-11/artikel/migration-gesellschaft).",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **1.5.2004** – **zehn** – **Kopenhagener Kriterien**. Dann: Wissen beweisen.",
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
