import { q } from "@/data/helpers";

/** SEO long-form article: Revolution 1848/49 (Saison 06 / Folge 4) */
export const ARTICLE_REVOLUTION_1848 = {
  id: "revolution-1848",
  episode: "e06-4",
  parent: null,
  title: "Revolution 1848/49",
  headline: "Märzrevolution, Paulskirche, Scheitern von Einheit und Freiheit",
  summary:
    "Im März 1848 erfasste die Revolution auch die deutschen Staaten. In der Frankfurter Paulskirche tagte die Nationalversammlung; sie scheiterte 1849 an Einheit und Freiheit. Die Fürsten setzten sich wieder durch.",
  seo: {
    title: "Revolution 1848/49: März & Paulskirche | Deutsche Eroberung",
    description:
      "Märzrevolution 1848, Frankfurter Nationalversammlung, Grundrechte und Scheitern von Einheit und Freiheit 1849 – Kernfakten.",
    image: "/articles/revolution-1848/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Warum scheiterte die Revolution 1848/49?",
    text:
      "Die Märzrevolution erzwang zunächst Zugeständnisse, doch die Frankfurter Nationalversammlung konnte weder Einheit noch dauerhafte Freiheit durchsetzen. Friedrich Wilhelm IV. lehnte 1849 die Kaiserkrone ab; Militär und Fürsten schlugen die Bewegung nieder.",
  },
  takeaways: [
    "Märzrevolution 1848 in den deutschen Staaten.",
    "Forderungen: Verfassung, Grundrechte, nationale Einheit.",
    "Nationalversammlung in der Frankfurter Paulskirche.",
    "1849: Ablehnung der Kaiserkrone durch Friedrich Wilhelm IV.",
    "Scheitern von Einheit und Freiheit; Restauration der Fürstenmacht.",
  ],
  glossary: [
    { term: "Märzrevolution", text: "Revolutionswelle ab März 1848 in den deutschen Staaten." },
    { term: "Paulskirche", text: "Tagungsort der Frankfurter Nationalversammlung 1848/49." },
    { term: "Nationalversammlung", text: "Gewähltes Parlament zur Verfassung eines deutschen Reichs." },
    { term: "Friedrich Wilhelm IV.", text: "Preußischer König; lehnte 1849 die Kaiserkrone ab." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "**1848** steht Europa in Flammen. Auch in Deutschland fordern Bürger **Freiheit**, **Verfassung** und einen **Nationalstaat**. Die Hoffnung heißt **Paulskirche** – und scheitert.",
    },
    {
      type: "p",
      text: "Folge 4 der [Saison Napoleon & Deutsche Einigung](/spiel/epoche/epoche-06). Vertiefung: [Paulskirche](/spiel/epoche/epoche-06/artikel/paulskirche).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Revolution 1848/49" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Beginn", "März 1848"],
        ["Parlament", "Frankfurter Nationalversammlung"],
        ["Ort", "Paulskirche"],
        ["Ziele", "Einheit, Freiheit, Verfassung"],
        ["Krise", "1849 Ablehnung der Kaiserkrone"],
        ["Ausgang", "Scheitern, Fürstenrestauration"],
      ],
    },
    {
      type: "p",
      text: "Auslöser lagen in sozialen Notlagen, politischer Unfreiheit und der europäischen Revolutionswelle (u. a. Frankreich Februar 1848).",
    },
    { type: "h2", id: "maerz", text: "Märzrevolution" },
    {
      type: "p",
      text: "Im **März 1848** kam es zu Protesten, Barrikadenkämpfen (u. a. Berlin) und Petitionen. Viele Fürsten bewilligten vorübergehend **Märzforderungen**: Pressefreiheit, Volksbewaffnung, Verfassungen, deutsche Nationalversammlung.",
    },
    {
      type: "p",
      text: "Schwarz-Rot-Gold wurde zum Symbol der Bewegung. Die Einheit blieb umstritten: **kleindeutsch** (ohne Österreich) oder **großdeutsch** (mit Österreich).",
    },
    { type: "h2", id: "paulskirche", text: "Paulskirche und Verfassung" },
    {
      type: "p",
      text: "Ab Mai **1848** tagte die Nationalversammlung in der [Paulskirche](/spiel/epoche/epoche-06/artikel/paulskirche). Sie erarbeitete Grundrechte und eine Reichsverfassung.",
    },
    {
      type: "p",
      text: "Ohne eigene Macht über Heer und Verwaltung blieb das Parlament abhängig vom Wohlwollen der Einzelstaaten – besonders Preußens und Österreichs.",
    },
    { type: "h2", id: "scheitern", text: "Scheitern 1849" },
    {
      type: "p",
      text: "**Friedrich Wilhelm IV.** von Preußen lehnte **1849** die ihm angetragene Kaiserkrone ab („aus der Gosse“). Die Verfassung konnte nicht durchgesetzt werden.",
    },
    {
      type: "p",
      text: "Militärische Niederschlagung (u. a. in Baden und der Pfalz) beendete die Revolution. Einheit und Freiheit blieben unerfüllt – bis zur Einigung „von oben“ unter Bismarck.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Folge 5: **Bismarcks Einigungskriege** 1864–1871 – der Weg zur kleindeutschen Reichsgründung.",
    },
  ],
  faq: [
    { q: "Wann begann die Märzrevolution?", a: "Im März 1848." },
    { q: "Wo tagte die Nationalversammlung?", a: "In der Frankfurter Paulskirche." },
    { q: "Wer lehnte die Kaiserkrone ab?", a: "Friedrich Wilhelm IV. von Preußen (1849)." },
    { q: "Was war das Ergebnis?", a: "Scheitern von Einheit und Freiheit; Restauration der Fürstenmacht." },
  ],
  sources: [
    "Nipperdey, T.: Deutsche Geschichte 1800–1866, 1983",
    "Siemann, W.: Die deutsche Revolution von 1848/49, 1985",
    "Deutsche Eroberung Lexikon: Saison 06 / Revolution 1848/49",
  ],
  questions: [
    q("Wann begann die Märzrevolution in Deutschland?", ["1815", "März 1848", "1866", "1871"], 1, "Teil der europäischen Revolutionswelle."),
    q("Wo tagte die Frankfurter Nationalversammlung?", ["Im Berliner Schloss", "In der Paulskirche", "In Versailles", "In Wien allein"], 1, "Frankfurt am Main."),
    q("Was forderten viele Revolutionäre?", ["Nur Rückkehr Napoleons", "Verfassung, Grundrechte und nationale Einheit", "Nur Abschaffung aller Schulen", "Nur Kolonien"], 1, "Einheit und Freiheit."),
    q("Wer lehnte 1849 die Kaiserkrone ab?", ["Metternich", "Friedrich Wilhelm IV.", "Napoleon III.", "Blücher"], 1, "König von Preußen."),
    q("Was bedeutet kleindeutsche Lösung?", ["Einheit mit Österreich", "Einheit ohne Österreich unter preußischer Führung", "Nur der Rheinbund", "Nur die Schweiz"], 1, "Später 1871 verwirklicht."),
    q("Wie endete die Revolution 1848/49 weitgehend?", ["Mit sofortiger Demokratie für immer", "Mit Scheitern und Fürstenrestauration", "Mit der EU", "Mit dem Rheinbund"], 1, "Militärische Niederschlagung."),
    q("Welches Farbsymbol prägte die Bewegung?", ["Nur Weiß-Blau", "Schwarz-Rot-Gold", "Nur Schwarz-Weiß", "Nur Grün"], 1, "Nationale Farben."),
    q("In welchem Jahr scheiterte die Kaiserwahl praktisch?", ["1815", "1849", "1864", "1806"], 1, "Ablehnung durch Friedrich Wilhelm IV."),
  ],
  body: [
    "Die Märzrevolution 1848 führte zur Frankfurter Nationalversammlung in der Paulskirche.",
    "1849 scheiterte das Projekt von Einheit und Freiheit; Friedrich Wilhelm IV. lehnte die Kaiserkrone ab.",
  ],
};
