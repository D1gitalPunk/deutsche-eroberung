import { q } from "@/data/helpers";

/** SEO long-form article: Der Gang nach Canossa (Saison 02 / Folge 4) */
export const ARTICLE_CANOSSA = {
  id: "canossa",
  episode: "e02-4",
  parent: null,
  title: "Der Gang nach Canossa (1077)",
  headline: "Canossa 1077: Investiturstreit, Bann und Buße im Schnee",
  summary:
    "Papst Gregor VII. bestritt die Laieninvestitur. Als Heinrich IV. ihn 1076 für abgesetzt erklärte, bannte der Papst den König. Im Januar 1077 erschien Heinrich als Büßer vor Canossa und wurde vom Bann gelöst.",
  seo: {
    title: "Canossa 1077: Heinrich IV. & Gregor VII. | Deutsche Eroberung",
    description:
      "Investiturstreit, Bann 1076, Gang nach Canossa im Januar 1077 bei Mathilde von Tuszien – warum „nach Canossa gehen“ zum Sprichwort wurde.",
    image: "/articles/canossa/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was war der Gang nach Canossa?",
    text:
      "Im Investiturstreit bannte Papst Gregor VII. 1076 König Heinrich IV. Im Januar 1077 erschien Heinrich als Büßer vor der Burg Canossa der Markgräfin Mathilde von Tuszien und wurde vom Bann gelöst. „Nach Canossa gehen“ wurde zum Sprichwort für demütigende Unterwerfung.",
  },
  takeaways: [
    "Im Investiturstreit ging es um die Einsetzung von Bischöfen (Investitur).",
    "Gregor VII. stritt mit Heinrich IV.; 1076 bannte er den König.",
    "Im Januar 1077 ging Heinrich nach Canossa.",
    "Die Burg gehörte Markgräfin Mathilde von Tuszien, einer Verbündeten Gregors.",
    "„Nach Canossa gehen“ bedeutet: sich demütigend unterwerfen.",
  ],
  glossary: [
    { term: "Investitur", text: "Einsetzung in ein Kirchenamt; Kernfrage: wer setzt Bischöfe ein?" },
    { term: "Gregor VII.", text: "Papst und entschiedener Kirchenreformer; Gegenspieler Heinrichs IV." },
    { term: "Canossa", text: "Burg der Markgräfin Mathilde; Schauplatz der Buße Heinrichs IV. im Januar 1077." },
    { term: "Bann", text: "Kirchlicher Ausschluss; löste Untertanen vom Treueid." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Was unter [Heinrich III.](/spiel/epoche/epoche-02/artikel/heinrich-iii) als Reform begann, wird unter **Heinrich IV.** und **Gregor VII.** zum Machtkampf: Wer setzt **Bischöfe** ein?",
    },
    {
      type: "p",
      text: "Folge 4 der [Saison Heiliges Römisches Reich](/spiel/epoche/epoche-02). Kompromiss später: [Wormser Konkordat](/spiel/epoche/epoche-02/artikel/wormser-konkordat) 1122.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Canossa" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Streit", "Investitur (Einsetzung von Bischöfen)"],
        ["Papst", "Gregor VII."],
        ["König", "Heinrich IV."],
        ["Bann", "1076"],
        ["Canossa", "Januar 1077"],
        ["Burgherrin", "Mathilde von Tuszien"],
      ],
    },
    { type: "h2", id: "investitur", text: "Worum ging es im Investiturstreit?" },
    {
      type: "p",
      text: "Papst **Gregor VII.** bestritt das Recht von **Laien**, Bischöfe einzusetzen (**Investitur**). Für die Reformer gehört das Amt der Kirche – nicht dem König.",
    },
    {
      type: "p",
      text: "Für den König sind Bischöfe seit den Ottonen Machtstützen. Wer die Einsetzung verliert, verliert ein Herrschaftsinstrument. Deshalb eskaliert der Streit.",
    },
    { type: "h2", id: "bann", text: "1076: Bann über Heinrich IV." },
    {
      type: "p",
      text: "Als Heinrich IV. Gregor **1076** für abgesetzt erklärt, **bannt** der Papst den König. Der Bann löst die Untertanen von ihrem Treueid – politische Sprengkraft.",
    },
    {
      type: "p",
      text: "Lampert von Hersfeld schildert die Krise in seinen Annalen. Weinfurter (2006) ordnet Canossa als europäischen Erinnerungsort ein.",
    },
    { type: "h2", id: "canossa", text: "Januar 1077: Buße vor der Burg" },
    {
      type: "p",
      text: "Im **Januar 1077** erscheint Heinrich als **Büßer** vor der Burg **Canossa** der Markgräfin **Mathilde von Tuszien** – einer Verbündeten Gregors VII. – und wird vom Bann gelöst.",
    },
    {
      type: "p",
      text: "Quiz: Jahr **1077**, Burgherrin = **Mathilde**, Papst = **Gregor VII.**",
    },
    {
      type: "callout",
      title: "Buße und Politik",
      text: "Die Lösung vom Bann war kein Ende des Streits – aber ein Symbol. Heinrich rettete kurzfristig seine Position; der Konflikt ging weiter bis 1122.",
    },
    { type: "h2", id: "sprichwort", text: "„Nach Canossa gehen“" },
    {
      type: "p",
      text: "„Nach Canossa gehen“ wurde zum **Sprichwort** für eine **demütigende Unterwerfung**. Bis heute trägt die Formulierung die Erinnerung an Buße im Schnee.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Der Streit endet erst 1122 mit dem Wormser Konkordat: Ring und Stab der Kirche, Zepter dem Kaiser für weltliche Rechte.",
    },
    {
      type: "p",
      text: "Drei Punkte: Investitur – Bann 1076 – Canossa 1077. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Worum ging es im Investiturstreit?", a: "Um die Einsetzung von Bischöfen." },
    { q: "Welcher Papst stritt mit Heinrich IV.?", a: "Gregor VII." },
    { q: "Wann ging Heinrich nach Canossa?", a: "Im Januar 1077." },
    { q: "Wem gehörte die Burg Canossa?", a: "Markgräfin Mathilde von Tuszien." },
    { q: "Was bedeutet „nach Canossa gehen“?", a: "Sich demütigend unterwerfen." },
  ],
  sources: [
    "Lampert von Hersfeld, Annalen",
    "Weinfurter, S.: Canossa, 2006",
    "Deutsche Eroberung Lexikon: Saison 02 / Folge 4",
  ],
  questions: [
    q("Worum ging es im Investiturstreit?", ["Um Steuern", "Um die Einsetzung von Bischöfen", "Um Kreuzzüge", "Um die Königswahl"], 1, "Investitur = Einsetzung in ein Kirchenamt."),
    q("Welcher Papst stritt mit Heinrich IV.?", ["Leo III.", "Gregor VII.", "Innozenz III.", "Calixt II."], 1, "Ein entschiedener Kirchenreformer."),
    q("Was tat der Papst 1076 gegen Heinrich IV.?", ["Er krönte ihn", "Er bannte ihn", "Er floh nach Deutschland", "Er schenkte ihm Land"], 1, "Der Bann löste die Untertanen von ihrem Treueid."),
    q("Wann ging Heinrich IV. nach Canossa?", ["1066", "1077", "1095", "1122"], 1, "Im Januar 1077."),
    q("Wem gehörte die Burg Canossa?", ["Dem Papst", "Markgräfin Mathilde von Tuszien", "Heinrich dem Löwen", "Dem König von Frankreich"], 1, "Sie war eine Verbündete Gregors VII."),
    q("Was bedeutet „nach Canossa gehen“?", ["Eine Pilgerreise", "Sich demütigend unterwerfen", "Einen Krieg beginnen", "Eine Burg erobern"], 1, "Bis heute ein Sprichwort."),
    q("Wer erschien 1077 als Büßer vor Canossa?", ["Otto I.", "Heinrich IV.", "Friedrich I.", "Konrad II."], 1, "Salierkönig im Investiturstreit."),
    q("Was ist Investitur?", ["Nur eine Steuer", "Die Einsetzung in ein Kirchenamt", "Nur ein Kreuzzug", "Nur eine Krönung in Aachen"], 1, "Kern des Streits."),
  ],
  body: [
    "Papst Gregor VII. bestritt das Recht von Laien, Bischöfe einzusetzen (Investitur). Als Heinrich IV. ihn 1076 für abgesetzt erklärte, bannte der Papst den König.",
    "Im Januar 1077 erschien Heinrich als Büßer vor der Burg Canossa der Markgräfin Mathilde und wurde vom Bann gelöst. „Nach Canossa gehen“ wurde zum Sprichwort für eine demütigende Unterwerfung.",
  ],
};
