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
    image: "/articles/heinrich-iii/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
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
    { term: "Reformpäpste", text: "Von Heinrich unterstützte reformorientierte Päpste aus dem Reich." },
    { term: "Investiturstreit", text: "Späterer Konflikt um Bischofseinsetzung – Folge der Reformdynamik nach Sutri." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/heinrich-iii/hero.jpg",
      alt: "Kaiser Heinrich III. mit Bischöfen und päpstlichen Gesandten",
      width: 1200,
      height: 675,
      caption: "Sutri 1046: Höhepunkt königlicher Papstpolitik – und Vorstufe zum Konflikt.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Unter den [Saliern](/spiel/epoche/epoche-02/artikel/salier-speyer) erreicht die königliche Kirchenpolitik mit **Heinrich III.** einen Höhepunkt – und bereitet zugleich den Konflikt vor, der in [Canossa](/spiel/epoche/epoche-02/artikel/canossa) eskaliert.",
    },
    {
      type: "p",
      text: "Vertiefung zu Folge 3 der [Saison Heiliges Römisches Reich](/spiel/epoche/epoche-02).",
    },
    {
      type: "p",
      text: "Merkspruch: **1046 Sutri** – drei Päpste absetzen – Reformpäpste – Reform **gegen Laieneinfluss**.",
    },
    {
      type: "p",
      text: "Heinrich III. ist Salier und Nachfolger der Speyer-Politik. Sein Eingriff in Rom wirkt stark – und entfaltet unbeabsichtigte Langzeitfolgen.",
    },
    {
      type: "p",
      text: "Wer nur Sutri lernt und die Wendung gegen den Laieneinfluss vergisst, kennt die Macht – nicht die Ironie der Reform.",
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
        ["Parent", "Salier und Speyer"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: Heinrich III. ≠ Heinrich IV. (Canossa); Sutri **1046** ≠ Canossa **1077**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Drei Säulen: Sutri 1046 · Reformpäpste aus dem Reich · Reform wendet sich gegen Laieneinfluss.",
    },
    { type: "h2", id: "sutri", text: "1046: Synode von Sutri" },
    {
      type: "figure",
      src: "/articles/heinrich-iii/sutri.jpg",
      alt: "Synode von Sutri 1046: Heinrich III. setzt drei rivalisierende Päpste ab",
      width: 1200,
      height: 675,
      caption: "1046 Sutri: drei rivalisierende Päpste abgesetzt.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**1046** lässt Heinrich III. auf der **Synode von Sutri** **drei rivalisierende Päpste** absetzen. Er greift direkt in die Spitze der Kirche ein und setzt **Reformpäpste** ein.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Jahr **1046**, Ort **Sutri**, Aktion = **drei Päpste absetzen**.",
    },
    {
      type: "p",
      text: "Die Synode zeigt die Machtfülle des Kaisers über Rom – und macht sichtbar, wie eng Kaisertum und Papsttum verknüpft waren.",
    },
    { type: "h2", id: "reform", text: "Reform aus dem Reich" },
    {
      type: "figure",
      src: "/articles/heinrich-iii/reform.jpg",
      alt: "Heinrich III. unterstützt reformorientierte Päpste aus dem Reich",
      width: 1200,
      height: 675,
      caption: "Reformpäpste aus dem Reich: Erneuerung unter kaiserlicher Förderung.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Heinrich unterstützt **reformorientierte Päpste aus dem Reich**. Ziel: Erneuerung gegen Korruption, Ämterkauf und unklare Verhältnisse in Rom.",
    },
    {
      type: "p",
      text: "Boshof (2008) ordnet das in die salische Kaisergeschichte ein: Machtfülle des Herrschers – und unbeabsichtigte Langzeitfolgen.",
    },
    {
      type: "p",
      text: "Quiz: Wen unterstützt er? **Reformorientierte Päpste aus dem Reich** – nicht Wikinger, Hanse oder Byzanz als Merksatz.",
    },
    { type: "h2", id: "laien", text: "Gegen den Einfluss der Laien" },
    {
      type: "figure",
      src: "/articles/heinrich-iii/laien.jpg",
      alt: "Kirchenreformer wenden sich gegen den Laieneinfluss des Kaisers",
      width: 1200,
      height: 675,
      caption: "Die Reform wendet sich gegen Laieneinfluss – auch den des Kaisers.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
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
      text: "Drei Punkte: Sutri **1046** – Reformpäpste – Reform gegen **Laieneinfluss**. Dann: Wissen beweisen.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Folge 4: Investiturstreit, Gang nach Canossa, Wormser Konkordat 1122 – [Canossa](/spiel/epoche/epoche-02/artikel/canossa).",
    },
    {
      type: "callout",
      title: "Parent",
      text: "Dynastie und Dom: [Salier und Speyer](/spiel/epoche/epoche-02/artikel/salier-speyer).",
    },
  ],
  faq: [
    { q: "Was geschah 1046 in Sutri?", a: "Heinrich III. ließ drei rivalisierende Päpste absetzen." },
    { q: "Wen unterstützte Heinrich III.?", a: "Reformorientierte Päpste aus dem Reich." },
    { q: "Wogegen richtete sich die Reform bald?", a: "Gegen den Einfluss von Laien auf die Kirche – auch des Kaisers." },
    { q: "Zu welchem Parent-Artikel gehört dieser Text?", a: "Zu den Saliern und dem Speyerer Dom." },
    { q: "Welchem Haus gehörte Heinrich III. an?", a: "Den Saliern." },
    { q: "In welchem Jahr fand Sutri statt?", a: "1046." },
    { q: "Warum ist Sutri eine Vorstufe zu Canossa?", a: "Weil die Reform später den Kaisereinfluss angriff." },
    { q: "Welcher Kaiser ließ 1046 Päpste absetzen?", a: "Heinrich III." },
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
