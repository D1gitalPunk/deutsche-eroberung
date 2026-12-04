import { q } from "@/data/helpers";

/** SEO long-form article: Hauptstadtbeschluss (Saison 11 / Folge 1 Vertiefung) */
export const ARTICLE_HAUPTSTADTBESCHLUSS = {
  id: "hauptstadtbeschluss",
  episode: "e11-1",
  parent: "einigungsvertrag",
  title: "Hauptstadtbeschluss",
  headline: "20. Juni 1991: Berlin als Sitz von Parlament und Regierung",
  summary:
    "Am 20. Juni 1991 beschloss der Bundestag, Berlin zum Sitz von Parlament und Regierung zu machen. Bonn blieb Bundesstadt mit bedeutenden Einrichtungen.",
  seo: {
    title: "Hauptstadtbeschluss Berlin 1991 | Deutsche Eroberung",
    description:
      "Bundestagsbeschluss vom 20. Juni 1991: Berlin als Sitz von Parlament und Regierung; Bonn als Bundesstadt – Kernfakten.",
    image: "/articles/hauptstadtbeschluss/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wann wurde Berlin Sitz von Parlament und Regierung?",
    text:
      "Am 20. Juni 1991 beschloss der Deutsche Bundestag mit knapper Mehrheit, Berlin zum Sitz von Parlament und Regierung zu machen. Bonn behielt als Bundesstadt wichtige Einrichtungen; der Umzug folgte schrittweise in den 1990er Jahren.",
  },
  takeaways: [
    "Hauptstadtbeschluss: 20. Juni 1991.",
    "Berlin wurde Sitz von Parlament und Regierung.",
    "Die Abstimmung im Bundestag war knapp.",
    "Bonn blieb Bundesstadt mit bedeutenden Behörden.",
    "Der physische Umzug erfolgte schrittweise (u. a. Bundestag 1999).",
  ],
  glossary: [
    { term: "Hauptstadtbeschluss", text: "Bundestagsbeschluss vom 20. Juni 1991 zu Berlin als Sitz von Parlament und Regierung." },
    { term: "Bundesstadt Bonn", text: "Status Bonns nach dem Beschluss; weiterhin wichtige Einrichtungen des Bundes." },
    { term: "Berlin/Bonn-Gesetz", text: "Gesetz von 1994 zur Umsetzung der Aufgabenverteilung zwischen Berlin und Bonn." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Nach der [Einheit](/spiel/epoche/epoche-11/artikel/einigungsvertrag) blieb strittig, wo Parlament und Regierung tagen sollten: **Bonn** oder **Berlin**.",
    },
    {
      type: "p",
      text: "Vertiefung zu Folge 1 der [Saison Bundesrepublik heute](/spiel/epoche/epoche-11).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Hauptstadtbeschluss" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Datum", "20. Juni 1991"],
        ["Organ", "Deutscher Bundestag"],
        ["Entscheidung", "Berlin als Sitz von Parlament und Regierung"],
        ["Mehrheit", "knapp"],
        ["Bonn", "Bundesstadt mit bedeutenden Einrichtungen"],
        ["Umsetzung", "u. a. Berlin/Bonn-Gesetz 1994; Umzug schrittweise"],
      ],
    },
    {
      type: "p",
      text: "Der Beschluss war ein zentrales Symbol der „Berliner Republik“ – noch bevor der Umzug abgeschlossen war.",
    },
    { type: "h2", id: "abstimmung", text: "Die Abstimmung 1991" },
    {
      type: "p",
      text: "Am **20. Juni 1991** entschied der **Bundestag** nach langer Debatte: **Berlin** wird Sitz von Parlament und Regierung. Die Mehrheit war **knapp**.",
    },
    {
      type: "p",
      text: "Argumente für Bonn betonten Kontinuität der Bonner Demokratie und Kosten; Argumente für Berlin betonten historische Hauptstadtrolle und Signal der Einheit.",
    },
    { type: "h2", id: "bonn", text: "Bonn als Bundesstadt" },
    {
      type: "p",
      text: "**Bonn** blieb **Bundesstadt**. Viele Einrichtungen des Bundes blieben oder wurden dort gebündelt; die Aufgabenverteilung wurde später gesetzlich festgeschrieben (u. a. **Berlin/Bonn-Gesetz 1994**).",
    },
    {
      type: "p",
      text: "Der physische Umzug von Bundestag und Teilen der Regierung zog sich über die 1990er Jahre; der Bundestag tagte ab **1999** im Reichstagsgebäude in Berlin.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Folge 2: [Berliner Republik](/spiel/epoche/epoche-11/artikel/berliner-republik) – Umzug, Reformen und Wandel der 1990er/2000er Jahre.",
    },
  ],
  faq: [
    { q: "Wann beschloss der Bundestag Berlin als Regierungssitz?", a: "Am 20. Juni 1991." },
    { q: "Wie knapp war die Entscheidung?", a: "Die Mehrheit war knapp." },
    { q: "Was wurde aus Bonn?", a: "Bonn blieb Bundesstadt mit wichtigen Bundeseinrichtungen." },
    { q: "Wann zog der Bundestag nach Berlin um?", a: "Ab 1999 tagte er im Reichstagsgebäude in Berlin." },
  ],
  sources: [
    "Deutscher Bundestag: Stenografischer Bericht, 20. Juni 1991",
    "Berlin/Bonn-Gesetz, 1994",
    "Deutsche Eroberung Lexikon: Saison 11 / Hauptstadtbeschluss",
  ],
  questions: [
    q("Wann fiel der Hauptstadtbeschluss?", ["3. Oktober 1990", "20. Juni 1991", "1. Januar 1999", "9. November 1989"], 1, "Bundestagsbeschluss."),
    q("Was beschloss der Bundestag 1991?", ["Nur Bonn als alleinige Hauptstadt ohne Berlin", "Berlin als Sitz von Parlament und Regierung", "Nur den Euro sofort", "Nur den NATO-Austritt"], 1, "Hauptstadtfrage."),
    q("Wie war die Mehrheit bei der Abstimmung?", ["Einstimmig ohne Debatte", "Knapp", "Nur durch Volksentscheid", "Nur durch Bundesrat allein"], 1, "Lange Debatte, knappe Mehrheit."),
    q("Welchen Status behielt Bonn?", ["Nur Dorf ohne Bund", "Bundesstadt mit bedeutenden Einrichtungen", "Nur DDR-Hauptstadt", "Nur EU-Hauptstadt"], 1, "Aufgaben bleiben in Bonn."),
    q("Welches Gesetz regelte 1994 die Verteilung mit?", ["Nur Versailler Vertrag", "Berlin/Bonn-Gesetz", "Nur Maastricht allein", "Nur Einigungsvertrag ohne Bonn"], 1, "Umsetzung des Beschlusses."),
    q("Ab wann tagte der Bundestag im Reichstagsgebäude in Berlin?", ["1991 sofort am Beschlussabend", "1999", "1949", "1989"], 1, "Umzug Ende der 1990er."),
    q("Zu welchem Parent-Thema gehört der Hauptstadtbeschluss?", ["Nur Euro-Einführung", "Einigungsvertrag / Wiedervereinigung vollendet", "Nur Energiewende", "Nur Weimar"], 1, "Vertiefung Folge 1."),
    q("Was symbolisierte der Beschluss politisch?", ["Nur Rückkehr zum Kaiserreich", "Den Schritt zur Berliner Republik", "Nur den Mauerbau", "Nur den Anwerbestopp"], 1, "Nach der Einheit."),
  ],
  body: [
    "Am 20. Juni 1991 beschloss der Bundestag knapp, Berlin zum Sitz von Parlament und Regierung zu machen.",
    "Bonn blieb Bundesstadt; der Umzug erfolgte schrittweise.",
  ],
};
