import { q } from "@/data/helpers";

/** SEO long-form article: Berlin-Blockade und Luftbrücke (Saison 10) */
export const ARTICLE_LUFTBRUECKE = {
  id: "luftbruecke",
  parent: "besatzung",
  title: "Berlin-Blockade und Luftbrücke",
  headline: "1948/49: Blockade West-Berlins und die „Rosinenbomber“",
  summary:
    "Von Juni 1948 bis Mai 1949 blockierte die Sowjetunion die Zugangswege nach West-Berlin. Die Westalliierten versorgten die Stadt über eine Luftbrücke. Über 270.000 Flüge brachten Lebensmittel, Kohle und Medikamente.",
  seo: {
    title: "Berlin-Blockade & Luftbrücke 1948/49 | Deutsche Eroberung",
    description:
      "Sowjetische Blockade West-Berlins Juni 1948–Mai 1949, alliierte Luftbrücke und über 270.000 Versorgungsflüge – Kernfakten zur frühen Teilungskrise.",
    image: "/articles/luftbruecke/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was war die Berliner Luftbrücke?",
    text:
      "Von Juni 1948 bis Mai 1949 (rund elf Monate) blockierte die Sowjetunion die Zugangswege nach West-Berlin. Die Westalliierten versorgten die Stadt über eine Luftbrücke; über 270.000 Flüge brachten Lebensmittel, Kohle und Medikamente – bekannt auch als „Rosinenbomber“.",
  },
  takeaways: [
    "Die Berlin-Blockade dauerte von Juni 1948 bis Mai 1949 – etwa elf Monate.",
    "Die Sowjetunion blockierte die Zugangswege nach West-Berlin.",
    "Die Westalliierten antworteten mit einer Luftbrücke.",
    "Über 270.000 Flüge brachten Lebensmittel, Kohle und Medikamente.",
    "Die Krise liegt zeitlich kurz vor der Gründung von Bundesrepublik und DDR.",
  ],
  glossary: [
    { term: "Berlin-Blockade", text: "Sowjetische Sperrung der Zugangswege nach West-Berlin, Juni 1948 bis Mai 1949." },
    { term: "Luftbrücke", text: "Versorgung West-Berlins aus der Luft durch die Westalliierten während der Blockade." },
    { term: "Rosinenbomber", text: "Populäre Bezeichnung für die Versorgungsflugzeuge der Luftbrücke." },
    { term: "West-Berlin", text: "Von den Westalliierten kontrollierte Sektoren Berlins innerhalb der sowjetischen Besatzungszone." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/luftbruecke/hero.jpg",
      alt: "Berlin-Blockade und Luftbrücke 1948/49",
      width: 1200,
      height: 675,
      caption: "West-Berlin aus der Luft versorgt.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Noch bevor [Bundesrepublik und DDR](/spiel/epoche/epoche-10/artikel/besatzung) 1949 gegründet wurden, eskalierte der Konflikt um **Berlin**. Die Blockade 1948/49 machte die Teilungslogik des Kalten Kriegs sichtbar.",
    },
    {
      type: "p",
      text: "Dieser Vertiefungsartikel gehört zur [Saison Teilung & Wiedervereinigung](/spiel/epoche/epoche-10).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Alliiertenmuseum Berlin** und Darstellungen zur Berliner Luftbrücke.",
    },
    {
      type: "p",
      text: "Merkspruch: **Juni 1948–Mai 1949** – **≈11 Monate** – **Sowjetunion blockiert** – **Luftbrücke** – **über 270.000 Flüge**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **11 Monate** ≠ 3 Wochen. **Luftbrücke** ≠ Mauerbau. **1948/49** ≠ 1961.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Blockade und Luftbrücke" },
    {
      type: "table",
      caption: "Kernzahlen",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Beginn", "Juni 1948"],
        ["Ende", "Mai 1949"],
        ["Dauer", "etwa 11 Monate"],
        ["Akteur Blockade", "Sowjetunion"],
        ["Antwort", "Luftbrücke der Westalliierten"],
        ["Flüge", "über 270.000"],
        ["Fracht", "Lebensmittel, Kohle, Medikamente"],
      ],
    },
    {
      type: "figure",
      src: "/articles/luftbruecke/steckbrief.jpg",
      alt: "Steckbrief Berlin-Blockade: Dauer und Akteure",
      width: 1200,
      height: 675,
      caption: "Kernzahlen fürs Quiz.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Quiz-Kern: Dauer ≈ **11 Monate** – nicht Wochen, nicht Jahre.",
    },
    {
      type: "p",
      text: "Quiz: Wie lange dauerte die Blockade ungefähr? → **11 Monate**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **Juni 48–Mai 49** · **11 Monate** · **Luftbrücke** · **270.000+ Flüge**.",
    },
    {
      type: "p",
      text: "Parent-Kontext: [Besatzung und Staatsgründungen](/spiel/epoche/epoche-10/artikel/besatzung).",
    },
    { type: "h2", id: "blockade", text: "Die Blockade West-Berlins" },
    {
      type: "figure",
      src: "/articles/luftbruecke/blockade.jpg",
      alt: "Berlin-Blockade: gesperrte Zugangswege nach West-Berlin",
      width: 1200,
      height: 675,
      caption: "Zugänge gesperrt – Stadt unter Druck.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Von **Juni 1948 bis Mai 1949** blockierte die **Sowjetunion** die Zugangswege nach **West-Berlin**. Straßen, Schienen und Wasserwege waren betroffen – die Stadt sollte unter Druck gesetzt werden.",
    },
    {
      type: "p",
      text: "Hintergrund war der Zerfall der Anti-Hitler-Koalition in den Kalten Krieg; Berlin lag als westlich kontrollierte Insel in der sowjetischen Zone.",
    },
    {
      type: "p",
      text: "Anlass war u. a. der Konflikt um die Währungsreform im Westen – die Blockade war ein Mittel sowjetischer Machtpolitik.",
    },
    {
      type: "callout",
      title: "Insel Berlin",
      text: "West-Berlin war von der sowjetischen Zone umgeben – genau deshalb wirkte die Sperrung der Landwege so hart.",
    },
    {
      type: "p",
      text: "Quiz: Wann trat das Grundgesetz in Kraft (Kontext 1949)? → **23. Mai 1949**.",
    },
    { type: "h2", id: "versorgung", text: "Luftbrücke und Rosinenbomber" },
    {
      type: "figure",
      src: "/articles/luftbruecke/versorgung.jpg",
      alt: "Luftbrücke: Versorgung West-Berlins mit Lebensmitteln und Kohle",
      width: 1200,
      height: 675,
      caption: "Über 270.000 Flüge – Versorgung aus der Luft.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die Westalliierten versorgten die Stadt über eine **Luftbrücke**. Über **270.000 Flüge** brachten **Lebensmittel, Kohle und Medikamente**. Die Flugzeuge wurden populär **„Rosinenbomber“** genannt.",
    },
    {
      type: "p",
      text: "Die Luftbrücke hielt West-Berlin am Leben, bis die Blockade 1949 endete – kurz vor bzw. parallel zur Staatsgründung im Westen.",
    },
    {
      type: "p",
      text: "Quiz: Erster Bundeskanzler der Bundesrepublik? → **Konrad Adenauer**. Quiz: Staatspartei der DDR? → **SED**.",
    },
    {
      type: "callout",
      title: "Name",
      text: "**Rosinenbomber** = populäre Bezeichnung – Inhalt bleibt: Versorgung, nicht Kriegsromantik.",
    },
    {
      type: "p",
      text: "Technisch und logistisch war die Luftbrücke eine immense Leistung – politisch zeigte sie: West-Berlin würde nicht aufgegeben.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Die nächste Zäsur der Teilung ist der [Mauerbau 1961](/spiel/epoche/epoche-10/artikel/mauer). Davor bleiben Gründung, Aufstand 1953 und die Festigung zweier Systeme im Blick.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **11 Monate** – **Luftbrücke** – **270.000+ Flüge**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wie lange dauerte die Berlin-Blockade?", a: "Etwa elf Monate – von Juni 1948 bis Mai 1949." },
    { q: "Wer blockierte West-Berlin?", a: "Die Sowjetunion." },
    { q: "Wie wurde die Stadt versorgt?", a: "Über eine Luftbrücke der Westalliierten." },
    { q: "Wie viele Flüge gab es etwa?", a: "Über 270.000 Flüge mit Lebensmitteln, Kohle und Medikamenten." },
  ],
  sources: [
    "Alliiertenmuseum Berlin",
    "Deutsche Eroberung Lexikon: Saison 10 / Luftbrücke",
  ],
  questions: [
    q("Wie lange dauerte die Berlin-Blockade ungefähr?", ["3 Wochen", "11 Monate", "2 Jahre", "5 Jahre"], 1, "Von Juni 1948 bis Mai 1949."),
    q("Wann trat das Grundgesetz in Kraft?", ["8. Mai 1945", "23. Mai 1949", "7. Oktober 1949", "17. Juni 1953"], 1, "Das Grundgesetz wurde am 23. Mai 1949 verkündet."),
    q("Wer war der erste Bundeskanzler der Bundesrepublik?", ["Ludwig Erhard", "Willy Brandt", "Konrad Adenauer", "Kurt Schumacher"], 2, "Konrad Adenauer regierte von 1949 bis 1963."),
    q("Wie hieß die Staatspartei der DDR?", ["KPD", "SED", "PDS", "LDPD"], 1, "Die Sozialistische Einheitspartei Deutschlands."),
  ],
  body: [
    "Von Juni 1948 bis Mai 1949 blockierte die Sowjetunion die Zugangswege nach West-Berlin. Die Westalliierten versorgten die Stadt über eine Luftbrücke.",
    "Über 270.000 Flüge brachten Lebensmittel, Kohle und Medikamente.",
  ],
};
