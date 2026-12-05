import { q } from "@/data/helpers";

/** SEO long-form article: Goldene Zwanziger (Saison 08 / Folge 4) */
export const ARTICLE_GOLDENE_ZWANZIGER = {
  id: "goldene-zwanziger",
  episode: "e08-4",
  parent: null,
  title: "Goldene Zwanziger",
  headline: "Relative Stabilisierung, Kulturblüte und Stresemanns Außenpolitik",
  summary:
    "Nach 1923/24 erlebte die Weimarer Republik eine Phase relativer Stabilisierung: Wirtschaftserholung, kulturelle Blüte und Verständigungspolitik unter Gustav Stresemann – bei fortbestehenden Spannungen.",
  seo: {
    title: "Goldene Zwanziger Weimar | Deutsche Eroberung",
    description:
      "Stabilisierung, Kultur und Stresemann – Kernfakten zu den sogenannten Goldenen Zwanzigern der Weimarer Republik.",
    image: "/articles/goldene-zwanziger/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was waren die Goldenen Zwanziger?",
    text:
      "Als Goldene Zwanziger bezeichnet man die mittlere Weimarer Phase nach der Inflationskrise: relative wirtschaftliche Stabilisierung, kulturelle Modernität (u. a. Berlin) und außenpolitische Verständigung unter Gustav Stresemann. Die Stabilität blieb brüchig und endete mit der Weltwirtschaftskrise.",
  },
  takeaways: [
    "Relative Stabilisierung nach 1923/24.",
    "Gustav Stresemann prägte die Außenpolitik.",
    "Locarno 1925; Völkerbundbeitritt 1926.",
    "Kulturelle Blüte, besonders in Großstädten.",
    "Stabilität blieb abhängig und endete ab 1929.",
  ],
  glossary: [
    { term: "Goldene Zwanziger", text: "Bezeichnung für die mittlere, relativ stabile Weimarer Phase." },
    { term: "Gustav Stresemann", text: "Reichskanzler 1923, danach Außenminister; Verständigungspolitik." },
    { term: "Locarno", text: "Verträge 1925 zur Absicherung der Westgrenze und Annäherung an Frankreich." },
    { term: "Dawes-Plan", text: "1924; regelte Reparationen und erleichterte Kredite." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/goldene-zwanziger/hero.jpg",
      alt: "Goldene Zwanziger: relative Stabilisierung und Kulturblüte in Weimar",
      width: 1200,
      height: 675,
      caption: "Mittlere 1920er – Atempause, nicht Dauerzustand.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach Chaos und Inflation wirken die mittleren **1920er Jahre** wie eine Atempause: **relative Stabilisierung**, Kulturboom – und eine Politik der internationalen Verständigung.",
    },
    {
      type: "p",
      text: "Folge 4 der [Saison Weimarer Republik](/spiel/epoche/epoche-08).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Wright, J.: Gustav Stresemann (2002)** und **Winkler, H. A.: Weimar 1918–1933 (1993)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Dawes 1924** – **Stresemann** – **Locarno 1925** – **Völkerbund 1926** – **Berliner Kultur** – **Ende ab 1929**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: „Golden“ ≠ für alle. **1925 Locarno** ≠ **1929 Crash**. **Stresemann** ≠ Wilhelm II.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Goldene Zwanziger" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Phase", "etwa Mitte der 1920er Jahre"],
        ["Wirtschaft", "relative Erholung; Dawes-Plan 1924"],
        ["Außenpolitik", "Stresemann; Locarno 1925"],
        ["Völkerbund", "Beitritt 1926"],
        ["Kultur", "Blüte in Literatur, Film, Bauhaus u. a."],
        ["Grenze der Stabilität", "brüchig; endet mit Weltwirtschaftskrise"],
      ],
    },
    {
      type: "figure",
      src: "/articles/goldene-zwanziger/steckbrief.jpg",
      alt: "Steckbrief Goldene Zwanziger: Wirtschaft, Außenpolitik, Kultur",
      width: 1200,
      height: 675,
      caption: "Relative Erholung – und klare Grenzen des Begriffs.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der Begriff „golden“ gilt vor allem für Teile der städtischen Mittelschichten und die Kulturmetropolen – Armut und politische Feindschaft verschwanden nicht.",
    },
    {
      type: "p",
      text: "Quiz: Was meint „Goldene Zwanziger“? → **Relative Stabilisierung und Kulturblüte in den mittleren 1920ern**. Quiz: Außenpolitik? → **Gustav Stresemann**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **Dawes** · **Stresemann/Locarno/Völkerbund** · **Kultur Berlin** · **brüchig bis 1929**.",
    },
    {
      type: "p",
      text: "Rechts und links blieben organisiert. Die Atempause war real – und zeitlich begrenzt.",
    },
    { type: "h2", id: "stabilisierung", text: "Relative Stabilisierung" },
    {
      type: "figure",
      src: "/articles/goldene-zwanziger/stabilisierung.jpg",
      alt: "Relative Stabilisierung nach Dawes-Plan und Krediten",
      width: 1200,
      height: 675,
      caption: "Erholung mit Auslandskrediten – anfällig für Schocks.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach der Währungsstabilisierung und dem **Dawes-Plan 1924** flossen Kredite; Industrie und Städte erholten sich teilweise. Die parlamentarische Politik funktionierte zeitweise besser als in den Krisenjahren.",
    },
    {
      type: "p",
      text: "Zugleich blieb die Wirtschaft anfällig für externe Schocks – viele Kredite kamen aus dem Ausland, vor allem aus den USA.",
    },
    {
      type: "p",
      text: "Wohnungsbau, Konsum und neue Industrien (Elektro, Chemie) prägen das Bild der Erholung – ungleich verteilt zwischen Stadt und Land.",
    },
    {
      type: "p",
      text: "Quiz: Was erleichterte 1924 die Erholung? → **Der Dawes-Plan**. Quiz: Was blieb riskant? → **Abhängigkeit von Auslandskrediten**.",
    },
    {
      type: "callout",
      title: "Relative",
      text: "**Relativ** stabil heißt: besser als 1923 – nicht „krisenfrei für alle“.",
    },
    {
      type: "p",
      text: "Als die US-Kredite 1929 stockten, zeigte sich die Abhängigkeit sofort – Übergang zur nächsten Folge.",
    },
    { type: "h2", id: "stresemann", text: "Stresemann und Kultur" },
    {
      type: "figure",
      src: "/articles/goldene-zwanziger/stresemann.jpg",
      alt: "Stresemanns Verständigungspolitik und Weimarer Kulturblüte",
      width: 1200,
      height: 675,
      caption: "Locarno, Völkerbund – und moderne Kultur.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Gustav Stresemann** betrieb Verständigung mit den Westmächten: **Locarno 1925**, **Völkerbundbeitritt 1926**. 1926 erhielt er mit Aristide Briand den **Friedensnobelpreis**.",
    },
    {
      type: "p",
      text: "Kulturell waren die Jahre geprägt von Experimenten: **Bauhaus**, Film, Literatur, Kabarett – besonders in **Berlin**. Die Moderne polarisierte; Konservative und Rechte bekämpften sie oft scharf.",
    },
    {
      type: "p",
      text: "Stresemann starb 1929. Mit ihm verlor die Republik eine zentrale Figur der Verständigung – kurz vor dem globalen Einbruch.",
    },
    {
      type: "p",
      text: "Quiz: Locarno? → **1925**. Quiz: Völkerbund? → **1926**. Quiz: Kulturmetropole? → **Berlin**.",
    },
    {
      type: "p",
      text: "Quiz: Womit endete die relative Stabilität? → **Mit der Weltwirtschaftskrise ab 1929**.",
    },
    {
      type: "callout",
      title: "Zwei Seiten",
      text: "**Diplomatie + Kultur** der mittleren 1920er ≠ **Ende der Feindschaft** gegen die Republik.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Folge 5: **[Weltwirtschaftskrise](/spiel/epoche/epoche-08/artikel/weltwirtschaftskrise)** – Einbruch ab 1929 und Radikalisierung.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **Dawes/Kredite** – **Stresemann Locarno/Völkerbund** – **brüchig bis 1929**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wer war Gustav Stresemann?", a: "Reichskanzler 1923 und danach Außenminister; Symbolfigur der Verständigungspolitik." },
    { q: "Wann trat Deutschland dem Völkerbund bei?", a: "1926." },
    { q: "Was war Locarno 1925?", a: "Verträge zur Absicherung der Westgrenze und Annäherung an Frankreich." },
    { q: "Waren die Zwanziger für alle „golden“?", a: "Nein; der Begriff gilt vor allem relativ und ungleich." },
  ],
  sources: [
    "Wright, J.: Gustav Stresemann, 2002",
    "Winkler, H. A.: Weimar 1918–1933, 1993",
    "Deutsche Eroberung Lexikon: Saison 08 / Goldene Zwanziger",
  ],
  questions: [
    q("Was meint „Goldene Zwanziger“ hier?", ["Nur das Kaiserreich 1871", "Relative Stabilisierung und Kulturblüte in den mittleren 1920ern", "Nur 1933–1945", "Nur die Hyperinflation"], 1, "Mittlere Weimarer Phase."),
    q("Wer prägte die Außenpolitik dieser Phase besonders?", ["Nur Wilhelm II.", "Gustav Stresemann", "Nur Hitler als Außenminister 1924", "Nur Metternich"], 1, "Verständigungspolitik."),
    q("Wann war Locarno?", ["1918", "1925", "1933", "1945"], 1, "Westverträge."),
    q("Wann trat Deutschland dem Völkerbund bei?", ["1919 sofort ohne Krise", "1926", "1933", "1871"], 1, "Unter Stresemann."),
    q("Was erleichterte 1924 die wirtschaftliche Erholung mit?", ["Nur der Rheinbund", "Der Dawes-Plan", "Nur die Goldene Bulle", "Nur Karlsbad 1819"], 1, "Reparationen und Kredite."),
    q("Welche Stadt galt als Kulturmetropole der Zeit?", ["Nur Versailles allein", "Berlin", "Nur das mittelalterliche Aachen allein", "Nur Speyer 1030"], 1, "Moderne und Experimente."),
    q("Was blieb trotz Erholung riskant?", ["Nur Klosterbau", "Abhängigkeit von Auslandskrediten", "Nur die Hanseflotte", "Nur der Limes"], 1, "Anfälligkeit für Schocks."),
    q("Womit endete die relative Stabilität weitgehend?", ["Nur 1848", "Mit der Weltwirtschaftskrise ab 1929", "Nur mit 1871", "Nur mit dem Wiener Kongress"], 1, "Nächste Folge."),
  ],
  body: [
    "Nach 1923/24 stabilisierte sich die Republik relativ; Stresemann betrieb Verständigungspolitik.",
    "Kultur blühte, doch die Stabilität blieb brüchig und endete mit der Weltwirtschaftskrise.",
  ],
};
