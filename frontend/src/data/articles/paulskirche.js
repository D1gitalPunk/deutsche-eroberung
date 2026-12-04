import { q } from "@/data/helpers";

/** SEO long-form article: Paulskirche (Saison 06 / Folge 4 Vertiefung) */
export const ARTICLE_PAULSKIRCHE = {
  id: "paulskirche",
  episode: "e06-4",
  parent: "revolution-1848",
  title: "Paulskirche",
  headline: "Frankfurter Nationalversammlung 1848/49: Verfassung und Grundrechte",
  summary:
    "In der Frankfurter Paulskirche tagte 1848/49 die deutsche Nationalversammlung. Sie erarbeitete Grundrechte und eine Reichsverfassung, scheiterte aber an der Durchsetzung gegen die Fürstenmächte.",
  seo: {
    title: "Paulskirche 1848/49: Nationalversammlung | Deutsche Eroberung",
    description:
      "Paulskirche Frankfurt: Nationalversammlung 1848/49, Grundrechte, Reichsverfassung und Scheitern – Kernfakten.",
    image: "/articles/paulskirche/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was war die Paulskirchenversammlung?",
    text:
      "Die Frankfurter Nationalversammlung tagte ab Mai 1848 in der Paulskirche. Sie wollte ein deutsches Reich mit Verfassung und Grundrechten schaffen, verfügte aber nicht über die Macht, dies gegen Preußen und Österreich durchzusetzen.",
  },
  takeaways: [
    "Tagungsort: Paulskirche in Frankfurt am Main.",
    "Beginn der Nationalversammlung: Mai 1848.",
    "Arbeit an Grundrechten und Reichsverfassung.",
    "Streit kleindeutsch vs. großdeutsch.",
    "Scheitern 1849 trotz Verfassungsarbeit.",
  ],
  glossary: [
    { term: "Paulskirche", text: "Kirche in Frankfurt; Tagungsort der Nationalversammlung 1848/49." },
    { term: "Grundrechte", text: "Katalog individueller Freiheitsrechte in der Paulskirchenverfassung." },
    { term: "Reichsverfassung 1849", text: "Verfassungsentwurf der Nationalversammlung; nicht dauerhaft durchgesetzt." },
    { term: "Heinrich von Gagern", text: "Liberaler Politiker; Präsident der Nationalversammlung." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "In der **Paulskirche** zu **Frankfurt** versammelt sich 1848 zum ersten Mal ein gewähltes deutsches Nationalparlament – ein Meilenstein, der dennoch scheitert.",
    },
    {
      type: "p",
      text: "Vertiefung zur [Revolution 1848/49](/spiel/epoche/epoche-06/artikel/revolution-1848).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Paulskirche" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Ort", "Frankfurt am Main"],
        ["Beginn", "Mai 1848"],
        ["Gremium", "Deutsche Nationalversammlung"],
        ["Aufgaben", "Verfassung, Grundrechte, Reichsoberhaupt"],
        ["Konflikt", "kleindeutsch / großdeutsch"],
        ["Ende", "Scheitern 1849"],
      ],
    },
    {
      type: "p",
      text: "Abgeordnete kamen aus den Staaten des Deutschen Bundes; die Wahl war für damalige Verhältnisse fortschrittlich, aber nicht allgemein und gleich im heutigen Sinn.",
    },
    { type: "h2", id: "arbeit", text: "Grundrechte und Verfassung" },
    {
      type: "p",
      text: "Die Versammlung verabschiedete einen **Grundrechtskatalog** (u. a. Presse-, Meinungs- und Glaubensfreiheit) und arbeitete eine **Reichsverfassung** aus.",
    },
    {
      type: "p",
      text: "Geplant war ein erblicher Kaiser mit konstitutioneller Einbindung und einem Reichstag – ein Kompromiss zwischen Monarchie und Parlament.",
    },
    { type: "h2", id: "machtfrage", text: "Die Machtfrage" },
    {
      type: "p",
      text: "Ohne eigenes Heer und ohne gesicherte Verwaltung blieb die Paulskirche auf die Einzelstaaten angewiesen. **Österreich** und **Preußen** verfolgten eigene Interessen.",
    },
    {
      type: "p",
      text: "Die **kleindeutsche** Mehrheit wollte Preußen die Kaiserwürde antragen – und scheiterte an **Friedrich Wilhelm IV.**",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Die Paulskirche blieb Symbol für Freiheit und Einheit. Zurück zur [Revolution 1848/49](/spiel/epoche/epoche-06/artikel/revolution-1848).",
    },
  ],
  faq: [
    { q: "Wo tagte die Nationalversammlung?", a: "In der Paulskirche in Frankfurt am Main." },
    { q: "Wann begann sie?", a: "Im Mai 1848." },
    { q: "Was erarbeitete sie?", a: "Grundrechte und eine Reichsverfassung." },
    { q: "Warum scheiterte sie?", a: "Keine eigene Machtmittel; Ablehnung der Kaiserkrone durch Preußen 1849." },
  ],
  sources: [
    "Siemann, W.: Die deutsche Revolution von 1848/49, 1985",
    "Nipperdey, T.: Deutsche Geschichte 1800–1866, 1983",
    "Deutsche Eroberung Lexikon: Saison 06 / Paulskirche",
  ],
  questions: [
    q("Wo tagte die Frankfurter Nationalversammlung?", ["In Versailles", "In der Paulskirche", "In Sedan", "In Königsberg"], 1, "Frankfurt am Main."),
    q("Wann begann die Nationalversammlung?", ["1815", "Mai 1848", "1866", "1871"], 1, "Nach der Märzrevolution."),
    q("Was erarbeitete die Paulskirche u. a.?", ["Nur ein Heergesetz Napoleons", "Grundrechte und eine Reichsverfassung", "Nur den Rheinbund", "Nur die Goldene Bulle"], 1, "Liberal-nationale Verfassungsarbeit."),
    q("Welcher Konflikt prägte die Einigungsfrage?", ["Nur Hanse vs. Bund", "kleindeutsch vs. großdeutsch", "Nur Stadt vs. Land ohne Politik", "Nur Papst vs. Sultan"], 1, "Mit oder ohne Österreich."),
    q("Wem sollte die Kaiserwürde kleindeutsch angeboten werden?", ["Napoleon", "Dem König von Preußen", "Dem Papst", "Dem Zaren allein"], 1, "Friedrich Wilhelm IV."),
    q("Was fehlte der Paulskirche entscheidend?", ["Nur Bücher", "Eigene Macht über Heer und Verwaltung", "Nur eine Stadt", "Nur eine Flagge"], 1, "Abhängigkeit von den Fürsten."),
    q("Wann scheiterte das Verfassungsprojekt praktisch?", ["1806", "1849", "1813", "1701"], 1, "Ablehnung der Krone und Niederschlagung."),
    q("Zu welchem Parent-Thema gehört die Paulskirche?", ["Ende des Alten Reichs", "Revolution 1848/49", "Sanssouci", "Kant"], 1, "Vertiefung Folge 4."),
  ],
  body: [
    "Die Nationalversammlung tagte ab Mai 1848 in der Frankfurter Paulskirche.",
    "Sie erarbeitete Grundrechte und eine Verfassung, scheiterte aber 1849 an der Machtfrage.",
  ],
};
