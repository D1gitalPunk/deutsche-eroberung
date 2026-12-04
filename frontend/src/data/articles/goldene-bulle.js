import { q } from "@/data/helpers";

/** SEO long-form article: Die Goldene Bulle (Saison 03 / Folge 2) */
export const ARTICLE_GOLDENE_BULLE = {
  id: "goldene-bulle",
  episode: "e03-2",
  parent: null,
  title: "Die Goldene Bulle (1356)",
  headline: "Goldene Bulle 1356: Sieben Kurfürsten, Frankfurt und Aachen",
  summary:
    "Das 1356 in Nürnberg und Metz erlassene Gesetz legte fest: Sieben Kurfürsten wählen den König mit Mehrheit. Gewählt wurde in Frankfurt, gekrönt in Aachen. Seit 2013 gehört die Urkunde zum UNESCO-Weltdokumentenerbe.",
  seo: {
    title: "Goldene Bulle 1356: Kurfürsten & Königswahl | Deutsche Eroberung",
    description:
      "Die Goldene Bulle von 1356: sieben Kurfürsten, Wahl in Frankfurt, Krönung in Aachen, Name vom goldenen Siegel, UNESCO-Weltdokumentenerbe seit 2013.",
    image: "/articles/goldene-bulle/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was ist die Goldene Bulle?",
    text:
      "Die Goldene Bulle von 1356 ist das „Grundgesetz“ der spätmittelalterlichen Königswahl im Reich. Sieben Kurfürsten wählen den König mit Mehrheit; Wahlort ist Frankfurt, Krönungsort Aachen. Den Namen trägt die Urkunde vom goldenen Siegel.",
  },
  takeaways: [
    "1356 in Nürnberg und Metz erlassen.",
    "Sieben Kurfürsten wählen den König mit Mehrheit.",
    "Drei geistliche: Mainz, Köln, Trier; vier weltliche: Böhmen, Pfalz, Sachsen, Brandenburg.",
    "Wahl in Frankfurt, Krönung in Aachen.",
    "Name vom goldenen Siegel; seit 2013 UNESCO-Weltdokumentenerbe.",
  ],
  glossary: [
    { term: "Kurfürst", text: "Fürst mit dem Recht, den römisch-deutschen König zu wählen." },
    { term: "Bulla", text: "Lateinisch für Siegel; daher „Goldene Bulle“ vom goldenen Siegel." },
    { term: "Frankfurt", text: "Vorgesehener Wahlort des Königs laut Goldener Bulle." },
    { term: "Aachen", text: "Vorgesehener Krönungsort." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Unter **Karl IV.** erhält das Reich 1356 eine schriftliche Wahlordnung: die **Goldene Bulle**. Sie gilt als „Grundgesetz“ der Königswahl bis weit in die Frühe Neuzeit.",
    },
    {
      type: "p",
      text: "Folge 2 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03), ergänzend zu [Karl IV. und Prag](/spiel/epoche/epoche-03/artikel/karl-iv).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Goldene Bulle" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Jahr", "1356"],
        ["Orte der Erlassung", "Nürnberg und Metz"],
        ["Wähler", "Sieben Kurfürsten (Mehrheit)"],
        ["Wahlort", "Frankfurt"],
        ["Krönungsort", "Aachen"],
        ["Name", "Vom goldenen Siegel (bulla)"],
      ],
    },
    {
      type: "p",
      text: "Seit **2013** gehört die Urkunde zum **UNESCO-Weltdokumentenerbe**. Das Institut für Stadtgeschichte Frankfurt gehört zu den Orten der Überlieferungspflege.",
    },
    { type: "h2", id: "kurfuersten", text: "Die sieben Kurfürsten" },
    {
      type: "p",
      text: "Es wählen **sieben** Kurfürsten: die Erzbischöfe von **Mainz**, **Köln** und **Trier** (geistlich) sowie der König von **Böhmen**, der **Pfalzgraf bei Rhein**, der Herzog von **Sachsen** und der Markgraf von **Brandenburg** (weltlich).",
    },
    {
      type: "p",
      text: "Gewählt wird mit **Mehrheit**. Der Herzog von **Bayern** gehört 1356 **nicht** dazu – Bayern erhält erst 1623 eine Kurwürde.",
    },
    {
      type: "callout",
      title: "Nicht Kurfürst 1356",
      text: "Markgraf von Brandenburg = ja. Herzog von Bayern = nein (1356). Pfalz, Böhmen, Sachsen = ja.",
    },
    { type: "h2", id: "wahl-kroenung", text: "Frankfurt wählt, Aachen krönt" },
    {
      type: "p",
      text: "Der König soll in **Frankfurt** gewählt und in **Aachen** gekrönt werden. Die Orte trennen Wahlakt und sakrale Krönung – merkwürdig fürs Quiz, klar für die Verfassungspraxis.",
    },
    {
      type: "p",
      text: "Nicht Rom als Wahlort, nicht Prag als vorgeschriebener Wahlplatz der Bulle: **Frankfurt** und **Aachen** sind die Merksätze.",
    },
    { type: "h2", id: "name-unesco", text: "Name und Weltdokumentenerbe" },
    {
      type: "p",
      text: "Den Namen hat die Urkunde vom **goldenen Siegel**. Lateinisch **bulla** heißt Siegel – nicht „goldenes Papier“ und nicht ein Kaiser namens Gold.",
    },
    {
      type: "p",
      text: "Die Aufnahme ins UNESCO-Weltdokumentenerbe **2013** unterstreicht den Rang der Quelle für die europäische Verfassungsgeschichte.",
    },
    { type: "h2", id: "quellen", text: "Wie wir das wissen" },
    {
      type: "p",
      text: "Vertiefend u. a. **Hergemöller, B.-U.: Die Goldene Bulle (2006)** und das **Institut für Stadtgeschichte Frankfurt**. Der Text des Gesetzes und die Siegelpraxis sind die Primärbasis.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Als Nächstes: die [Hanse](/spiel/epoche/epoche-03/artikel/hanse) – Kaufleute und Städte im Norden. Karls Residenzpolitik bleibt unter [Karl IV. und Prag](/spiel/epoche/epoche-03/artikel/karl-iv).",
    },
    {
      type: "p",
      text: "Drei Punkte: 1356; sieben Kurfürsten; Frankfurt/Aachen und goldenes Siegel. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann wurde die Goldene Bulle erlassen?", a: "1356 in Nürnberg und Metz." },
    { q: "Wie viele Kurfürsten wählten den König?", a: "Sieben – drei geistliche und vier weltliche." },
    { q: "Wo sollte der König gewählt werden?", a: "In Frankfurt; gekrönt wurde in Aachen." },
    { q: "Woher hat die Goldene Bulle ihren Namen?", a: "Vom goldenen Siegel (lateinisch bulla)." },
    { q: "Welcher Fürst gehörte 1356 nicht zu den Kurfürsten?", a: "Der Herzog von Bayern." },
  ],
  sources: [
    "Hergemöller, B.-U.: Die Goldene Bulle, 2006",
    "Institut für Stadtgeschichte Frankfurt",
    "Deutsche Eroberung Lexikon: Saison 03 / Folge 2",
  ],
  questions: [
    q("Wann wurde die Goldene Bulle erlassen?", ["1273", "1356", "1415", "1495"], 1, "In Nürnberg und Metz."),
    q("Wie viele Kurfürsten wählten den König?", ["Drei", "Fünf", "Sieben", "Zwölf"], 2, "Drei geistliche und vier weltliche."),
    q("Welcher war ein geistlicher Kurfürst?", ["Der Erzbischof von Mainz", "Der Bischof von Bamberg", "Der Abt von Fulda", "Der Bischof von Speyer"], 0, "Dazu Köln und Trier."),
    q("Welcher Fürst gehörte NICHT zu den Kurfürsten von 1356?", ["Markgraf von Brandenburg", "Herzog von Bayern", "Pfalzgraf bei Rhein", "König von Böhmen"], 1, "Bayern erhielt erst 1623 eine Kurwürde."),
    q("Wo sollte der König gewählt werden?", ["Aachen", "Rom", "Frankfurt", "Prag"], 2, "Gekrönt wurde in Aachen."),
    q("Woher hat die Goldene Bulle ihren Namen?", ["Vom goldenen Papier", "Vom goldenen Siegel", "Vom Preis", "Vom Kaiser Gold"], 1, "Lateinisch bulla = Siegel."),
    q("Wo wurde die Goldene Bulle 1356 erlassen?", ["Nur in Rom", "In Nürnberg und Metz", "Nur in Prag", "In Lübeck"], 1, "Zwei Erlassungsorte."),
    q("Seit wann gehört sie zum UNESCO-Weltdokumentenerbe?", ["1978", "2001", "2013", "2023"], 2, "Weltdokumentenerbe."),
  ],
  body: [
    "Das 1356 in Nürnberg und Metz erlassene Gesetz legte fest: Sieben Kurfürsten wählen den König mit Mehrheit – die Erzbischöfe von Mainz, Köln und Trier, der König von Böhmen, der Pfalzgraf bei Rhein, der Herzog von Sachsen und der Markgraf von Brandenburg.",
    "Gewählt wurde in Frankfurt, gekrönt in Aachen. Ihren Namen hat die Urkunde vom goldenen Siegel. Seit 2013 gehört sie zum UNESCO-Weltdokumentenerbe.",
  ],
};
