import { q } from "@/data/helpers";

/** SEO long-form article: Frühe Konzentrationslager (Saison 09 / Folge 2 Vertiefung) */
export const ARTICLE_KONZENTRATIONSLAGER_FRUEH = {
  id: "konzentrationslager-frueh",
  episode: "e09-2",
  parent: "diktatur-terror",
  title: "Frühe Konzentrationslager",
  headline: "Haftlager ab 1933 als Instrument der politischen Unterdrückung",
  summary:
    "Ab 1933 errichtete das NS-Regime Konzentrationslager zur Internierung politischer Gegner. Dachau wurde zum Modell; später wurde das Lagersystem ausgeweitet und verändert.",
  seo: {
    title: "Frühe Konzentrationslager ab 1933 | Deutsche Eroberung",
    description:
      "Konzentrationslager ab 1933 als Herrschaftsinstrument – faktische Kernfakten zu Dachau, Internierung und Terror ohne Gewaltdarstellung.",
    image: "/articles/konzentrationslager-frueh/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was waren die frühen Konzentrationslager?",
    text:
      "Ab 1933 entstanden Konzentrationslager zur Internierung politischer Gegner außerhalb der normalen Justiz. Dachau (März 1933) wurde zum Modelllager. Die Lager dienten Einschüchterung und Ausschaltung der Opposition; später wurde das System massiv ausgeweitet.",
  },
  takeaways: [
    "Erste Lager ab Frühjahr 1933.",
    "Dachau (März 1933) als Modelllager.",
    "Zunächst vor allem politische Gefangene.",
    "Haft außerhalb normaler Justizverfahren.",
    "Später Ausweitung und Veränderung des Systems.",
  ],
  glossary: [
    { term: "Konzentrationslager", text: "Haftlager des NS-Regimes; ab 1933 zunächst für politische Gegner." },
    { term: "Dachau", text: "Eines der ersten Konzentrationslager (März 1933); Modell für weitere Lager." },
    { term: "Schutzhaft", text: "NS-Begriff für willkürliche Haft ohne ordentliches Gerichtsverfahren." },
    { term: "SS", text: "Organisation, die später das Lagersystem zentral führte." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/konzentrationslager-frueh/hero.jpg",
      alt: "Frühe Konzentrationslager ab 1933: memorial, nicht grafisch",
      width: 1200,
      height: 675,
      caption: "Erinnerung an Unterdrückung – ohne Gewaltbilder.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Die **frühen Konzentrationslager** gehören zum Kern der NS-Diktatur. Diese Darstellung bleibt **faktisch und kritisch** – ohne grafische Gewalt.",
    },
    {
      type: "p",
      text: "Vertiefung zu [Diktatur & Terror](/spiel/epoche/epoche-09/artikel/diktatur-terror).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Benz, W.; Distel, B. (Hg.): Der Ort des Terrors (2005ff.)** und **Evans, R. J.: Das Dritte Reich, Bd. 1 (2004)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Frühjahr 1933** – **Dachau Modell** – **politische Gegner** – **Schutzhaft** – **SS** – **Vorlauf, nicht Holocaust**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Frühe Lager** ≠ **Vernichtungslager**. **Dachau 1933** ≠ Auschwitz. **Schutzhaft** ≠ ordentliches Gericht.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Frühe Konzentrationslager" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Beginn", "Frühjahr 1933"],
        ["Modelllager", "Dachau (März 1933)"],
        ["Erste Häftlinge", "Politische Gegner"],
        ["Charakter", "Haft außerhalb normaler Justiz"],
        ["Zweck", "Einschüchterung, Ausschaltung"],
        ["Später", "Ausweitung des Systems"],
      ],
    },
    {
      type: "figure",
      src: "/articles/konzentrationslager-frueh/steckbrief.jpg",
      alt: "Steckbrief frühe Konzentrationslager: Beginn und Zweck",
      width: 1200,
      height: 675,
      caption: "Fakten zur Unterdrückung – klar und nüchtern.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Wichtig: Die frühen Lager sind **nicht identisch** mit dem späteren Vernichtungssystem des Holocaust – aber sie sind dessen **historischer Vorlauf** und Teil derselben Diktatur.",
    },
    {
      type: "p",
      text: "Quiz: Ab wann Lager? → **Ab 1933**. Quiz: Modelllager? → **Dachau**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **ab 1933** · **Dachau** · **politische Gegner** · **Schutzhaft ohne Gericht**.",
    },
    {
      type: "p",
      text: "Gedenkstätten und Forschung halten die Geschichte der Lager fest – als Mahnung, nicht als Spektakel.",
    },
    { type: "h2", id: "dachau", text: "Dachau und das Modell" },
    {
      type: "figure",
      src: "/articles/konzentrationslager-frueh/dachau.jpg",
      alt: "Dachau als Modelllager: memorial Landschaft, nicht grafisch",
      width: 1200,
      height: 675,
      caption: "Dachau – Modell der Unterdrückung, Ort der Erinnerung.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Im **März 1933** entstand das Lager **Dachau**. Es wurde zum **Modell** für Organisation und Terror in weiteren Lagern. Die SS übernahm die Kontrolle.",
    },
    {
      type: "p",
      text: "Häftlinge waren zunächst vor allem **politische Gegner**. Die sogenannte „Schutzhaft“ ermöglichte Internierung **ohne ordentliches Gerichtsverfahren**.",
    },
    {
      type: "p",
      text: "Quiz: Wen zuerst? → **Politische Gegner**. Quiz: Was ermöglichte Schutzhaft? → **Haft ohne ordentliches Gerichtsverfahren**.",
    },
    {
      type: "p",
      text: "Quiz: Wer kontrollierte Dachau? → **Die SS**.",
    },
    {
      type: "callout",
      title: "Willkür",
      text: "Schutzhaft war kein normales Strafverfahren – sie war ein Instrument der Diktatur.",
    },
    {
      type: "p",
      text: "Weitere frühe Lager folgten. Die Logik blieb: Opposition entfernen, Gesellschaft einschüchtern.",
    },
    { type: "h2", id: "funktion", text: "Funktion in der Diktatur" },
    {
      type: "figure",
      src: "/articles/konzentrationslager-frueh/funktion.jpg",
      alt: "Funktion der frühen Lager: Einschüchterung und Ausschaltung der Opposition",
      width: 1200,
      height: 675,
      caption: "Drohung und Ausschaltung – Funktion der Lager.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Die Lager sollten Opposition **brechen** und die Gesellschaft **einschüchtern**. Schon die Existenz der Lager wirkte als Drohung.",
    },
    {
      type: "p",
      text: "In den folgenden Jahren wurde das Lagersystem **ausgeweitet**. Während des Krieges veränderte und radikalisierte sich der Charakter weiter – bis zum systematischen Völkermord (Folge 5).",
    },
    {
      type: "p",
      text: "Quiz: Wozu politisch? → **Einschüchterung und Ausschaltung der Opposition**. Quiz: Verhältnis zum Holocaust? → **Vorlauf derselben Diktatur, aber nicht dasselbe System**.",
    },
    {
      type: "callout",
      title: "Differenzierung",
      text: "Frühe KZ ≠ Vernichtungslager – aber dieselbe Diktatur, dieselbe Verantwortung.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Zurück zur Folge 2 und weiter zu Folge 3: **[Judenverfolgung bis 1939](/spiel/epoche/epoche-09/artikel/judenverfolgung-bis-1939)** – Entrechtung, Nürnberger Gesetze, Novemberpogrom.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **ab 1933** – **Dachau** – **Schutzhaft**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann entstanden die ersten Konzentrationslager?", a: "Ab Frühjahr 1933." },
    { q: "Welches Lager gilt als Modell?", a: "Dachau (März 1933)." },
    { q: "Wer waren die ersten Häftlinge vor allem?", a: "Politische Gegner des Regimes." },
    { q: "Was war „Schutzhaft“?", a: "Willkürliche Haft ohne ordentliches Gerichtsverfahren." },
  ],
  sources: [
    "Benz, W.; Distel, B. (Hg.): Der Ort des Terrors, 2005ff.",
    "Evans, R. J.: Das Dritte Reich, Bd. 1, 2004",
    "Deutsche Eroberung Lexikon: Saison 09 / Frühe Konzentrationslager",
  ],
  questions: [
    q("Ab wann gab es Konzentrationslager im NS-Staat?", ["1945", "Ab 1933", "1871", "1990"], 1, "Frühjahr 1933."),
    q("Welches Lager gilt als Modelllager?", ["Nur Versailles", "Dachau", "Nur die Hanse", "Nur Speyer 1030"], 1, "März 1933."),
    q("Wen inhaftierten die frühen Lager zuerst vor allem?", ["Nur Touristen", "Politische Gegner", "Nur Kaufleute der Hanse", "Nur Schulkinder"], 1, "Opposition."),
    q("Was ermöglichte die sogenannte Schutzhaft?", ["Nur Urlaub", "Haft ohne ordentliches Gerichtsverfahren", "Nur Kirchenbau", "Nur den Euro"], 1, "Willkür der Diktatur."),
    q("Wozu dienten die frühen Lager politisch?", ["Nur Tourismuswerbung", "Einschüchterung und Ausschaltung der Opposition", "Nur Flottenbau", "Nur Agrarreform"], 1, "Terror als Herrschaftsmittel."),
    q("Wer übernahm die Kontrolle über Dachau?", ["Nur der Reichstag 1848", "Die SS", "Nur der Wiener Kongress", "Nur die Hanse"], 1, "Lagerorganisation."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Nur Goldene Zwanziger", "Diktatur & Terror", "Nur Bandkeramik", "Nur 1815"], 1, "Vertiefung Folge 2."),
    q("Wie verhalten sich frühe Lager zum späteren Holocaust?", ["Identisch in jedem Detail", "Sie sind Vorlauf derselben Diktatur, aber nicht dasselbe System", "Ohne jeden Zusammenhang", "Nur Schulstoff ohne Geschichte"], 1, "Historische Differenzierung."),
  ],
  body: [
    "Ab 1933 entstanden Konzentrationslager zur Internierung politischer Gegner.",
    "Dachau wurde zum Modelllager; das System diente Einschüchterung und Unterdrückung.",
  ],
};
