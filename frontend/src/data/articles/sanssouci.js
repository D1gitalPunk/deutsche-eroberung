import { q } from "@/data/helpers";

/** SEO long-form article: Sanssouci (Saison 05 / Folge 4 Vertiefung) */
export const ARTICLE_SANSSOUCI = {
  id: "sanssouci",
  episode: "e05-4",
  parent: "friedrich-ii-schlesien",
  title: "Sanssouci",
  headline: "Potsdam: Schloss Sanssouci – Sommerresidenz Friedrichs II.",
  summary:
    "Schloss Sanssouci in Potsdam ließ Friedrich II. ab 1745 als Sommersitz erbauen. Der Name bedeutet „ohne Sorge“; Park, Weinbergterrassen und Rokokokultur gehören zum Bild des aufgeklärten Königs.",
  seo: {
    title: "Schloss Sanssouci Potsdam: Friedrich II. | Deutsche Eroberung",
    description:
      "Sanssouci in Potsdam: Bau ab 1745, Name „ohne Sorge“, Weinbergterrassen und Hofkultur Friedrichs II. erklärt.",
    image: "/articles/sanssouci/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was ist Sanssouci?",
    text:
      "Sanssouci ist die Sommerresidenz Friedrichs II. in Potsdam. Der Bau begann 1745; der französische Name bedeutet „ohne Sorge“. Schloss und Park stehen für die höfische und kulturelle Seite des aufgeklärten Absolutismus.",
  },
  takeaways: [
    "Sanssouci liegt in Potsdam; Bau ab 1745.",
    "Name aus dem Französischen: „ohne Sorge“.",
    "Sommerresidenz Friedrichs II., nicht Festung.",
    "Weinbergterrassen und Park prägen die Anlage.",
    "Symbol der Kulturpolitik des aufgeklärten Königs.",
  ],
  glossary: [
    { term: "Sanssouci", text: "Französisch „ohne Sorge“; Schloss Friedrichs II. in Potsdam." },
    { term: "Potsdam", text: "Residenzstadt nahe Berlin; Standort von Sanssouci." },
    { term: "Rokoko", text: "Kunststil des 18. Jahrhunderts; prägt Teile der Ausstattung." },
    { term: "Weinbergterrassen", text: "Stufenanlage vor dem Schloss; Teil der Gartenarchitektur." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Neben Krieg und Verwaltung stand bei Friedrich II. die Selbstinszenierung als kultivierter Herrscher. **Sanssouci** in **Potsdam** wurde ihr bauliches Zeichen.",
    },
    {
      type: "p",
      text: "Vertiefung zu [Friedrich II. und Schlesien](/spiel/epoche/epoche-05/artikel/friedrich-ii-schlesien).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Sanssouci" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Ort", "Potsdam"],
        ["Baubeginn", "1745"],
        ["Bauherr", "Friedrich II."],
        ["Name", "Französisch „ohne Sorge“"],
        ["Funktion", "Sommerresidenz"],
        ["Merkmale", "Weinbergterrassen, Park, Rokoko"],
      ],
    },
    {
      type: "p",
      text: "Heute ist die Anlage Teil des UNESCO-Welterbes „Schlösser und Parks von Potsdam und Berlin“.",
    },
    { type: "h2", id: "bau", text: "Bau ab 1745" },
    {
      type: "p",
      text: "Der Bau von Schloss Sanssouci begann **1745** – in der Zeit der Schlesischen Kriege. Architekt war unter anderem Georg Wenzeslaus von Knobelsdorff; Friedrich griff selbst stark ein.",
    },
    {
      type: "p",
      text: "Es war als **privater Sommersitz** gedacht, kleiner und intimer als große Barockresidenzen wie Versailles.",
    },
    { type: "h2", id: "name", text: "„Ohne Sorge“" },
    {
      type: "p",
      text: "Der Name **Sanssouci** kommt aus dem Französischen und bedeutet **„ohne Sorge“**. Er signalisierte Rückzug, Musen und Gespräche – bei bleibender königlicher Macht.",
    },
    {
      type: "p",
      text: "Französisch war die Sprache des gebildeten Hofes; Friedrich korrespondierte und dichtete oft auf Französisch.",
    },
    { type: "h2", id: "kultur", text: "Park, Musik, Aufklärung" },
    {
      type: "p",
      text: "Weinbergterrassen, Garten und Musik gehörten zum Alltag in Sanssouci. Philosophen und Künstler wurden empfangen – bekannt ist der Aufenthalt Voltaires, der später im Streit endete.",
    },
    {
      type: "p",
      text: "Sanssouci zeigt die kulturelle Seite des **aufgeklärten Absolutismus**, ohne die Kriege um Schlesien zu ersetzen.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Der nächste Härtetest folgt im [Siebenjährigen Krieg](/spiel/epoche/epoche-05/artikel/siebenjaehriger-krieg): Preußen kämpft um den Großmachtstatus.",
    },
  ],
  faq: [
    { q: "Wo liegt Sanssouci?", a: "In Potsdam." },
    { q: "Wann begann der Bau?", a: "1745." },
    { q: "Was bedeutet der Name?", a: "Französisch „ohne Sorge“." },
    { q: "Wozu diente das Schloss?", a: "Als Sommerresidenz Friedrichs II." },
  ],
  sources: [
    "Stiftung Preußische Schlösser und Gärten Berlin-Brandenburg: Sanssouci",
    "Kunisch, J.: Friedrich der Große, 2004",
    "Deutsche Eroberung Lexikon: Saison 05 / Sanssouci",
  ],
  questions: [
    q("Wo liegt Schloss Sanssouci?", ["Königsberg", "Potsdam", "Breslau", "Wien"], 1, "Residenzstadt nahe Berlin."),
    q("Wann begann der Bau von Sanssouci?", ["1648", "1701", "1745", "1763"], 2, "Unter Friedrich II."),
    q("Was bedeutet „Sanssouci“?", ["Große Festung", "Ohne Sorge", "König von Preußen", "Stehendes Heer"], 1, "Aus dem Französischen."),
    q("Wozu diente Sanssouci vor allem?", ["Als Festung", "Als Sommerresidenz", "Als Universität", "Als Hansekontor"], 1, "Privater Sommersitz."),
    q("Wer ließ Sanssouci erbauen?", ["Friedrich Wilhelm I.", "Friedrich II.", "Maria Theresia", "Kant"], 1, "Nach den ersten Schlesischen Kriegen."),
    q("Was prägt die Anlage vor dem Schloss?", ["Nur ein Flughafen", "Weinbergterrassen und Park", "Nur Fabriken", "Nur ein Dom"], 1, "Gartenarchitektur."),
    q("Welche Sprache prägte den Hof Friedrichs II. stark?", ["Nur Latein", "Französisch", "Nur Russisch", "Nur Altnordisch"], 1, "Bildungssprache des 18. Jahrhunderts."),
    q("Zu welchem Parent-Thema gehört Sanssouci?", ["Westfälischer Friede", "Friedrich II. und Schlesien", "Kant allein", "Luther"], 1, "Vertiefung von Folge 4."),
  ],
  body: [
    "Schloss Sanssouci in Potsdam ließ Friedrich II. ab 1745 als Sommerresidenz erbauen.",
    "Der Name bedeutet „ohne Sorge“; Park und Weinbergterrassen gehören zum Bild des aufgeklärten Königs.",
  ],
};
