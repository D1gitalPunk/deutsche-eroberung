import { q } from "@/data/helpers";

/** SEO long-form article: Maximilian I. und die Reichsreform (Saison 03 / Folge 6) */
export const ARTICLE_MAXIMILIAN = {
  id: "maximilian",
  episode: "e03-6",
  parent: null,
  title: "Maximilian I. und die Reichsreform",
  headline: "Maximilian I.: Burgund 1477, Ewiger Landfriede und Reichskammergericht",
  summary:
    "1477 heiratete Maximilian Maria von Burgund und gewann reiche Gebiete in den Niederlanden. Der Wormser Reichstag 1495 verkündete den Ewigen Landfrieden und schuf das Reichskammergericht. Um diese Zeit kam die Bezeichnung „Heiliges Römisches Reich Deutscher Nation“ auf.",
  seo: {
    title: "Maximilian I.: Landfriede 1495 | Deutsche Eroberung",
    description:
      "Maximilian I., „letzter Ritter“: Heirat mit Maria von Burgund 1477, Wormser Reichstag 1495 mit Ewigem Landfrieden und Reichskammergericht.",
    image: "/articles/maximilian/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wer war Maximilian I.?",
    text:
      "Maximilian I. war Habsburger, gilt als „letzter Ritter“ und förderte zugleich moderne Kriegsführung und die Post. 1477 heiratete er Maria von Burgund; 1495 verkündete der Wormser Reichstag den Ewigen Landfrieden und schuf das Reichskammergericht.",
  },
  takeaways: [
    "1477 Heirat mit Maria von Burgund – Gewinn reicher Gebiete in den Niederlanden.",
    "Beiname „letzter Ritter“, trotz moderner Reformen.",
    "Wormser Reichstag 1495: Ewiger Landfriede verbietet die Fehde.",
    "Schaffung des Reichskammergerichts (später Speyer, dann Wetzlar).",
    "Bezeichnung „Heiliges Römisches Reich Deutscher Nation“ kommt um diese Zeit auf.",
  ],
  glossary: [
    { term: "Maria von Burgund", text: "Gemahlin Maximilians ab 1477; brachte reiche niederländische Gebiete ein." },
    { term: "Ewiger Landfriede", text: "1495; verbietet die Fehde, Konflikte sollen vor Gericht." },
    { term: "Reichskammergericht", text: "1495 geschaffen; später Sitz in Speyer, dann Wetzlar." },
    { term: "Letzter Ritter", text: "Beiname Maximilians I. – trotz Förderung moderner Kriegsführung und Post." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Neben [Gutenbergs](/spiel/epoche/epoche-03/artikel/gutenberg) Lettern steht am Saisonende ein Habsburger an der Schwelle zur Neuzeit: **Maximilian I.**, der „**letzte Ritter**“.",
    },
    {
      type: "p",
      text: "Folge 6 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Maximilian I." },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Dynastie", "Habsburg"],
        ["Heirat", "1477 Maria von Burgund"],
        ["Beiname", "Letzter Ritter"],
        ["Reichstag", "Worms 1495"],
        ["Landfriede", "Fehdeverbot"],
        ["Gericht", "Reichskammergericht"],
      ],
    },
    {
      type: "p",
      text: "Er fördert zugleich **moderne Kriegsführung** und die **Post** – der Beiname meint Stil und Erinnerung, nicht Stillstand.",
    },
    { type: "h2", id: "burgund", text: "1477: Maria von Burgund" },
    {
      type: "p",
      text: "**1477** heiratet Maximilian **Maria von Burgund** und gewinnt damit **reiche Gebiete in den Niederlanden**. Nicht Anna von Bretagne, nicht Isabella von Kastilien als Merksatz dieser Heirat.",
    },
    { type: "h2", id: "landfriede", text: "Ewiger Landfriede 1495" },
    {
      type: "p",
      text: "Der **Wormser Reichstag von 1495** verkündet den **Ewigen Landfrieden**, der die **Fehde verbietet**. Konflikte sollen vor Gericht gelöst werden – nicht durch private Gewalt.",
    },
    {
      type: "p",
      text: "Quiz: Verboten wird die **Fehde** – nicht Buchdruck, Fernhandel oder Königswahl.",
    },
    { type: "h2", id: "gericht", text: "Das Reichskammergericht" },
    {
      type: "p",
      text: "Derselbe Reichstag schafft das **Reichskammergericht**. Später hat es Sitz in **Speyer**, dann **Wetzlar**. Es ist kein Bundesverfassungsgericht und kein Femegericht.",
    },
    {
      type: "callout",
      title: "Zwei Beschlüsse 1495",
      text: "Ewiger Landfriede (Fehdeverbot) + Reichskammergericht. Beide gehören zum Wormser Reichstag.",
    },
    { type: "h2", id: "name-reich", text: "„Heiliges Römisches Reich Deutscher Nation“" },
    {
      type: "p",
      text: "Um diese Zeit kommt die Bezeichnung **„Heiliges Römisches Reich Deutscher Nation“** auf. Der Name spiegelt die spätmittelalterlich-frühneuzeitliche Selbstbeschreibung des Reiches.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Mit Buchdruck und Reichsreform endet Saison 03 an der Schwelle zur Neuzeit. Zurück zum Medienumbruch: [Gutenberg](/spiel/epoche/epoche-03/artikel/gutenberg).",
    },
    {
      type: "p",
      text: "Drei Punkte: Burgund 1477; Landfriede und Reichskammergericht 1495; „letzter Ritter“. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wen heiratete Maximilian 1477?", a: "Maria von Burgund; er gewann reiche Gebiete in den Niederlanden." },
    { q: "Welchen Beinamen trägt Maximilian I.?", a: "Der letzte Ritter." },
    { q: "Was verbot der Ewige Landfriede von 1495?", a: "Die Fehde." },
    { q: "Welches Gericht schuf der Wormser Reichstag 1495?", a: "Das Reichskammergericht." },
  ],
  sources: [
    "Hollegger, M.: Maximilian I., 2005",
    "Deutsche Eroberung Lexikon: Saison 03 / Folge 6",
  ],
  questions: [
    q("Wen heiratete Maximilian 1477?", ["Maria von Burgund", "Anna von Bretagne", "Isabella von Kastilien", "Bianca Sforza"], 0, "Er gewann reiche Gebiete in den Niederlanden."),
    q("Welchen Beinamen trägt Maximilian I.?", ["Der letzte Ritter", "Der Große", "Der Fromme", "Der Weise"], 0, "Trotz moderner Reformen."),
    q("Was verbot der Ewige Landfriede von 1495?", ["Den Buchdruck", "Die Fehde", "Den Fernhandel", "Die Königswahl"], 1, "Konflikte sollten vor Gericht gelöst werden."),
    q("Welches Gericht schuf der Wormser Reichstag 1495?", ["Reichskammergericht", "Bundesverfassungsgericht", "Femegericht", "Reichshofrat"], 0, "Später mit Sitz in Speyer, dann Wetzlar."),
    q("Wann tagte der Wormser Reichstag mit Landfriede und Gericht?", ["1356", "1415", "1495", "1517"], 2, "Reichsreform."),
    q("Welche Gebiete gewann Maximilian durch die Burgunderheirat?", ["Reiche Gebiete in den Niederlanden", "Nur Sachsen", "Nur Böhmen", "Nur Brandenburg"], 0, "1477."),
    q("Welche Bezeichnung kam um diese Zeit auf?", ["Heiliges Römisches Reich Deutscher Nation", "Deutscher Bund", "Europäische Union", "Hansebund"], 0, "Selbstbeschreibung des Reiches."),
    q("Was förderte Maximilian neben dem Ritterideal auch?", ["Moderne Kriegsführung und die Post", "Nur die Pest", "Nur die Geißler", "Nur die Vitalienbrüder"], 0, "Beiname trotz Reformen."),
  ],
  body: [
    "1477 heiratete der Habsburger Maximilian Maria von Burgund und gewann damit reiche Gebiete in den Niederlanden. Er gilt als „letzter Ritter“, förderte aber zugleich moderne Kriegsführung und die Post.",
    "Der Wormser Reichstag von 1495 verkündete den Ewigen Landfrieden, der die Fehde verbot, und schuf das Reichskammergericht. Um diese Zeit kam die Bezeichnung „Heiliges Römisches Reich Deutscher Nation“ auf.",
  ],
};
