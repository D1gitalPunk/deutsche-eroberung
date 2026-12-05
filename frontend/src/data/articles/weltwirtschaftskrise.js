import { q } from "@/data/helpers";

/** SEO long-form article: Weltwirtschaftskrise (Saison 08 / Folge 5) */
export const ARTICLE_WELTWIRTSCHAFTSKRISE = {
  id: "weltwirtschaftskrise",
  episode: "e08-5",
  parent: null,
  title: "Weltwirtschaftskrise",
  headline: "Crash 1929, Massenarbeitslosigkeit und politische Radikalisierung",
  summary:
    "Ab 1929 traf die Weltwirtschaftskrise Deutschland hart: Produktion brach ein, die Arbeitslosigkeit stieg massiv. Extreme Parteien gewannen; die parlamentarische Demokratie geriet unter Druck.",
  seo: {
    title: "Weltwirtschaftskrise in Deutschland | Deutsche Eroberung",
    description:
      "1929ff: Massenarbeitslosigkeit und Radikalisierung in der Weimarer Republik – Kernfakten zur Weltwirtschaftskrise.",
    image: "/articles/weltwirtschaftskrise/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wie wirkte die Weltwirtschaftskrise auf Deutschland?",
    text:
      "Nach dem Börsencrash in den USA 1929 brachen Kredite und Exportmärkte weg. In Deutschland stieg die Arbeitslosigkeit bis Anfang der 1930er Jahre auf über sechs Millionen. Not und Angst förderten die Radikalisierung – besonders den Aufstieg der NSDAP.",
  },
  takeaways: [
    "Auslöser international: Börsencrash 1929 (USA).",
    "Deutschland stark betroffen wegen Export und Auslandskrediten.",
    "Massenarbeitslosigkeit: über 6 Millionen Anfang der 1930er.",
    "Politische Radikalisierung: NSDAP und KPD gewannen.",
    "Parlamentarische Mehrheiten wurden schwieriger.",
  ],
  glossary: [
    { term: "Weltwirtschaftskrise", text: "Globale Wirtschaftskrise ab 1929 mit Produktions- und Beschäftigungseinbruch." },
    { term: "Massenarbeitslosigkeit", text: "Sehr hohe Arbeitslosenzahl; in Deutschland Anfang der 1930er extrem." },
    { term: "NSDAP", text: "Nationalsozialistische Deutsche Arbeiterpartei; rechtsextreme Partei Hitlers." },
    { term: "KPD", text: "Kommunistische Partei Deutschlands; linksextreme Opposition zur Republik." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/weltwirtschaftskrise/hero.jpg",
      alt: "Weltwirtschaftskrise in Deutschland: Massenarbeitslosigkeit ab 1929",
      width: 1200,
      height: 675,
      caption: "Ab 1929 – relative Stabilität bricht zusammen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Ab **1929** endet die relative Stabilität. Die **Weltwirtschaftskrise** trifft Deutschland mit voller Wucht – wirtschaftlich und politisch.",
    },
    {
      type: "p",
      text: "Folge 5 der [Saison Weimarer Republik](/spiel/epoche/epoche-08).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Winkler, H. A.: Weimar 1918–1933 (1993)** und weiterführend Tooze (Kontext).",
    },
    {
      type: "p",
      text: "Merkspruch: **Crash 1929** – **Kredite/Export weg** – **über 6 Mio. Arbeitslose** – **NSDAP und KPD** – **Mitte unter Druck**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **1929** ≠ **1923** (Hyperinflation). **Über 6 Millionen** ≠ „nur hunderttausend“. Krise erklärt 1933 mit – nicht allein.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Weltwirtschaftskrise" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Beginn international", "1929 (Börsencrash USA)"],
        ["Wirkung DE", "Produktionseinbruch, Kreditstopp"],
        ["Arbeitslosigkeit", "über 6 Millionen Anfang der 1930er"],
        ["Politik", "Radikalisierung, Stimmengewinne der Extreme"],
        ["NSDAP", "starkes Wachstum nach 1930"],
        ["Demokratie", "unter massivem Druck"],
      ],
    },
    {
      type: "figure",
      src: "/articles/weltwirtschaftskrise/steckbrief.jpg",
      alt: "Steckbrief Weltwirtschaftskrise: Crash, Arbeitslosigkeit, Radikalisierung",
      width: 1200,
      height: 675,
      caption: "Globaler Schock – deutsche Verwundbarkeit.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die Krise war global, traf aber ein ohnehin politisch gespaltenes und kreditabhängiges Deutschland besonders hart.",
    },
    {
      type: "p",
      text: "Quiz: Beginn international? → **1929**. Quiz: Arbeitslosigkeit Anfang 1930er? → **Über 6 Millionen**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Drei Merker: **1929** · **Export/Kredite** · **Radikalisierung (NSDAP/KPD)**.",
    },
    {
      type: "p",
      text: "Brüning und andere setzten auf Deflation und Sparpolitik – umstritten und sozial hart. Die Not blieb.",
    },
    { type: "h2", id: "wirtschaft", text: "Wirtschaftlicher Einbruch" },
    {
      type: "figure",
      src: "/articles/weltwirtschaftskrise/wirtschaft.jpg",
      alt: "Wirtschaftlicher Einbruch und Massenarbeitslosigkeit in Deutschland",
      width: 1200,
      height: 675,
      caption: "Fabriken zu – Schlangen vor den Ämtern.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach dem **Börsencrash 1929** zogen Gläubiger Kapital ab. Exporte sanken; Fabriken schlossen oder drosselten. **Arbeitslosigkeit** und Armut stiegen dramatisch.",
    },
    {
      type: "p",
      text: "Anfang der **1930er Jahre** zählte man in Deutschland **über sechs Millionen** Arbeitslose. Sozialsysteme und Kommunen gerieten unter enormen Druck.",
    },
    {
      type: "p",
      text: "Bankenkrisen und Konkurse verstärkten den Abwärtstrend. Wer Arbeit verlor, verlor oft auch politische Hoffnung auf die Republik.",
    },
    {
      type: "p",
      text: "Quiz: Warum Deutschland besonders verwundbar? → **Exportabhängigkeit und Auslandskredite**. Quiz: Parlamentarisch schwieriger? → **Stabile Mehrheiten**.",
    },
    {
      type: "callout",
      title: "Zahl merken",
      text: "**Über 6 Millionen** Arbeitslose – klassische Quizgröße für Anfang der 1930er.",
    },
    {
      type: "p",
      text: "Die Goldenen Zwanziger hatten auf Kredit und Export gebaut; beides brach weg. Die Struktur der Erholung war die Struktur der Krise.",
    },
    { type: "h2", id: "radikalisierung", text: "Politische Radikalisierung" },
    {
      type: "figure",
      src: "/articles/weltwirtschaftskrise/radikalisierung.jpg",
      alt: "Politische Radikalisierung: Extreme gewinnen, Mitte unter Druck",
      width: 1200,
      height: 675,
      caption: "NSDAP und KPD – Demokratie unter Beschuss.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Not und Angst verstärkten den Zulauf zu **extremen Parteien**. Die **NSDAP** wuchs nach 1930 enorm; auch die **KPD** gewann. Die politische Mitte schrumpfte.",
    },
    {
      type: "p",
      text: "Stabile parlamentarische Mehrheiten wurden seltener. Die Krise bereitete den Boden für **Präsidialkabinette** und schließlich die Machtübertragung an Hitler 1933.",
    },
    {
      type: "p",
      text: "Straßenkämpfe, SA und politische Gewalt nahmen zu. Die Republik wirkte vielen als handlungsunfähig – ein gefährliches Narrativ.",
    },
    {
      type: "p",
      text: "Quiz: Partei nach 1930 stark? → **NSDAP**. Quiz: Linksextrem ebenfalls? → **KPD**. Quiz: Mitte? → **Unter Druck / schrumpfte relativ**.",
    },
    {
      type: "p",
      text: "Quiz: Wohin politisch weiter? → **Zu Präsidialkabinetten und 1933**.",
    },
    {
      type: "callout",
      title: "Keine Automatik",
      text: "Krise **begünstigt** Radikalisierung – **1933** bleibt eine politische Entscheidung (Folge 6).",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Folge 6: **[Zerstörung der Demokratie](/spiel/epoche/epoche-08/artikel/zerstoerung-demokratie)** – Präsidialkabinette und 30. Januar 1933.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **1929** – **über 6 Mio.** – **NSDAP/KPD**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann begann die Weltwirtschaftskrise?", a: "International 1929 mit dem Börsencrash in den USA." },
    { q: "Wie hoch war die Arbeitslosigkeit Anfang der 1930er?", a: "Über sechs Millionen in Deutschland." },
    { q: "Welche Parteien radikalisierten die Politik mit?", a: "Besonders NSDAP und KPD gewannen an Stimmen." },
    { q: "Warum war Deutschland besonders betroffen?", a: "Wegen Exportabhängigkeit und Auslandskrediten." },
  ],
  sources: [
    "Tooze, A.: The Wages of Destruction, 2006 (Kontext)",
    "Winkler, H. A.: Weimar 1918–1933, 1993",
    "Deutsche Eroberung Lexikon: Saison 08 / Weltwirtschaftskrise",
  ],
  questions: [
    q("Wann begann die Weltwirtschaftskrise international?", ["1918", "1929", "1871", "1945"], 1, "Börsencrash in den USA."),
    q("Wie hoch lag die Arbeitslosigkeit Anfang der 1930er ungefähr?", ["Unter 100.000", "Über 6 Millionen", "Genau 500", "Null"], 1, "Massenarbeitslosigkeit."),
    q("Welche Partei wuchs nach 1930 besonders stark?", ["Nur das Zentrum 1871", "Die NSDAP", "Nur die Hansepartei", "Nur die SPD ohne Wandel"], 1, "Rechtsextreme Radikalisierung."),
    q("Welche linksextreme Partei gewann ebenfalls?", ["Nur die DNVP allein", "Die KPD", "Nur der Adel ohne Partei", "Nur die Flottenliga"], 1, "Politische Extreme."),
    q("Warum war Deutschland besonders verwundbar?", ["Nur wegen Klosterbau", "Exportabhängigkeit und Auslandskredite", "Nur wegen der Hanse 1367", "Nur wegen 1848"], 1, "Wirtschaftsstruktur."),
    q("Was geschah mit der politischen Mitte?", ["Sie wuchs unbegrenzt", "Sie geriet unter Druck / schrumpfte relativ", "Sie gründete nur den Rheinbund", "Sie verschwand 1815"], 1, "Radikalisierung."),
    q("Was wurde parlamentarisch schwieriger?", ["Nur Schulferien", "Stabile Mehrheiten", "Nur Kirchenbau", "Nur Kolonialämter"], 1, "Krise der Demokratie."),
    q("Wohin führte die Entwicklung politisch weiter?", ["Sofort zur EU 1929", "Zu Präsidialkabinetten und 1933", "Nur zum Wiener Kongress", "Nur zur Reichsgründung 1871"], 1, "Nächste Folge."),
  ],
  body: [
    "Ab 1929 brach die Wirtschaft ein; die Arbeitslosigkeit stieg auf über sechs Millionen.",
    "Politische Extreme gewannen; die Demokratie geriet unter massiven Druck.",
  ],
};
