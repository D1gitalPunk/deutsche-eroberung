import { q } from "@/data/helpers";

/** SEO long-form article: Zweiter Weltkrieg (Saison 09 / Folge 4) */
export const ARTICLE_ZWEITER_WELTKRIEG = {
  id: "zweiter-weltkrieg",
  episode: "e09-4",
  parent: null,
  title: "Zweiter Weltkrieg",
  headline: "Überfall auf Polen 1939 und Kriegsverlauf in Europa",
  summary:
    "Am 1. September 1939 überfiel das Deutsche Reich Polen – der Beginn des Zweiten Weltkriegs in Europa. Der Überblick folgt den Hauptphasen bis 1945 ohne Heldenrhetorik.",
  seo: {
    title: "Zweiter Weltkrieg in Europa | Deutsche Eroberung",
    description:
      "Überfall auf Polen 1939 und Überblick zum Kriegsverlauf in Europa – faktische, kritische Kernfakten.",
    image: "/articles/zweiter-weltkrieg/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wie begann und verlief der Zweite Weltkrieg in Europa?",
    text:
      "Am 1. September 1939 überfiel das Deutsche Reich Polen; Großbritannien und Frankreich erklärten Deutschland den Krieg. Bis 1941 eroberte die Wehrmacht große Teile Europas. Der Überfall auf die Sowjetunion 1941 und der Kriegseintritt der USA veränderten die Lage. Ab 1942/43 wendete sich das Blatt; 1945 kapitulierte Deutschland.",
  },
  takeaways: [
    "1. September 1939: Überfall auf Polen.",
    "Beginn des Zweiten Weltkriegs in Europa.",
    "1940/41: Expansion in West- und Osteuropa.",
    "1941: Überfall auf die Sowjetunion; später Krieg mit den USA.",
    "1945: Kapitulation Deutschlands.",
  ],
  glossary: [
    { term: "Überfall auf Polen", text: "Deutscher Angriff am 1. September 1939; Kriegsbeginn in Europa." },
    { term: "Achsenmächte", text: "Bündnis um Deutschland, Italien und Japan." },
    { term: "Anti-Hitler-Koalition", text: "Alliierte gegen die Achsenmächte, u. a. UK, UdSSR, USA." },
    { term: "Bedingungslose Kapitulation", text: "Ende der Kampfhandlungen Deutschlands im Mai 1945." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/zweiter-weltkrieg/hero.jpg",
      alt: "Zweiter Weltkrieg in Europa: kritischer Überblick ohne Glorifizierung",
      width: 1200,
      height: 675,
      caption: "Angriffskrieg – ohne Heldenrhetorik.",
      credit: "Illustration · Deutsche Eroberung · kritisch",
    },
    {
      type: "p",
      text: "Der **Zweite Weltkrieg** war der verheerendste Krieg der Geschichte. Diese Folge gibt einen **sachlichen Überblick** – ohne Kriegsverherrlichung.",
    },
    {
      type: "p",
      text: "Folge 4 der [Saison NS-Zeit & Zweiter Weltkrieg](/spiel/epoche/epoche-09).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Weinberg, G. L.: A World at Arms (1994)** und **Kershaw, I.: Das Ende (2011)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **1.9.1939 Polen** – **UK/Frankreich Krieg** – **1941 Sowjetunion** – **Wende 1942/43** – **Mai 1945 Kapitulation**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **1.9.1939** ≠ **30.1.1933**. **Angriffskrieg** ≠ Verteidigung. **Mai 1945** ≠ November 1918.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Zweiter Weltkrieg" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["1. Sept. 1939", "Überfall auf Polen"],
        ["Kriegsbeginn Europa", "1939"],
        ["1940", "Westfeldzug"],
        ["Juni 1941", "Überfall auf die Sowjetunion"],
        ["Wende", "ab 1942/43"],
        ["Mai 1945", "Kapitulation Deutschlands"],
      ],
    },
    {
      type: "figure",
      src: "/articles/zweiter-weltkrieg/steckbrief.jpg",
      alt: "Steckbrief Zweiter Weltkrieg: Phasen von 1939 bis 1945",
      width: 1200,
      height: 675,
      caption: "Phasen – ohne Glorifizierung.",
      credit: "Illustration · Deutsche Eroberung · kritisch",
    },
    {
      type: "p",
      text: "Der Krieg war von Anfang an mit **Besatzungsterror und Verbrechen** verbunden. Der Holocaust (Folge 5) gehört in diesen Zusammenhang.",
    },
    {
      type: "p",
      text: "Quiz: Wann Überfall auf Polen? → **1. September 1939**. Quiz: Was begann? → **Der Zweite Weltkrieg**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **1.9.1939** · **Angriffskrieg** · **1941 Ost** · **Mai 1945**.",
    },
    {
      type: "p",
      text: "Millionen Tote, Zerstörung und Verbrechen prägen die Bilanz – nicht „Ruhm“.",
    },
    { type: "h2", id: "beginn", text: "Überfall auf Polen und Kriegsbeginn" },
    {
      type: "figure",
      src: "/articles/zweiter-weltkrieg/beginn.jpg",
      alt: "Überfall auf Polen 1939: Beginn des Krieges in Europa, kritisch",
      width: 1200,
      height: 675,
      caption: "1. September 1939 – Angriff, nicht Verteidigung.",
      credit: "Illustration · Deutsche Eroberung · kritisch",
    },
    {
      type: "p",
      text: "Am **1. September 1939** griff die Wehrmacht **Polen** an. Kurz darauf erklärten **Großbritannien** und **Frankreich** Deutschland den Krieg. Der Zweite Weltkrieg in Europa hatte begonnen.",
    },
    {
      type: "p",
      text: "Der Angriff war **Angriffskrieg**, kein „Verteidigungskrieg“. Die NS-Führung hatte den Krieg geplant und vorbereitet.",
    },
    {
      type: "p",
      text: "Quiz: Wer erklärte Deutschland den Krieg? → **Großbritannien und Frankreich**. Quiz: Einordnung? → **Als Angriffskrieg**.",
    },
    {
      type: "callout",
      title: "Sprache",
      text: "**Überfall** und **Angriffskrieg** – keine Verharmlosung als „Feldzug“ ohne Verantwortung.",
    },
    {
      type: "p",
      text: "Parallel zum Westkrieg folgte die sowjetische Besetzung Ostpolens gemäß dem Hitler-Stalin-Pakt – Teil der Zerstörung Polens.",
    },
    { type: "h2", id: "verlauf", text: "Verlauf in Europa (Überblick)" },
    {
      type: "figure",
      src: "/articles/zweiter-weltkrieg/verlauf.jpg",
      alt: "Kriegsverlauf in Europa 1939–1945: Überblick ohne Glorifizierung",
      width: 1200,
      height: 675,
      caption: "Expansion, Wende, Kapitulation.",
      credit: "Illustration · Deutsche Eroberung · kritisch",
    },
    {
      type: "p",
      text: "**1940** folgte der Westfeldzug; Frankreich kapitulierte. **1941** überfiel Deutschland die **Sowjetunion**. Der Krieg weitete sich aus; die USA traten nach dem japanischen Angriff auf Pearl Harbor in den Krieg ein.",
    },
    {
      type: "p",
      text: "Ab **1942/43** wendete sich die Lage (u. a. Stalingrad, Nordafrika, später Normandie 1944). Im **Mai 1945** kapitulierte Deutschland bedingungslos. Millionen Menschen waren tot; Europa lag in Trümmern.",
    },
    {
      type: "p",
      text: "Quiz: Wann Überfall auf die Sowjetunion? → **Juni 1941**. Quiz: Ab wann Wende? → **Ab 1942/43**.",
    },
    {
      type: "p",
      text: "Quiz: Wann Kapitulation? → **Mai 1945**.",
    },
    {
      type: "callout",
      title: "Zusammenhang",
      text: "Krieg und Holocaust gehören zusammen – siehe Folge 5.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Folge 5 behandelt den **[Holocaust](/spiel/epoche/epoche-09/artikel/holocaust)** – den systematischen Völkermord an europäischen Jüdinnen und Juden sowie weitere Opfergruppen.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **1.9.1939** – **Angriffskrieg** – **Mai 1945**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann begann der Zweite Weltkrieg in Europa?", a: "Mit dem deutschen Überfall auf Polen am 1. September 1939." },
    { q: "Wer erklärte Deutschland den Krieg?", a: "Großbritannien und Frankreich." },
    { q: "Wann überfiel Deutschland die Sowjetunion?", a: "Im Juni 1941." },
    { q: "Wann kapitulierte Deutschland?", a: "Im Mai 1945." },
  ],
  sources: [
    "Weinberg, G. L.: A World at Arms, 1994",
    "Kershaw, I.: Das Ende, 2011",
    "Deutsche Eroberung Lexikon: Saison 09 / Zweiter Weltkrieg",
  ],
  questions: [
    q("Wann überfiel Deutschland Polen?", ["30. Januar 1933", "1. September 1939", "8. Mai 1945", "1918"], 1, "Kriegsbeginn in Europa."),
    q("Was begann damit in Europa?", ["Nur die Hanse", "Der Zweite Weltkrieg", "Nur der Wiener Kongress", "Nur 1848"], 1, "1939."),
    q("Wer erklärte Deutschland darauf den Krieg?", ["Nur die Schweiz allein", "Großbritannien und Frankreich", "Nur der Adel", "Nur die Hanse"], 1, "Alliierte Reaktion."),
    q("Wann überfiel Deutschland die Sowjetunion?", ["1918", "Juni 1941", "1871", "1990"], 1, "Ostkrieg."),
    q("Ab wann wendete sich die Kriegslage grob?", ["Sofort 1939 unbegrenzt", "Ab 1942/43", "Nur 1815", "Nur 1871"], 1, "Wendejahre."),
    q("Wann kapitulierte Deutschland?", ["1933", "Mai 1945", "1918 erneut", "1871"], 1, "Kriegsende in Europa."),
    q("Wie ist der Angriff auf Polen einzuordnen?", ["Als Verteidigungskrieg", "Als Angriffskrieg", "Als Schulausflug", "Als Hanseprivileg"], 1, "Kritische Bewertung."),
    q("Was gehört in denselben historischen Zusammenhang?", ["Nur Agrarreform", "Der Holocaust", "Nur die Goldene Bulle", "Nur der Euro"], 1, "Nächste Folge."),
  ],
  body: [
    "Am 1. September 1939 überfiel das Deutsche Reich Polen – Beginn des Zweiten Weltkriegs in Europa.",
    "Bis 1945 folgten Expansion, Wende und bedingungslose Kapitulation.",
  ],
};
