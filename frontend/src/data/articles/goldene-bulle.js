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
    image: "/articles/goldene-bulle/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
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
      type: "figure",
      src: "/articles/goldene-bulle/hero.jpg",
      alt: "Goldene Bulle 1356: sieben Kurfürsten, Königswahl in Frankfurt und Krönung in Aachen",
      width: 1200,
      height: 675,
      caption: "1356 – Kurfürsten – Frankfurt und Aachen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Unter **[Karl IV.](/spiel/epoche/epoche-03/artikel/karl-iv)** erhält das Reich **1356** eine schriftliche Wahlordnung: die **Goldene Bulle**. Sie gilt als „Grundgesetz“ der Königswahl bis weit in die Frühe Neuzeit – nicht als Alltagsrecht jeder Gemeinde, sondern als Verfassungskern des Königtums.",
    },
    {
      type: "p",
      text: "Folge 2 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03), ergänzend zu Karls Residenzpolitik in Prag. Vorher endete mit [Rudolf I.](/spiel/epoche/epoche-03/artikel/rudolf) das Interregnum; die Bulle ordnet die *nächste* Phase: wer wählt, wo und wie.",
    },
    {
      type: "p",
      text: "Hergemöller (2006) und das Institut für Stadtgeschichte Frankfurt vertiefen Text und Überlieferung. Für Spiel und Schule zählen die stabilen Kernfakten aus dem Lexikon.",
    },
    {
      type: "p",
      text: "Merkspruch: **1356** – **sieben Kurfürsten** – **Frankfurt** wählt, **Aachen** krönt – Name vom **goldenen Siegel**.",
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
      text: "Quiz-Fallen: **1356** ≠ **1273** (Rudolf) ≠ **1348** (Universität Prag); die Bulle ist **kein** Hansevertrag und **kein** Westfälischer Friede.",
    },
    {
      type: "p",
      text: "Seit **2013** gehört die Urkunde zum **UNESCO-Weltdokumentenerbe**. Das Institut für Stadtgeschichte Frankfurt gehört zu den Orten der Überlieferungspflege.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: 1356 · sieben Kurfürsten · Frankfurt/Aachen · goldenes Siegel (bulla).",
    },
    { type: "h2", id: "kurfuersten", text: "Die sieben Kurfürsten" },
    {
      type: "figure",
      src: "/articles/goldene-bulle/kurfuersten.jpg",
      alt: "Die sieben Kurfürsten 1356: drei geistliche und vier weltliche Wähler des Königs",
      width: 1200,
      height: 675,
      caption: "Drei geistliche, vier weltliche Kurfürsten.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Es wählen **sieben** Kurfürsten: die Erzbischöfe von **Mainz**, **Köln** und **Trier** (geistlich) sowie der König von **Böhmen**, der **Pfalzgraf bei Rhein**, der Herzog von **Sachsen** und der Markgraf von **Brandenburg** (weltlich).",
    },
    {
      type: "p",
      text: "Gewählt wird mit **Mehrheit** – nicht Einstimmigkeit, nicht Volksabstimmung. Der König entsteht aus dem Ring der Kurfürsten; das Reich bleibt ein Wahlmonarchie-System.",
    },
    {
      type: "p",
      text: "Geistliche Kurfürsten sind **Metropoliten** ihrer Kirchenprovinz – im Quiz zählen **Mainz, Köln, Trier**, nicht jeder Bischof im Reich (z. B. nicht Bamberg oder Speyer als Kurfürsten 1356).",
    },
    {
      type: "p",
      text: "Der Herzog von **Bayern** gehört 1356 **nicht** dazu – Bayern erhält erst **1623** eine Kurwürde. Wer „alle großen Herzöge“ wählen lässt, verwechselt die geschlossene Liste der Bulle mit späterer Politik.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Anzahl = **sieben**, geistlich = **3**, weltlich = **4**, Bayern **nein**, Brandenburg **ja**.",
    },
    {
      type: "callout",
      title: "Nicht Kurfürst 1356",
      text: "Markgraf von Brandenburg = ja. Herzog von Bayern = nein (1356). Pfalz, Böhmen, Sachsen = ja.",
    },
    { type: "h2", id: "wahl-kroenung", text: "Frankfurt wählt, Aachen krönt" },
    {
      type: "figure",
      src: "/articles/goldene-bulle/wahl.jpg",
      alt: "Königswahl in Frankfurt und Krönung in Aachen laut Goldener Bulle",
      width: 1200,
      height: 675,
      caption: "Wahlakt und Krönung sind räumlich getrennt.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der König soll in **Frankfurt** gewählt und in **Aachen** gekrönt werden. Die Orte trennen Wahlakt und sakrale Krönung – merkwürdig fürs Quiz, klar für die Verfassungspraxis.",
    },
    {
      type: "p",
      text: "Frankfurt wird zum **fixen Wahlort** der Bulle – nicht Hamburg, nicht Nürnberg als vorgeschriebener Wahlplatz, nicht **Prag** als Lebenszentrum Karls IV. Die Bulle regelt das *Reichsverfahren*, nicht die Residenz des Kaisers.",
    },
    {
      type: "p",
      text: "**Aachen** bleibt der **Krönungsort** mit der Tradition Karls des Großen. Wer Wahl und Krönung verwechselt, verliert Punkte: erst wählen (Frankfurt), dann krönen (Aachen).",
    },
    {
      type: "p",
      text: "Nicht Rom als Wahlort der Bullen-Regel, nicht Speyer als Standard-Wahlstadt: **Frankfurt** und **Aachen** sind die Merksätze für diese Folge.",
    },
    {
      type: "p",
      text: "Quiz: Wahl = **Frankfurt**, Krönung = **Aachen** – beides gehört zusammen, Reihenfolge im Ablauf beachten.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "Prag = Residenz Karls IV. Frankfurt = Wahlort laut Goldener Bulle. Zwei Städte, zwei Funktionen.",
    },
    { type: "h2", id: "name-unesco", text: "Name und Weltdokumentenerbe" },
    {
      type: "figure",
      src: "/articles/goldene-bulle/siegel.jpg",
      alt: "Goldenes Siegel der Goldenen Bulle: lateinisch bulla",
      width: 1200,
      height: 675,
      caption: "Name von bulla = Siegel, nicht von goldenem Papier.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Den Namen hat die Urkunde vom **goldenen Siegel**. Lateinisch **bulla** heißt Siegel – nicht „goldenes Papier“ und nicht ein Kaiser namens Gold.",
    },
    {
      type: "p",
      text: "Die Bullen wurden in **Nürnberg** und **Metz** erlassen – zwei Festakte Karls IV., nicht „nur in Rom“ und nicht in Lübeck. Ort und Jahr **1356** gehören zum Standard-Merkblock.",
    },
    {
      type: "p",
      text: "Die Aufnahme ins UNESCO-Weltdokumentenerbe **2013** unterstreicht den Rang der Quelle für die europäische Verfassungsgeschichte. Das ist keine mittelalterliche Auszeichnung, sondern moderne Quellenbewertung.",
    },
    {
      type: "p",
      text: "Quiz: Name = **goldenes Siegel** / **bulla**; UNESCO = **2013** – nicht 1978 (Welterbe-Städte) als Antwort auf „Weltdokumentenerbe der Bulle“.",
    },
    {
      type: "callout",
      title: "Sprachliche Falle",
      text: "„Bulle“ im Schulbuch = Siegelurkunde. Nicht mit „Goldbarren“ oder „Stier“ assoziieren.",
    },
    { type: "h2", id: "quellen", text: "Wie wir das wissen" },
    {
      type: "p",
      text: "Vertiefend u. a. **Hergemöller, B.-U.: Die Goldene Bulle (2006)** und das **Institut für Stadtgeschichte Frankfurt**. Der Text des Gesetzes und die Siegelpraxis sind die Primärbasis.",
    },
    {
      type: "p",
      text: "Für Spiel und Schule: Jahr, Zahl der Kurfürsten, Orte Frankfurt/Aachen, Erlassung Nürnberg/Metz – ohne Spekulation über jeden späteren Wahlstreit hinaus dem Stub und den Quest-Fakten.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Als Nächstes: die [Hanse](/spiel/epoche/epoche-03/artikel/hanse) – Kaufleute und Städte im Norden. Karls Residenzpolitik bleibt unter [Karl IV. und Prag](/spiel/epoche/epoche-03/artikel/karl-iv).",
    },
    {
      type: "p",
      text: "Drei Punkte: **1356**; **sieben Kurfürsten**; **Frankfurt/Aachen** und **goldenes Siegel**. Dann: Wissen beweisen.",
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