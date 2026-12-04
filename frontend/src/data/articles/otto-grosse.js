import { q } from "@/data/helpers";

/** SEO long-form article: Otto der Große (Saison 02 / Folge 1) */
export const ARTICLE_OTTO_GROSSE = {
  id: "otto-grosse",
  episode: "e02-1",
  parent: null,
  title: "Otto der Große",
  headline: "Otto I.: Aachen 936, Lechfeld 955 und Kaiserkrönung 962",
  summary:
    "Otto I. wurde 936 in Aachen gekrönt, besiegte 955 die Ungarn auf dem Lechfeld und wurde am 2. Februar 962 in Rom zum Kaiser gekrönt. 968 gründete er das Erzbistum Magdeburg; er starb 973 in Memleben.",
  seo: {
    title: "Otto der Große: Lechfeld 955 & Kaiser 962 | Deutsche Eroberung",
    description:
      "Otto I. der Große: Krönung in Aachen 936, Sieg auf dem Lechfeld 955, Kaiserkrönung in Rom 962, Erzbistum Magdeburg 968 – Ottonenherrschaft erklärt.",
    image: "/articles/otto-grosse/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wer war Otto der Große?",
    text:
      "Otto I. (reg. 936–973) war Sohn Heinrichs I., wurde 936 in Aachen gekrönt, beendete 955 mit dem Sieg auf dem Lechfeld die großen ungarischen Streifzüge und wurde am 2. Februar 962 in Rom von Papst Johannes XII. zum Kaiser gekrönt – Ausgangspunkt des späteren Heiligen Römischen Reiches.",
  },
  takeaways: [
    "936 wurde Otto I. in Aachen – in der Pfalzkapelle Karls des Großen – gekrönt.",
    "955 besiegte er die Ungarn auf dem Lechfeld bei Augsburg; danach endeten deren Streifzüge.",
    "Am 2. Februar 962 krönte Papst Johannes XII. ihn in Rom zum Kaiser.",
    "968 gründete Otto das Erzbistum Magdeburg als Zentrum der Ostmission.",
    "Er starb 973 in Memleben; die Ottonen stützen sich besonders auf Bischöfe und Reichsäbte.",
  ],
  glossary: [
    { term: "Lechfeld", text: "Schlachtfeld bei Augsburg; 955 besiegt Otto I. die Ungarn." },
    { term: "Kaiserkrönung 962", text: "Papst Johannes XII. krönt Otto I. am 2. Februar 962 in Rom." },
    { term: "Magdeburg", text: "968 von Otto als Erzbistum gegründet; Zentrum der Ostmission." },
    { term: "Memleben", text: "Sterbeort Ottos I. 973." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Mit **Otto I.** wird aus der sächsischen Königsherrschaft eine **Kaiserpolitik**. Sohn [Heinrichs I.](/spiel/epoche/epoche-02/artikel/heinrich-i), gekrönt **936 in Aachen**, siegt er **955** auf dem **Lechfeld** und wird **962** in Rom Kaiser.",
    },
    {
      type: "p",
      text: "Dieser Artikel steht in Folge 1 der [Saison Heiliges Römisches Reich](/spiel/epoche/epoche-02). Vertiefung: [Das Reichskirchensystem](/spiel/epoche/epoche-02/artikel/reichskirche) – warum Bischöfe die Macht stützen.",
    },
    {
      type: "p",
      text: "Merksatz: Aachen 936 – Lechfeld 955 – Rom 962 – Magdeburg 968 – Tod 973 in Memleben.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Otto I." },
    {
      type: "table",
      caption: "Daten, die im Quiz sitzen müssen",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Person", "Otto I. der Große"],
        ["Königskrönung", "936 in Aachen"],
        ["Lechfeld", "955 bei Augsburg"],
        ["Kaiserkrönung", "2. Februar 962 in Rom (Papst Johannes XII.)"],
        ["Erzbistum", "Magdeburg 968"],
        ["Tod", "973 in Memleben"],
      ],
    },
    {
      type: "p",
      text: "Althoff (2013) und das Kulturhistorische Museum Magdeburg bündeln Herrschaft, Ritual und Mission – für Schule reichen die stabilen Merksätze oben.",
    },
    { type: "h2", id: "aachen", text: "936: Krönung in Aachen" },
    {
      type: "p",
      text: "**936** wird Otto in **Aachen** gekrönt – in der Pfalzkapelle **Karls des Großen**. Das Signal ist klar: Er stellt sich in die karolingische Tradition, obwohl er Sachse ist.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Ort der Königskrönung = **Aachen**, nicht Rom. Rom kommt erst mit der **Kaiserkrönung 962**.",
    },
    { type: "h2", id: "lechfeld", text: "955: Das Lechfeld bei Augsburg" },
    {
      type: "p",
      text: "**955** besiegt Otto die Ungarn auf dem **Lechfeld** bei Augsburg. Danach enden die großen Streifzüge; die Ungarn werden im **Karpatenbecken sesshaft**.",
    },
    {
      type: "p",
      text: "Nicht verwechseln mit **Riade 933** (Heinrich I.). Lechfeld ist der Einschnitt, den Schule und Quiz als Ende der Ungarngefahr merken.",
    },
    {
      type: "callout",
      title: "Nach dem Lechfeld",
      text: "Die Ungarn verschwinden nicht – sie werden sesshaft. Der Wandel von Reiterkrieg zu Königreich Ungarn gehört zur europäischen Neuordnung des 10. Jahrhunderts.",
    },
    { type: "h2", id: "kaiser", text: "962: Kaiserkrönung in Rom" },
    {
      type: "p",
      text: "Am **2. Februar 962** krönt Papst **Johannes XII.** Otto in **Rom** zum Kaiser. Damit knüpft der Westen wieder an Kaisertum und Rom-Idee an – Grundlage dessen, was später **Heiliges Römisches Reich** heißt.",
    },
    {
      type: "p",
      text: "Quiz: Jahr **962**, Ort **Rom**, Papst **Johannes XII.** – nicht 800 (Karl) und nicht 936 (Königskrönung).",
    },
    { type: "h2", id: "magdeburg", text: "968: Erzbistum Magdeburg" },
    {
      type: "p",
      text: "**968** gründet Otto das **Erzbistum Magdeburg**. Es wird Zentrum der **Ostmission** und zeigt, wie eng Königsherrschaft und Kirche verknüpft sind – Thema des [Reichskirchensystems](/spiel/epoche/epoche-02/artikel/reichskirche).",
    },
    {
      type: "p",
      text: "Otto stirbt **973 in Memleben**. Die Ottonen stützen sich besonders auf **Bischöfe und Reichsäbte** – nicht auf Städte oder Söldnerheere im späteren Sinn.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Nach Otto folgen Otto II., Theophanu und Otto III. – byzantinische Heiratspolitik und Rom-Träume. Zuerst aber: Warum die Kirche so zentral war.",
    },
    {
      type: "p",
      text: "Drei Punkte: Aachen 936 – Lechfeld 955 – Kaiser 962. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wo wurde Otto I. 936 gekrönt?", a: "In Aachen, in der Pfalzkapelle Karls des Großen." },
    { q: "Welche Schlacht beendete 955 die ungarischen Streifzüge?", a: "Die Schlacht auf dem Lechfeld bei Augsburg." },
    { q: "Wann wurde Otto I. Kaiser?", a: "Am 2. Februar 962 in Rom durch Papst Johannes XII." },
    { q: "Welches Erzbistum gründete Otto 968?", a: "Magdeburg – Zentrum der Ostmission." },
    { q: "Wo starb Otto I.?", a: "973 in Memleben." },
    { q: "Worauf stützten sich die Ottonen besonders?", a: "Auf Bischöfe und Reichsäbte." },
  ],
  sources: [
    "Althoff, G.: Die Ottonen, 2013",
    "Kulturhistorisches Museum Magdeburg",
    "Deutsche Eroberung Lexikon: Saison 02 / Folge 1",
  ],
  questions: [
    q("Wo wurde Otto I. 936 gekrönt?", ["Rom", "Aachen", "Frankfurt", "Quedlinburg"], 1, "In der Pfalzkapelle Karls des Großen."),
    q("Welche Schlacht beendete 955 die ungarischen Streifzüge?", ["Lechfeld", "Riade", "Legnano", "Bouvines"], 0, "Bei Augsburg; die Ungarn wurden danach im Karpatenbecken sesshaft."),
    q("Wann wurde Otto I. in Rom zum Kaiser gekrönt?", ["800", "936", "962", "1024"], 2, "Am 2. Februar 962 durch Papst Johannes XII."),
    q("Welcher Papst krönte Otto 962?", ["Leo III.", "Johannes XII.", "Gregor VII.", "Calixt II."], 1, "In Rom am 2. Februar 962."),
    q("Welches Erzbistum gründete Otto 968?", ["Hamburg", "Magdeburg", "Bamberg", "Prag"], 1, "Magdeburg wurde Zentrum der Ostmission."),
    q("Wo starb Otto I. 973?", ["Aachen", "Rom", "Memleben", "Magdeburg"], 2, "In Memleben."),
    q("Worauf stützten sich die Ottonen besonders?", ["Auf Städte", "Auf Bischöfe und Reichsäbte", "Auf Söldner", "Auf die Hanse"], 1, "Das sogenannte Reichskirchensystem."),
    q("Was geschah nach dem Lechfeld mit den Ungarn?", ["Sie eroberten Rom", "Sie wurden im Karpatenbecken sesshaft", "Sie gründeten die Hanse", "Sie wurden Ottonen"], 1, "Die großen Streifzüge endeten."),
  ],
  body: [
    "Otto I. wurde 936 in Aachen gekrönt. 955 besiegte er die Ungarn auf dem Lechfeld bei Augsburg; danach endeten deren Streifzüge, und die Ungarn wurden im Karpatenbecken sesshaft.",
    "Am 2. Februar 962 krönte ihn Papst Johannes XII. in Rom zum Kaiser. 968 gründete Otto das Erzbistum Magdeburg; er starb 973 in Memleben.",
  ],
};
