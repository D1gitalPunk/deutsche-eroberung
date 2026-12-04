import { q } from "@/data/helpers";

/** SEO long-form article: Heinrich III. und die Kirchenreform (Saison 02 / Folge 3) */
export const ARTICLE_HEINRICH_III = {
  id: "heinrich-iii",
  episode: "e02-3",
  parent: "salier-speyer",
  title: "Heinrich III. und die Kirchenreform",
  headline: "Sutri 1046: Heinrich III. setzt Päpste ab und fördert Reform",
  summary:
    "Heinrich III. ließ 1046 auf der Synode von Sutri drei rivalisierende Päpste absetzen und unterstützte reformorientierte Päpste aus dem Reich. Die geförderte Kirchenreform wandte sich bald gegen den Einfluss der Laien – auch des Kaisers.",
  seo: {
    title: "Heinrich III.: Synode von Sutri 1046 | Deutsche Eroberung",
    description:
      "Heinrich III. setzt 1046 in Sutri drei Päpste ab, fördert Reformpäpste – und die Kirchenreform wendet sich gegen den Laieneinfluss, auch den des Kaisers.",
    image: "/articles/heinrich-iii/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was tat Heinrich III. 1046 in Sutri?",
    text:
      "Auf der Synode von Sutri 1046 ließ Heinrich III. drei rivalisierende Päpste absetzen und unterstützte reformorientierte Päpste aus dem Reich. Die von ihm geförderte Kirchenreform wandte sich bald gegen den Einfluss von Laien auf die Kirche – einschließlich des Kaisers.",
  },
  takeaways: [
    "Heinrich III. ließ 1046 auf der Synode von Sutri drei rivalisierende Päpste absetzen.",
    "Er unterstützte reformorientierte Päpste aus dem Reich.",
    "Die Kirchenreform zielte auf Erneuerung der Kirche.",
    "Bald richtete sich die Reform gegen den Einfluss von Laien auf die Kirche.",
    "Damit geriet auch der Kaiser selbst in die Kritik – Vorstufe zum Investiturstreit.",
  ],
  glossary: [
    { term: "Synode von Sutri", text: "Kirchenversammlung 1046, auf der Heinrich III. drei rivalisierende Päpste absetzen ließ." },
    { term: "Kirchenreform", text: "Bewegung des 11. Jahrhunderts gegen Missstände; später gegen Laieninvestitur." },
    { term: "Laieneinfluss", text: "Einwirkung weltlicher Herren (auch des Kaisers) auf kirchliche Ämter." },
    { term: "Heinrich III.", text: "Salischer Kaiser; Höhepunkt königlicher Eingriffe in die Papstpolitik vor dem Investiturstreit." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "p",
      text: "Unter den [Saliern](/spiel/epoche/epoche-02/artikel/salier-speyer) erreicht die königliche Kirchenpolitik mit **Heinrich III.** einen Höhepunkt – und bereitet zugleich den Konflikt vor, der in [Canossa](/spiel/epoche/epoche-02/artikel/canossa) eskaliert.",
    },
    {
      type: "p",
      text: "Vertiefung zu Folge 3 der [Saison Heiliges Römisches Reich](/spiel/epoche/epoche-02).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Heinrich III." },
    {
      type: "table",
      caption: "Kernfakten",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Dynastie", "Salier"],
        ["Sutri", "1046: drei Päpste abgesetzt"],
        ["Politik", "Unterstützung von Reformpäpsten"],
        ["Wende", "Reform gegen Laieneinfluss"],
        ["Folge", "Konfliktpotential mit dem Kaisertum"],
      ],
    },
    { type: "h2", id: "sutri", text: "1046: Synode von Sutri" },
    {
      type: "p",
      text: "**1046** lässt Heinrich III. auf der **Synode von Sutri** **drei rivalisierende Päpste** absetzen. Er greift direkt in die Spitze der Kirche ein und setzt **Reformpäpste** ein.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Jahr **1046**, Ort **Sutri**, Aktion = **drei Päpste absetzen**.",
    },
    { type: "h2", id: "reform", text: "Reform aus dem Reich" },
    {
      type: "p",
      text: "Heinrich unterstützt **reformorientierte Päpste aus dem Reich**. Ziel: Erneuerung gegen Korruption, Ämterkauf und unklare Verhältnisse in Rom.",
    },
    {
      type: "p",
      text: "Boshof (2008) ordnet das in die salische Kaisergeschichte ein: Machtfülle des Herrschers – und unbeabsichtigte Langzeitfolgen.",
    },
    { type: "h2", id: "laien", text: "Gegen den Einfluss der Laien" },
    {
      type: "p",
      text: "Die geförderte **Kirchenreform** wandte sich bald gegen den **Einfluss von Laien auf die Kirche** – **auch des Kaisers**. Was als königliche Reformhilfe begann, wird zur Kritik an der Königsinvestitur.",
    },
    {
      type: "callout",
      title: "Ironie der Geschichte",
      text: "Heinrich III. stärkt Reformer, die später genau den kaiserlichen Zugriff auf Bischofsamter angreifen. Sutri 1046 ist damit Vorstufe zu Canossa 1077.",
    },
    { type: "h2", id: "folgen", text: "Vorstufe zum Investiturstreit" },
    {
      type: "p",
      text: "Unter Heinrich IV. und Gregor VII. explodiert der Konflikt. Wer Sutri versteht, versteht, warum der Investiturstreit nicht „plötzlich“ kommt.",
    },
    {
      type: "p",
      text: "Drei Punkte: Sutri 1046 – Reformpäpste – Reform gegen Laieneinfluss. Dann: Wissen beweisen.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Folge 4: Investiturstreit, Gang nach Canossa, Wormser Konkordat 1122.",
    },
  ],
  faq: [
    { q: "Was geschah 1046 in Sutri?", a: "Heinrich III. ließ drei rivalisierende Päpste absetzen." },
    { q: "Wen unterstützte Heinrich III.?", a: "Reformorientierte Päpste aus dem Reich." },
    { q: "Wogegen richtete sich die Reform bald?", a: "Gegen den Einfluss von Laien auf die Kirche – auch des Kaisers." },
    { q: "Zu welchem Parent-Artikel gehört dieser Text?", a: "Zu den Saliern und dem Speyerer Dom." },
  ],
  sources: [
    "Boshof, E.: Die Salier, 2008",
    "Deutsche Eroberung Lexikon: Saison 02 / Folge 3",
  ],
  questions: [
    q("Was geschah 1046 auf der Synode von Sutri?", ["Heinrich III. ließ drei Päpste absetzen", "Ein Kreuzzug wurde ausgerufen", "Die Ostkirche trennte sich", "Speyer wurde Bistum"], 0, "Heinrich setzte Reformpäpste ein."),
    q("Wogegen richtete sich die Kirchenreform bald?", ["Gegen Klöster", "Gegen den Einfluss von Laien auf die Kirche", "Gegen das Latein", "Gegen den Papst"], 1, "Auch gegen den Einfluss des Kaisers."),
    q("Wen unterstützte Heinrich III. nach Sutri?", ["Nur Wikinger", "Reformorientierte Päpste aus dem Reich", "Nur die Hanse", "Nur Byzanz"], 1, "Reform aus dem Reich."),
    q("In welchem Jahr fand die Synode von Sutri statt?", ["1024", "1046", "1077", "1122"], 1, "Unter Heinrich III."),
    q("Welcher Kaiser ließ 1046 Päpste absetzen?", ["Otto I.", "Heinrich III.", "Friedrich I.", "Heinrich IV."], 1, "Salier."),
    q("Warum ist Sutri eine Vorstufe zu Canossa?", ["Weil dort die Hanse gegründet wurde", "Weil die Reform später den Kaisereinfluss angriff", "Weil Speyer fiel", "Weil Burgund verloren ging"], 1, "Reform gegen Laieninvestitur."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Otto der Große", "Die Salier und Speyer", "Barbarossa", "Friedrich II."], 1, "Vertiefung von Folge 3."),
    q("Welchem Haus gehörte Heinrich III. an?", ["Ottonen", "Salier", "Staufer", "Welfen"], 1, "Nachfolger Konrads II."),
  ],
  body: [
    "Heinrich III. ließ 1046 auf der Synode von Sutri drei rivalisierende Päpste absetzen und unterstützte reformorientierte Päpste aus dem Reich.",
    "Die von ihm geförderte Kirchenreform wandte sich bald gegen den Einfluss der Laien – auch des Kaisers – auf die Kirche.",
  ],
};
