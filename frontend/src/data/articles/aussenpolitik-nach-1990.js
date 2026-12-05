import { q } from "@/data/helpers";

/** SEO long-form article: Außenpolitik nach 1990 (Saison 11 / Folge 6) */
export const ARTICLE_AUSSENPOLITIK_NACH_1990 = {
  id: "aussenpolitik-nach-1990",
  episode: "e11-6",
  parent: null,
  title: "Außenpolitik nach 1990",
  headline: "NATO, UN-Einsätze und internationale Verantwortung im Überblick",
  summary:
    "Das vereinte Deutschland blieb in NATO und EU eingebunden und übernahm schrittweise internationale Verantwortung – von Balkan-Einsätzen bis Afghanistan. Aktuelle Herausforderungen betreffen Sicherheit, Multilateralismus und Krisen.",
  seo: {
    title: "Deutsche Außenpolitik nach 1990 | Deutsche Eroberung",
    description:
      "NATO, UN- und Bundeswehr-Einsätze nach 1990, Balkan und Afghanistan – faktischer Überblick ohne Parteipolemik.",
    image: "/articles/aussenpolitik-nach-1990/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wie veränderte sich die deutsche Außenpolitik nach 1990?",
    text:
      "Das vereinte Deutschland blieb Mitglied von NATO und EU. Nach innenpolitischen Debatten nahm die Bundeswehr an internationalen Einsätzen teil (u. a. Balkan, später Afghanistan im ISAF-Rahmen). Sicherheit, Bündnisverpflichtungen und Krisen – etwa der russische Angriffskrieg gegen die Ukraine ab 2022 – prägen die aktuelle Agenda.",
  },
  takeaways: [
    "Vereintes Deutschland bleibt in NATO und EU.",
    "Out-of-area-Debatte in den 1990ern.",
    "Bundeswehr-Einsätze u. a. auf dem Balkan und in Afghanistan.",
    "UN-Mitgliedschaft und multilaterale Orientierung.",
    "Aktuelle Herausforderungen: Sicherheit, Bündnisse, Krisen – sachlich benannt.",
  ],
  glossary: [
    { term: "Out-of-area", text: "Debatte über Bundeswehr-Einsätze außerhalb des klassischen NATO-Bündnisgebiets." },
    { term: "IFOR/SFOR/KFOR", text: "Internationale Missionen auf dem Balkan unter NATO-Beteiligung." },
    { term: "ISAF", text: "Internationale Schutztruppe in Afghanistan unter UN-Mandat / NATO-Führung." },
    { term: "Zeitenwende", text: "Bezeichnung für die sicherheitspolitische Neuausrichtung Deutschlands ab 2022." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/aussenpolitik-nach-1990/hero.jpg",
      alt: "Deutsche Außenpolitik nach 1990: Bündnisse und Verantwortung",
      width: 1200,
      height: 675,
      caption: "NATO, EU, Mandate – ohne Kriegsverherrlichung.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach 1990 stellte sich die Frage: Welche **internationale Verantwortung** übernimmt das vereinte Deutschland in **NATO**, **UN** und Krisen?",
    },
    {
      type: "p",
      text: "Folge 6 der [Saison Bundesrepublik heute](/spiel/epoche/epoche-11) – Überblick ohne Parteipolemik.",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **bpb: Deutsche Außenpolitik; Bundeswehr-Einsätze**.",
    },
    {
      type: "p",
      text: "Merkspruch: **NATO/EU** – **Out-of-area** – **Balkan** – **ISAF** – **Bundestagsmandat** – **Zeitenwende 2022**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **NATO/EU** ≠ Isolation. **Kein Kampfspektakel**. **Sachlich** ≠ Parteipolemik.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Außenpolitik nach 1990" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Bündnisse", "NATO und EU"],
        ["1990er Debatte", "Out-of-area-Einsätze"],
        ["Balkan", "Bundeswehr in internationalen Missionen"],
        ["Afghanistan", "Beteiligung an ISAF nach 2001"],
        ["Prinzip", "multilaterale Einbindung"],
        ["ab 2022", "Sicherheitspolitik unter dem Stichwort Zeitenwende"],
      ],
    },
    {
      type: "figure",
      src: "/articles/aussenpolitik-nach-1990/steckbrief.jpg",
      alt: "Steckbrief Außenpolitik nach 1990: Bündnisse und Einsätze",
      width: 1200,
      height: 675,
      caption: "Bündnisse und Mandate – Kernfakten.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Das Grundgesetz und Gerichtsurteile rahmen Auslandseinsätze; Mandate kommen in der Regel vom Bundestag.",
    },
    {
      type: "p",
      text: "Quiz: Bündnisse? → **NATO und EU**. Quiz: Prinzip? → **Multilaterale Einbindung**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **NATO/EU** · **Out-of-area** · **Balkan/ISAF** · **Zeitenwende**.",
    },
    {
      type: "p",
      text: "Westbindung blieb – Verantwortung wuchs schrittweise.",
    },
    { type: "h2", id: "buendnisse", text: "NATO, EU und Out-of-area" },
    {
      type: "figure",
      src: "/articles/aussenpolitik-nach-1990/buendnisse.jpg",
      alt: "NATO, EU und Out-of-area-Debatte",
      width: 1200,
      height: 675,
      caption: "Bündnisse zuerst – dann die Einsatzfrage.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Das vereinte Deutschland blieb in **NATO** und **Europäischer Union**. In den 1990ern debattierte man, ob die Bundeswehr außerhalb des klassischen Bündnisgebiets (**out of area**) eingesetzt werden darf.",
    },
    {
      type: "p",
      text: "Schrittweise beteiligte sich Deutschland an internationalen Missionen – oft unter **UN-Mandat** und mit **Bundestagsvotum**.",
    },
    {
      type: "p",
      text: "Quiz: Out-of-area? → **Einsätze außerhalb des klassischen NATO-Gebiets**. Quiz: Wer mandatiert? → **Der Bundestag**.",
    },
    {
      type: "callout",
      title: "Parlamentsarmee",
      text: "Auslandseinsätze brauchen in der Regel ein Bundestagsmandat.",
    },
    {
      type: "p",
      text: "Die Debatte war kontrovers – historisch zählt der Rahmen: Bündnis, Recht, Mandat.",
    },
    { type: "h2", id: "einsaetze", text: "Einsätze und aktuelle Herausforderungen" },
    {
      type: "figure",
      src: "/articles/aussenpolitik-nach-1990/einsaetze.jpg",
      alt: "Internationale Einsätze und aktuelle Sicherheitsfragen, ohne Kampfspektakel",
      width: 1200,
      height: 675,
      caption: "Missionen und Zeitenwende – sachlich.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Auf dem **Balkan** (u. a. IFOR/SFOR/KFOR) und später in **Afghanistan** (ISAF nach 2001) war die Bundeswehr Teil internationaler Einsätze. Ziele und Bilanz solcher Missionen werden historisch und politisch unterschiedlich bewertet.",
    },
    {
      type: "p",
      text: "Aktuelle Herausforderungen betreffen **kollektive Verteidigung**, Energie- und Wirtschaftssicherheit sowie den Umgang mit Kriegen und Krisen – etwa dem russischen Angriffskrieg gegen die **Ukraine** ab **2022** (Stichwort **Zeitenwende**). Die Darstellung bleibt sachlich und ohne Parteipolemik.",
    },
    {
      type: "p",
      text: "Quiz: Balkan? → **Auf dem Balkan**. Quiz: Afghanistan-Mission? → **ISAF**.",
    },
    {
      type: "p",
      text: "Quiz: Zeitenwende ab 2022? → **Sicherheitspolitische Neuausrichtung**. Quiz: Ton? → **Sachlich und ohne Parteipolemik**.",
    },
    {
      type: "callout",
      title: "Darstellung",
      text: "Keine Kampfverherrlichung – Mandate, Orte, Stichworte.",
    },
    { type: "h2", id: "weiter", text: "Bilanz der Saison" },
    {
      type: "p",
      text: "Saison 11 spannt den Bogen von der [Vollendung der Einheit](/spiel/epoche/epoche-11/artikel/einigungsvertrag) über Europa, Gesellschaft und Klima bis zur internationalen Rolle Deutschlands.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **NATO/EU** – **ISAF** – **Zeitenwende**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Blieb Deutschland in der NATO?", a: "Ja; das vereinte Deutschland blieb NATO- und EU-Mitglied." },
    { q: "Was meint Out-of-area?", a: "Die Debatte über Einsätze außerhalb des klassischen NATO-Gebiets." },
    { q: "Wo war die Bundeswehr u. a. im Einsatz?", a: "Unter anderem auf dem Balkan und in Afghanistan (ISAF)." },
    { q: "Was meint Zeitenwende ab 2022?", a: "Eine sicherheitspolitische Neuausrichtung angesichts des Krieges gegen die Ukraine." },
  ],
  sources: [
    "Bundeszentrale für politische Bildung: Deutsche Außenpolitik; Bundeswehr-Einsätze",
    "NATO / Vereinte Nationen: Missionen (Überblick)",
    "Deutsche Eroberung Lexikon: Saison 11 / Außenpolitik nach 1990",
  ],
  questions: [
    q("In welchen Bündnissen blieb das vereinte Deutschland?", ["Nur im Warschauer Pakt", "In NATO und EU", "Nur in der Hanse", "Nur im Rheinbund"], 1, "Westbindung fortgesetzt."),
    q("Was meint die Out-of-area-Debatte?", ["Nur Schulferien", "Einsätze außerhalb des klassischen NATO-Gebiets", "Nur den Euro-Bargeld-Tag", "Nur den Anwerbestopp"], 1, "1990er Jahre."),
    q("Wo war die Bundeswehr in den 1990ern u. a. im Einsatz?", ["Nur auf dem Mond", "Auf dem Balkan", "Nur in Versailles 1919", "Nur an der Varusschlacht"], 1, "Internationale Missionen."),
    q("An welcher Afghanistan-Mission beteiligte sich Deutschland?", ["Nur IFOR 1871", "ISAF", "Nur dem Wiener Kongress", "Nur der Luftbrücke 1948 allein"], 1, "Nach 2001."),
    q("Wer mandatiert Auslandseinsätze der Bundeswehr in der Regel mit?", ["Nur ein Kaiser", "Der Bundestag", "Nur die Hanse", "Nur der Reichstag 1871 allein ohne heute"], 1, "Parlamentsarmee."),
    q("Was bezeichnet „Zeitenwende“ ab 2022 grob?", ["Nur den Mauerbau", "Sicherheitspolitische Neuausrichtung", "Nur das EEG 2000 allein", "Nur Maastricht 1992 ohne Kontext"], 1, "Nach dem Angriff auf die Ukraine."),
    q("Welches Prinzip prägt die deutsche Außenpolitik nach 1990 stark?", ["Isolierung ohne Bündnisse", "Multilaterale Einbindung", "Nur Kolonialpolitik 1884", "Nur Absolutismus"], 1, "UN, NATO, EU."),
    q("Wie sollen aktuelle Herausforderungen hier genannt werden?", ["Mit Parteipolemik", "Sachlich und ohne Parteipolemik", "Nur als Witz", "Nur verschwiegen"], 1, "Lehrbuchton."),
  ],
  body: [
    "Das vereinte Deutschland blieb in NATO und EU und übernahm schrittweise internationale Einsätze.",
    "Balkan, Afghanistan und aktuelle Sicherheitsfragen prägen die Bilanz – sachlich und ohne Parteipolemik.",
  ],
};
