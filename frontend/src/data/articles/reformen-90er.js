import { q } from "@/data/helpers";

/** SEO long-form article: Reformen der 90er/2000er (Saison 11 / Folge 2 Vertiefung) */
export const ARTICLE_REFORMEN_90ER = {
  id: "reformen-90er",
  episode: "e11-2",
  parent: "berliner-republik",
  title: "Reformen der 90er und 2000er",
  headline: "Aufbau Ost, Treuhand und Agenda 2010 im Überblick",
  summary:
    "Nach 1990 prägten Aufbau Ost und Treuhandanstalt den Umbau der ostdeutschen Wirtschaft. In den 2000er Jahren folgten Arbeitsmarkt- und Sozialreformen unter dem Stichwort Agenda 2010.",
  seo: {
    title: "Reformen 1990er 2000er Agenda 2010 | Deutsche Eroberung",
    description:
      "Treuhand, Aufbau Ost und Agenda 2010 / Hartz-Reformen – faktischer Überblick zu Reformen der 1990er und 2000er Jahre.",
    image: "/articles/reformen-90er/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Welche Reformen prägten die 1990er und 2000er?",
    text:
      "In den 1990ern standen Aufbau Ost und die Privatisierung DDR-staatlicher Betriebe durch die Treuhandanstalt im Zentrum. In den frühen 2000ern folgten Arbeitsmarkt- und Sozialreformen (Agenda 2010, Hartz-Gesetze), die den Sozialstaat umbauten.",
  },
  takeaways: [
    "Treuhandanstalt: Privatisierung und Abwicklung volkseigener Betriebe.",
    "Aufbau Ost: Transfer- und Investitionsprogramme nach 1990.",
    "Hohe Arbeitslosigkeit im Osten in den 1990ern.",
    "Agenda 2010: Reformpaket der frühen 2000er Jahre.",
    "Hartz-Gesetze: Arbeitsmarkt- und Grundsicherungsumbau.",
  ],
  glossary: [
    { term: "Treuhandanstalt", text: "Behörde zur Privatisierung und Abwicklung volkseigener Betriebe der DDR." },
    { term: "Aufbau Ost", text: "Sammelbegriff für Transfer- und Aufbauleistungen in den neuen Ländern." },
    { term: "Agenda 2010", text: "Reformprogramm der Bundesregierung ab 2003, u. a. zu Arbeitsmarkt und Sozialstaat." },
    { term: "Hartz-Gesetze", text: "Gesetze zur Arbeitsmarktreform in den 2000er Jahren (u. a. Hartz IV / SGB II)." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/reformen-90er/hero.jpg",
      alt: "Reformen der 1990er und 2000er: Aufbau Ost und Arbeitsmarkt",
      width: 1200,
      height: 675,
      caption: "Umbau Ost – später Agenda 2010.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die [Berliner Republik](/spiel/epoche/epoche-11/artikel/berliner-republik) war innenpolitisch von **Umbau** und **Reformdruck** geprägt – zuerst im Osten, später bundesweit am Arbeitsmarkt.",
    },
    {
      type: "p",
      text: "Vertiefung zu Folge 2; Darstellung bleibt faktisch und überblicksartig.",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **bpb: Treuhandanstalt; Agenda 2010**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Treuhand** – **Aufbau Ost** – **hohe AL Ost** – **Agenda 2010 ab 2003** – **Hartz**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Agenda 2010** ≠ 1990. **Treuhand** ≠ Euro. **Hartz** ≠ Parteipolemik hier – Fakten zuerst.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Reformen 1990–2010" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["1990er Fokus", "Aufbau Ost; Treuhandanstalt"],
        ["Treuhand", "Privatisierung/Abwicklung volkseigener Betriebe"],
        ["Problem", "hohe Arbeitslosigkeit in den neuen Ländern"],
        ["2000er Fokus", "Arbeitsmarkt- und Sozialreformen"],
        ["Agenda 2010", "ab 2003"],
        ["Hartz-Gesetze", "Arbeitsmarktreformen der 2000er"],
      ],
    },
    {
      type: "figure",
      src: "/articles/reformen-90er/steckbrief.jpg",
      alt: "Steckbrief Reformen 1990–2010: Treuhand und Agenda",
      width: 1200,
      height: 675,
      caption: "Zwei Phasen – Ostumbau und Sozialreform.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Bewertungen der Reformen sind bis heute umstritten; hier stehen Daten und Begriffe im Vordergrund.",
    },
    {
      type: "p",
      text: "Quiz: Aufgabe der Treuhand? → **Privatisierung und Abwicklung volkseigener Betriebe**. Quiz: Agenda ab? → **2003**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **Treuhand** · **Aufbau Ost** · **Agenda 2010** · **Hartz**.",
    },
    {
      type: "p",
      text: "Lehrbuchton: Begriffe und Daten – keine Kampagnensprache.",
    },
    { type: "h2", id: "aufbau-ost", text: "Treuhand und Aufbau Ost" },
    {
      type: "figure",
      src: "/articles/reformen-90er/aufbau-ost.jpg",
      alt: "Aufbau Ost: Transfers und Umbau in den neuen Ländern",
      width: 1200,
      height: 675,
      caption: "Aufbau und Brüche zugleich.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die **Treuhandanstalt** sollte volkseigene Betriebe der DDR **privatisieren** oder abwickeln. Viele Betriebe schlossen; die Arbeitslosigkeit in den neuen Ländern stieg stark.",
    },
    {
      type: "p",
      text: "**Aufbau Ost** fasst Transfers, Infrastruktur und Förderprogramme zusammen. Gleichzeitig blieben wirtschaftliche Unterschiede zwischen Ost und West lange sichtbar.",
    },
    {
      type: "p",
      text: "Quiz: Was meint Aufbau Ost? → **Transfers und Aufbauleistungen in den neuen Ländern**. Quiz: Problem? → **Hohe Arbeitslosigkeit**.",
    },
    {
      type: "callout",
      title: "Bilanz",
      text: "Modernisierung und Arbeitsplatzverlust lagen oft eng beieinander.",
    },
    {
      type: "p",
      text: "Die Treuhand blieb politisch umstritten – hier zählen Auftrag und Folgen, nicht Schlagworte.",
    },
    { type: "h2", id: "agenda", text: "Agenda 2010 und Hartz-Reformen" },
    {
      type: "figure",
      src: "/articles/reformen-90er/agenda.jpg",
      alt: "Agenda 2010 und Hartz-Reformen: Arbeitsmarkt und Grundsicherung",
      width: 1200,
      height: 675,
      caption: "Arbeitsmarktumbau der 2000er – faktisch.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Ab **2003** bündelte die **Agenda 2010** Reformen zu Arbeitsmarkt, Sozialhilfe und Wirtschaft. Die **Hartz-Gesetze** veränderten Vermittlung, Zumutbarkeit und Grundsicherung (u. a. Zusammenlegung von Arbeitslosen- und Sozialhilfe).",
    },
    {
      type: "p",
      text: "Ziel laut Regierung war die Senkung der Arbeitslosigkeit und die Modernisierung des Sozialstaats; Kritik betraf soziale Härten und Stigmatisierung.",
    },
    {
      type: "p",
      text: "Quiz: Hartz-Gesetze? → **Arbeitsmarkt- und Sozialreformen**. Quiz: Was veränderten sie u. a.? → **Arbeitsvermittlung und Grundsicherung**.",
    },
    {
      type: "p",
      text: "Quiz: Wie behandeln? → **Faktisch und überblicksartig**.",
    },
    {
      type: "callout",
      title: "Ton",
      text: "Daten und Begriffe – keine Parteipolemik.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Folge 3: [Maastricht und Euro](/spiel/epoche/epoche-11/artikel/maastricht-euro) – europäische Integration der 1990er/2000er.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **Treuhand** – **Agenda 2010** – **Hartz**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Was war die Treuhandanstalt?", a: "Behörde zur Privatisierung und Abwicklung volkseigener Betriebe der DDR." },
    { q: "Was meint Aufbau Ost?", a: "Transfer- und Aufbauleistungen für die neuen Länder nach 1990." },
    { q: "Wann begann die Agenda 2010?", a: "Ab 2003." },
    { q: "Wozu gehören die Hartz-Gesetze?", a: "Zu den Arbeitsmarkt- und Sozialreformen der 2000er Jahre." },
  ],
  sources: [
    "Bundeszentrale für politische Bildung: Treuhandanstalt; Agenda 2010",
    "Bundesagentur für Arbeit / SGB II (Überblick)",
    "Deutsche Eroberung Lexikon: Saison 11 / Reformen 90er",
  ],
  questions: [
    q("Was war die Aufgabe der Treuhandanstalt?", ["Nur den Euro einzuführen", "Privatisierung und Abwicklung volkseigener Betriebe", "Nur den Mauerbau", "Nur die NATO-Erweiterung"], 1, "Wirtschaftsumbau Ost."),
    q("Was meint „Aufbau Ost“?", ["Nur den Einigungsvertrag allein", "Transfers und Aufbauleistungen in den neuen Ländern", "Nur den Anwerbestopp 1973", "Nur Versailles 1919"], 1, "Nach 1990."),
    q("Welches Problem war in den neuen Ländern besonders groß?", ["Keine Arbeitslosigkeit", "Hohe Arbeitslosigkeit", "Nur Goldstandard", "Nur Hanseprivilegien"], 1, "Nach Betriebsschließungen."),
    q("Ab wann gilt die Agenda 2010 als Reformpaket?", ["1990", "2003", "1989", "1871"], 1, "Frühe 2000er."),
    q("Wozu gehören die Hartz-Gesetze?", ["Nur zur Flottenpolitik 1898", "Zu Arbeitsmarkt- und Sozialreformen", "Nur zur Weimarer Verfassung", "Nur zum Zwei-plus-Vier-Vertrag"], 1, "Agenda-2010-Kontext."),
    q("Was veränderten die Hartz-Reformen u. a.?", ["Nur die Hauptstadt 1871", "Arbeitsvermittlung und Grundsicherung", "Nur den Limes", "Nur den Reichstag 1848"], 1, "Sozialstaatsumbau."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Nur Energiewende", "Berliner Republik", "Nur Neandertaler", "Nur Varusschlacht"], 1, "Vertiefung Folge 2."),
    q("Wie sollen die Reformen hier behandelt werden?", ["Nur als Parteipolemik", "Faktisch und überblicksartig", "Nur als Fiktion", "Nur ohne Daten"], 1, "Lehrbuchton."),
  ],
  body: [
    "Treuhand und Aufbau Ost prägten den wirtschaftlichen Umbau nach 1990.",
    "Ab 2003 folgten Agenda 2010 und Hartz-Reformen am Arbeitsmarkt.",
  ],
};
