import { q } from "@/data/helpers";

/** SEO long-form article: Migration und Gesellschaft (Saison 11 / Folge 4) */
export const ARTICLE_MIGRATION_GESELLSCHAFT = {
  id: "migration-gesellschaft",
  episode: "e11-4",
  parent: null,
  title: "Migration und Gesellschaft",
  headline: "Gastarbeiter-Erbe, Asyldebatten und Einwanderungsland Deutschland",
  summary:
    "Seit den Anwerbeabkommen der 1950er–70er Jahre prägt Migration die Bundesrepublik. Nach 1990 verschärften sich Asyldebatten; Reformen wie das Zuwanderungsgesetz 2005 anerkannten faktische Einwanderung.",
  seo: {
    title: "Migration Gesellschaft Deutschland | Deutsche Eroberung",
    description:
      "Gastarbeiter, Anwerbestopp 1973, Asylkompromiss 1993 und Zuwanderungsgesetz 2005 – faktischer Überblick zur Migrationsgeschichte.",
    image: "/articles/migration-gesellschaft/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wie entwickelte sich Migration in der Bundesrepublik?",
    text:
      "Ab den 1950er Jahren warb die Bundesrepublik Arbeitskräfte an (Gastarbeiter). 1973 folgte der Anwerbestopp; viele Migranten blieben und gründeten Familien. Nach 1990 intensivierten sich Asyldebatten (Asylkompromiss 1993). Das Zuwanderungsgesetz 2005 markierte die Anerkennung Deutschlands als Einwanderungsland.",
  },
  takeaways: [
    "Anwerbeabkommen ab den 1950er/60er Jahren (u. a. Italien, Türkei).",
    "Anwerbestopp: 1973.",
    "Viele Angeworbene blieben dauerhaft; Familiennachzug.",
    "Asylkompromiss: 1993 (Änderung Art. 16a GG).",
    "Zuwanderungsgesetz: 2005.",
  ],
  glossary: [
    { term: "Gastarbeiter", text: "Historische Bezeichnung für angeworbene Arbeitskräfte in der Bundesrepublik." },
    { term: "Anwerbestopp", text: "Ende der staatlichen Anwerbung 1973." },
    { term: "Asylkompromiss 1993", text: "Grundgesetz- und Gesetzesänderungen zur Asylpolitik." },
    { term: "Zuwanderungsgesetz 2005", text: "Gesetz zur Steuerung und Anerkennung von Zuwanderung." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/migration-gesellschaft/hero.jpg",
      alt: "Migration und Gesellschaft in der Bundesrepublik, faktisch und sorgfältig",
      width: 1200,
      height: 675,
      caption: "Anwerbung, Recht, Gesellschaft – Lehrbuchton.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Migration ist Teil der bundesdeutschen Geschichte – von der **Anwerbung** über **Asyldebatten** bis zur Anerkennung als **Einwanderungsland**. Darstellung bleibt sachlich.",
    },
    {
      type: "p",
      text: "Folge 4 der [Saison Bundesrepublik heute](/spiel/epoche/epoche-11).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **bpb: Gastarbeiter; Asylkompromiss; Zuwanderungsgesetz**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Anwerbung 50er/60er** – **Stopp 1973** – **Asyl 1993** – **Zuwanderung 2005** – **Einwanderungsland**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **1973** ≠ **1993**. **Gastarbeiter** ≠ Touristen. **Keine Parteipolemik** – Fakten zuerst.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Migration" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Anwerbung", "ab 1950er/60er Jahre"],
        ["Beispiele", "Italien, Spanien, Türkei u. a."],
        ["Anwerbestopp", "1973"],
        ["Asylkompromiss", "1993"],
        ["Zuwanderungsgesetz", "2005"],
        ["Befund", "faktisches Einwanderungsland"],
      ],
    },
    {
      type: "figure",
      src: "/articles/migration-gesellschaft/steckbrief.jpg",
      alt: "Steckbrief Migration: Stationen von Anwerbung bis 2005",
      width: 1200,
      height: 675,
      caption: "Lehrbuchstationen – ohne Polemik.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Zahlen, Herkunftsregionen und Rechtslagen änderten sich mehrfach; hier stehen die Lehrbuchstationen.",
    },
    {
      type: "p",
      text: "Quiz: Anwerbestopp? → **1973**. Quiz: Was waren Gastarbeiter? → **Angeworbene Arbeitskräfte**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **Anwerbung** · **1973** · **1993** · **2005**.",
    },
    {
      type: "p",
      text: "Ton: faktisch und sorgfältig – so verlangt es auch das Quiz.",
    },
    { type: "h2", id: "gastarbeiter", text: "Gastarbeiter-Erbe" },
    {
      type: "figure",
      src: "/articles/migration-gesellschaft/gastarbeiter.jpg",
      alt: "Gastarbeiter-Erbe: Anwerbung und dauerhafter Aufenthalt",
      width: 1200,
      height: 675,
      caption: "Anwerbung – oft Daueraufenthalt.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "In den **1950er und 1960er Jahren** schloss die Bundesrepublik **Anwerbeabkommen** (u. a. mit Italien, später der **Türkei**). Viele „Gastarbeiter“ sollten befristet bleiben – tatsächlich blieben zahlreiche dauerhaft; es folgte **Familiennachzug**.",
    },
    {
      type: "p",
      text: "1973 beschloss die Regierung den **Anwerbestopp**. Das gesellschaftliche Zusammenleben, Diskriminierung und Teilhabe wurden langfristige Themen.",
    },
    {
      type: "p",
      text: "Quiz: Anwerbeabkommen u. a. mit? → **Türkei**. Quiz: Was folgte oft? → **Familiennachzug und dauerhafter Aufenthalt**.",
    },
    {
      type: "callout",
      title: "Begriff",
      text: "**Gastarbeiter** ist historisch – viele wurden Nachbarinnen und Nachbarn auf Dauer.",
    },
    {
      type: "p",
      text: "Arbeitskräftebedarf der Wirtschaft und menschliche Lebensplanung fielen auseinander – das prägt das Erbe.",
    },
    { type: "h2", id: "asyl", text: "Asyldebatten und Zuwanderungsrecht" },
    {
      type: "figure",
      src: "/articles/migration-gesellschaft/asyl.jpg",
      alt: "Asylrecht und Zuwanderungsgesetz: institutionell und faktisch",
      width: 1200,
      height: 675,
      caption: "1993 und 2005 – Rechtsstationen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach 1990 stiegen Asylanträge stark; es kam zu heftigen Debatten und zu Gewalt gegen Migranten. **1993** einigten sich die großen Parteien auf den **Asylkompromiss** (u. a. Änderung von Art. 16a GG).",
    },
    {
      type: "p",
      text: "Das **Zuwanderungsgesetz 2005** regelte Zuzug und Integration neu und gilt als Schritt zur Anerkennung Deutschlands als **Einwanderungsland** – trotz fortbestehender Konflikte um Steuerung und Teilhabe.",
    },
    {
      type: "p",
      text: "Quiz: Asylkompromiss? → **1993**. Quiz: Zuwanderungsgesetz? → **2005**.",
    },
    {
      type: "p",
      text: "Quiz: Faktische Beschreibung? → **Einwanderungsland**. Quiz: Ton? → **Faktisch und sorgfältig**.",
    },
    {
      type: "callout",
      title: "Sorgfalt",
      text: "Gewalt und Hetze gehören zur Geschichte – Spektakel und Parteiwerbung nicht hierher.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Folge 5: [Energiewende und Klima](/spiel/epoche/epoche-11/artikel/energiewende-klima).",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **1973** – **1993** – **2005**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann endete die staatliche Anwerbung?", a: "1973 mit dem Anwerbestopp." },
    { q: "Was war der Asylkompromiss?", a: "Eine Einigung 1993 zur Änderung der Asylregeln, u. a. Art. 16a GG." },
    { q: "Wann kam das Zuwanderungsgesetz?", a: "2005." },
    { q: "Blieben Gastarbeiter nur kurz?", a: "Viele blieben dauerhaft; es folgte Familiennachzug." },
  ],
  sources: [
    "Bundeszentrale für politische Bildung: Gastarbeiter; Asylkompromiss; Zuwanderungsgesetz",
    "Bundesamt für Migration und Flüchtlinge (Überblick)",
    "Deutsche Eroberung Lexikon: Saison 11 / Migration und Gesellschaft",
  ],
  questions: [
    q("Wann gilt der Anwerbestopp?", ["1990", "1973", "2005", "1993"], 1, "Ende der staatlichen Anwerbung."),
    q("Was waren „Gastarbeiter“?", ["Nur Touristen ohne Arbeit", "Angeworbene Arbeitskräfte", "Nur Soldaten der NATO", "Nur Hansekaufleute"], 1, "Anwerbephase."),
    q("Mit welchem Land gab es u. a. ein Anwerbeabkommen?", ["Nur mit dem Mond", "Mit der Türkei", "Nur mit den USA allein ohne Europa", "Nur mit dem Kaiserreich"], 1, "1960er Jahre."),
    q("Wann war der Asylkompromiss?", ["1871", "1993", "1949", "2011"], 1, "Grundgesetzänderung Art. 16a."),
    q("Wann trat das Zuwanderungsgesetz in Kraft?", ["1990", "2005", "1973", "1989"], 1, "Steuerung und Integration."),
    q("Was folgte oft auf die Anwerbung?", ["Sofortige Ausweisung aller", "Familiennachzug und dauerhafter Aufenthalt", "Nur Rückkehr ohne Ausnahme", "Nur der Mauerbau"], 1, "Gesellschaftlicher Wandel."),
    q("Wie wird Deutschland faktisch oft beschrieben?", ["Nur als Auswanderungsland ohne Zuzug", "Als Einwanderungsland", "Nur als Kolonialreich 1884", "Nur als Stadtstaat"], 1, "Nachhaltige Zuwanderung."),
    q("Wie soll dieses Thema hier behandelt werden?", ["Mit Parteipolemik", "Faktisch und sorgfältig", "Nur als Witz", "Nur ohne Daten"], 1, "Lehrbuchton."),
  ],
  body: [
    "Anwerbung, Anwerbestopp 1973 und Familiennachzug prägten die Migrationsgeschichte der Bundesrepublik.",
    "Asylkompromiss 1993 und Zuwanderungsgesetz 2005 markieren zentrale Rechtsstationen.",
  ],
};
