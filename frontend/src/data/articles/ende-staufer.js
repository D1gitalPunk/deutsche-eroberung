import { q } from "@/data/helpers";

/** SEO long-form article: Konradin und das Interregnum (Saison 02 / Folge 6) */
export const ARTICLE_ENDE_STAUFER = {
  id: "ende-staufer",
  episode: "e02-6",
  parent: "friedrich-ii",
  title: "Konradin und das Interregnum",
  headline: "Konradin 1268 und Interregnum: Das Ende der Staufer",
  summary:
    "Nach Friedrichs Tod 1250 zerfiel die staufische Macht. Der letzte Staufer Konradin wurde 1268 mit 16 Jahren in Neapel hingerichtet. Die königslose Zeit bis 1273 heißt Interregnum („Zwischenherrschaft“).",
  seo: {
    title: "Konradin 1268 & Interregnum bis 1273 | Deutsche Eroberung",
    description:
      "Ende der Staufer: Zerfall nach 1250, Hinrichtung Konradins 1268 in Neapel, Interregnum („Zwischenherrschaft“) bis 1273 – Dynastieende erklärt.",
    image: "/articles/ende-staufer/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wie endeten die Staufer?",
    text:
      "Nach dem Tod Friedrichs II. 1250 zerfiel die staufische Macht. Der letzte Staufer Konradin wurde 1268 mit 16 Jahren in Neapel hingerichtet. Die Zeit bis 1273 ohne allgemein anerkannten König nennt man Interregnum („Zwischenherrschaft“).",
  },
  takeaways: [
    "Nach Friedrichs Tod 1250 zerfiel die staufische Macht.",
    "Konradin war der letzte Staufer.",
    "1268 wurde er mit 16 Jahren in Neapel hingerichtet.",
    "Das Interregnum ist die königslose Zeit bis 1273.",
    "„Interregnum“ bedeutet „Zwischenherrschaft“.",
  ],
  glossary: [
    { term: "Konradin", text: "Letzter Staufer; 1268 in Neapel mit 16 Jahren hingerichtet." },
    { term: "Interregnum", text: "„Zwischenherrschaft“; Zeit ohne allgemein anerkannten König bis 1273." },
    { term: "1250", text: "Todesjahr Friedrichs II.; Beginn des staufischen Zerfalls." },
    { term: "Neapel", text: "Ort der Hinrichtung Konradins 1268." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/ende-staufer/hero.jpg",
      alt: "Ende der Staufer: Zerfall, Konradin und Interregnum bis 1273",
      width: 1200,
      height: 675,
      caption: "1250 Zerfall – 1268 Konradin – Interregnum bis 1273.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Mit dem Tod [Friedrichs II.](/spiel/epoche/epoche-02/artikel/friedrich-ii) **1250** endet nicht sofort die Dynastie – aber die Macht zerfällt. **Konradin** und das **Interregnum** schließen Saison 02.",
    },
    {
      type: "p",
      text: "Vertiefung zu Folge 6 der [Saison Heiliges Römisches Reich](/spiel/epoche/epoche-02). Parent-Artikel: Friedrich II.",
    },
    {
      type: "p",
      text: "Hechelhammer (2008) rekonstruiert Konradins Leben und Nachleben. Drei Jahreszahlen bilden das Rückgrat: **1250**, **1268**, **1273**.",
    },
    {
      type: "p",
      text: "Merkspruch: Friedrich **1250** – **Konradin** **1268** Neapel (16) – **Interregnum** = Zwischenherrschaft bis **1273**.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Ende der Staufer" },
    {
      type: "table",
      caption: "Schlusskapitel",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Friedrichs Tod", "1250"],
        ["Folge", "Zerfall der staufischen Macht"],
        ["Letzter Staufer", "Konradin"],
        ["Hinrichtung", "1268 in Neapel (16 Jahre)"],
        ["Interregnum", "bis 1273"],
        ["Bedeutung", "Zwischenherrschaft"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: Konradin ≠ Manfred als „letzter Staufer“ in der Folge; **1268** ≠ **1250** (Friedrich); Interregnum ≠ Reformation oder Renaissance.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Drei Daten in Reihenfolge: 1250 Zerfall · 1268 Konradin · 1273 Ende der königslosen Zeit.",
    },
    { type: "h2", id: "zerfall", text: "Nach 1250: Zerfall" },
    {
      type: "p",
      text: "Nach Friedrichs Tod **1250** zerfällt die **staufische Macht**. Ansprüche, Gegenkönige und regionale Kräfte zerreißen die Einheit, die [Barbarossa](/spiel/epoche/epoche-02/artikel/barbarossa) und Friedrich II. noch hatten halten wollen.",
    },
    {
      type: "p",
      text: "Italien und Deutschland geraten in unterschiedliche Konflikte. Papst, Fürsten und Stadtverbünde nutzen die Schwäche des Hauses Staufer.",
    },
    {
      type: "p",
      text: "Quiz: Beginn des Zerfalls = Tod Friedrichs **1250** – nicht 1190 (Saleph) oder 1180 (Heinrich der Löwe).",
    },
    {
      type: "p",
      text: "Konradin, noch ein Jugendlicher, wird zur letzten Hoffnung der Dynastie – und zum tragischen Symbol ihres Endes.",
    },
    { type: "h2", id: "konradin", text: "1268: Konradin in Neapel" },
    {
      type: "figure",
      src: "/articles/ende-staufer/konradin.jpg",
      alt: "Konradin 1268: letzter Staufer, hingerichtet in Neapel mit 16 Jahren",
      width: 1200,
      height: 675,
      caption: "1268 Neapel: Ende der staufischen Linie.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Der **letzte Staufer Konradin** wird **1268** mit **16 Jahren** in **Neapel** hingerichtet. Hechelhammer (2008) rekonstruiert Leben und Nachleben des Jünglings.",
    },
    {
      type: "p",
      text: "Sein Scheitern in Italien und die Hinrichtung durch den Sieger Karl von Anjou beenden die politische Hoffnung auf eine staufische Restauration.",
    },
    {
      type: "p",
      text: "Quiz: letzter Staufer = **Konradin**, Jahr = **1268**, Ort = **Neapel**, Alter = **16**.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "Friedrich II. stirbt 1250. Konradin stirbt 1268. Interregnum endet 1273. Drei Jahreszahlen – drei Stationen.",
    },
    { type: "h2", id: "interregnum", text: "Interregnum bis 1273" },
    {
      type: "figure",
      src: "/articles/ende-staufer/interregnum.jpg",
      alt: "Interregnum: königslose Zeit im Reich bis 1273",
      width: 1200,
      height: 675,
      caption: "Zwischenherrschaft: kein allgemein anerkannter König.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die Zeit bis **1273**, in der kein allgemein anerkannter König regierte, nennt man **Interregnum** – wörtlich **„Zwischenherrschaft“**.",
    },
    {
      type: "p",
      text: "Mehrere Könige werden gewählt oder beanspruchen die Krone; einheitliche Herrschaft fehlt. Fürsten und Städte gewinnen Spielraum – ähnlich wie nach Friedrichs Fürstenprivilegien.",
    },
    {
      type: "p",
      text: "Quiz: Begriff = **Interregnum**; Bedeutung = **Zwischenherrschaft**; Ende der Phase = **1273**.",
    },
    {
      type: "p",
      text: "Erst mit Rudolf von Habsburg (nach 1273) stabilisiert sich wieder ein allgemein anerkannter König – außerhalb des Stauferkapitels dieser Saison.",
    },
    { type: "h2", id: "bilanz", text: "Bilanz der Saison" },
    {
      type: "figure",
      src: "/articles/ende-staufer/bilanz.jpg",
      alt: "Bilanz Saison 02: Ottonen, Salier, Staufer im Heiligen Römischen Reich",
      width: 1200,
      height: 675,
      caption: "Von Heinrich I. bis Interregnum: Königtum, Fürsten, Papst.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**Ottonen** (Kaiser 962, [Reichskirche](/spiel/epoche/epoche-02/artikel/reichskirche)), **Salier** (Speyer, [Canossa](/spiel/epoche/epoche-02/artikel/canossa), [Worms](/spiel/epoche/epoche-02/artikel/wormser-konkordat)), **Staufer** ([Barbarossa](/spiel/epoche/epoche-02/artikel/barbarossa), Friedrich II., Konradin) – drei Dynastien, ein Spannungsfeld aus Königtum, Fürsten und Papsttum.",
    },
    {
      type: "p",
      text: "Die Frühphase des Heiligen Römischen Reichs in dieser Saison reicht von [Heinrich I.](/spiel/epoche/epoche-02/artikel/heinrich-i) **919** bis zur königslosen Krise nach den Staufern.",
    },
    {
      type: "p",
      text: "Wer die Jahreszahlen 1250, 1268 und 1273 sicher hat, beherrscht das Schlusskapitel der Staufer im Lexikon.",
    },
    { type: "h2", id: "weiter", text: "Schluss" },
    {
      type: "p",
      text: "Drei Punkte: Zerfall ab **1250** – Konradin **1268** – Interregnum bis **1273**. Dann: Wissen beweisen und Saison 02 abschließen.",
    },
    {
      type: "p",
      text: "Parent-Thema bleibt [Friedrich II.](/spiel/epoche/epoche-02/artikel/friedrich-ii); der Artikel ergänzt Tod, letzten Staufer und Reichskrise.",
    },
  ],
  faq: [
    { q: "Wer war der letzte Staufer?", a: "Konradin." },
    { q: "Wann und wo wurde Konradin hingerichtet?", a: "1268 in Neapel, mit 16 Jahren." },
    { q: "Was ist das Interregnum?", a: "Die königslose Zeit bis 1273; „Zwischenherrschaft“." },
    { q: "Was geschah nach Friedrichs Tod 1250?", a: "Die staufische Macht zerfiel." },
    { q: "Zu welchem Parent gehört dieser Artikel?", a: "Zu Friedrich II." },
  ],
  sources: [
    "Hechelhammer, B.: Konradin, 2008",
    "Deutsche Eroberung Lexikon: Saison 02 / Folge 6",
  ],
  questions: [
    q("Wer war der letzte Staufer?", ["Manfred", "Konradin", "Heinrich VII.", "Konrad IV."], 1, "1268 in Neapel hingerichtet."),
    q("Wie nennt man die königslose Zeit bis 1273?", ["Interregnum", "Reconquista", "Reformation", "Renaissance"], 0, "„Zwischenherrschaft“."),
    q("Wann starb Friedrich II. – Beginn des Zerfalls?", ["1197", "1250", "1268", "1273"], 1, "Danach zerfiel die staufische Macht."),
    q("In welchem Jahr wurde Konradin hingerichtet?", ["1250", "1268", "1273", "1190"], 1, "Mit 16 Jahren in Neapel."),
    q("Wo wurde Konradin hingerichtet?", ["Rom", "Neapel", "Aachen", "Palermo"], 1, "Letzter Staufer."),
    q("Was bedeutet „Interregnum“?", ["Zwischenherrschaft", "Kaiserkrönung", "Kirchenstaat", "Herzogtum"], 0, "Zeit ohne allgemein anerkannten König."),
    q("Wie alt war Konradin bei seiner Hinrichtung?", ["10", "16", "21", "30"], 1, "1268."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Barbarossa", "Friedrich II.", "Canossa", "Heinrich I."], 1, "Vertiefung von Folge 6."),
  ],
  body: [
    "Nach Friedrichs Tod 1250 zerfiel die staufische Macht. Der letzte Staufer Konradin wurde 1268 mit 16 Jahren in Neapel hingerichtet.",
    "Die Zeit bis 1273, in der kein allgemein anerkannter König regierte, nennt man Interregnum („Zwischenherrschaft“).",
  ],
};