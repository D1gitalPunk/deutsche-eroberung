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
    image: "/articles/maximilian/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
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
      type: "figure",
      src: "/articles/maximilian/hero.jpg",
      alt: "Maximilian I.: Burgund 1477, Ewiger Landfriede 1495 und Reichskammergericht",
      width: 1200,
      height: 675,
      caption: "1477 Burgund – 1495 Landfriede und Gericht.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Neben [Gutenbergs](/spiel/epoche/epoche-03/artikel/gutenberg) Lettern steht am Saisonende ein Habsburger an der Schwelle zur Neuzeit: **Maximilian I.**, der „**letzte Ritter**“.",
    },
    {
      type: "p",
      text: "Folge 6 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03). Er fördert zugleich **moderne Kriegsführung** und die **Post** – der Beiname meint Stil und Erinnerung, nicht technischen Stillstand.",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Hollegger, M.: Maximilian I. (2005)**. Für Spiel und Schule zählen **1477**, **1495**, **Landfriede**, **Reichskammergericht** und der Reichsname.",
    },
    {
      type: "p",
      text: "Merkspruch: **Maria von Burgund 1477** – **Worms 1495** – **Fehdeverbot** – **Reichskammergericht** – **„Heiliges Römisches Reich Deutscher Nation“**.",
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
      text: "Quiz-Fallen: **1477** ≠ **1495** (verschiedene Themen: Heirat vs. Reichstag); **Maria von Burgund** ≠ Anna von Bretagne oder Isabella von Kastilien; **Reichskammergericht** ≠ Bundesverfassungsgericht oder Femegericht.",
    },
    {
      type: "p",
      text: "Was förderte Maximilian neben dem Ritterideal? → **Moderne Kriegsführung und die Post** – nicht „nur die Pest“ oder „nur die Geißler“.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: 1477 Burgund · letzter Ritter · 1495 Landfriede · Reichskammergericht.",
    },
    { type: "h2", id: "burgund", text: "1477: Maria von Burgund" },
    {
      type: "figure",
      src: "/articles/maximilian/burgund.jpg",
      alt: "Maximilian heiratet 1477 Maria von Burgund und gewinnt Gebiete in den Niederlanden",
      width: 1200,
      height: 675,
      caption: "1477 – Niederlande – Habsburgische Erweiterung.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**1477** heiratet Maximilian **Maria von Burgund** und gewinnt damit **reiche Gebiete in den Niederlanden**. Nicht Anna von Bretagne, nicht Isabella von Kastilien als Merksatz dieser Heirat.",
    },
    {
      type: "p",
      text: "Quiz: „Wen heiratete Maximilian 1477?“ → **Maria von Burgund**. „Welche Gebiete gewann er?“ → **Reiche Gebiete in den Niederlanden** – nicht nur Sachsen oder Böhmen.",
    },
    {
      type: "p",
      text: "Die Burgunderheirat ist **Dynastie- und Territorienpolitik** – nicht dasselbe wie die [Goldene Bulle](/spiel/epoche/epoche-03/artikel/goldene-bulle) von 1356 oder das [Konzil von Konstanz](/spiel/epoche/epoche-03/artikel/konstanz).",
    },
    {
      type: "p",
      text: "Maximilian ist **Habsburger** – die Heirat baut die nordwestlichen Besitzungen der Familie aus, bevor 1495 die Reichsreform im Reich selbst betont wird.",
    },
    {
      type: "callout",
      title: "Jahr merken",
      text: "**1477** = Burgund und Maria – **1495** = Worms, Landfriede, Gericht. Zwei Daten, zwei Kapitel.",
    },
    {
      type: "p",
      text: "Bianca Sforza ist eine spätere Ehepartnerin in anderem Kontext – im Stub-Quiz zur Burgunderheirat zählt **Maria von Burgund**.",
    },
    { type: "h2", id: "landfriede", text: "Ewiger Landfriede 1495" },
    {
      type: "figure",
      src: "/articles/maximilian/landfriede.jpg",
      alt: "Ewiger Landfriede 1495: Wormser Reichstag verbietet die Fehde im Heiligen Römischen Reich",
      width: 1200,
      height: 675,
      caption: "1495 – Konflikte vor Gericht, nicht mit Fehde.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der **Wormser Reichstag von 1495** verkündet den **Ewigen Landfrieden**, der die **Fehde verbietet**. Konflikte sollen vor Gericht gelöst werden – nicht durch private Gewalt.",
    },
    {
      type: "p",
      text: "Quiz: Verboten wird die **Fehde** – nicht Buchdruck, Fernhandel oder Königswahl. „Was verbot der Ewige Landfriede?“ → **Die Fehde**.",
    },
    {
      type: "p",
      text: "Wann tagte der Reichstag mit Landfriede und Gericht? → **1495** – nicht 1356, nicht 1415 (Hus), nicht 1517.",
    },
    {
      type: "p",
      text: "Der Landfriede gehört zur **Reichsreform** unter Maximilian – er ersetzt nicht den Buchdruck, sondern ordnet **öffentliche Rechtsordnung** im Reich.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "Ewiger Landfriede = Fehdeverbot 1495 – nicht Westfälischer Friede 1648, nicht Goldenes Bulla-Wahlrecht.",
    },
    {
      type: "p",
      text: "Ort des Reichstags: **Worms** – mit [Wormser Konkordat](/spiel/epoche/epoche-03/artikel/wormser-konkordat) und Reform als Worms-Begriffe im Gedächtnis, aber **1495** ist das Jahr von Landfriede und Kammergericht.",
    },
    { type: "h2", id: "gericht", text: "Das Reichskammergericht" },
    {
      type: "figure",
      src: "/articles/maximilian/gericht.jpg",
      alt: "Reichskammergericht ab 1495: oberstes Reichsgericht, später Speyer und Wetzlar",
      width: 1200,
      height: 675,
      caption: "Reichskammergericht – nicht Reichshofrat als Stub-Antwort.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Derselbe Reichstag schafft das **Reichskammergericht**. Später hat es Sitz in **Speyer**, dann **Wetzlar**. Es ist kein Bundesverfassungsgericht und kein Femegericht.",
    },
    {
      type: "p",
      text: "Quiz: „Welches Gericht schuf der Wormser Reichstag 1495?“ → **Reichskammergericht**. **Reichshofrat** ist ein anderes Reichsgericht – im Multiple-Choice oft als Falle.",
    },
    {
      type: "p",
      text: "Landfriede und Kammergericht gehören **zusammen** zu 1495: Fehden sollen enden, Streitigkeiten sollen vor einem **obersten Reichsgericht** landen.",
    },
    {
      type: "callout",
      title: "Zwei Beschlüsse 1495",
      text: "Ewiger Landfriede (Fehdeverbot) + Reichskammergericht. Beide gehören zum Wormser Reichstag.",
    },
    {
      type: "p",
      text: "Sitze **Speyer** und **Wetzlar** sind spätere Stationen – für die Grundfrage zählt: **geschaffen 1495** auf dem Wormser Reichstag.",
    },
    {
      type: "p",
      text: "Welchen Beinamen trägt Maximilian I.? → **Der letzte Ritter** – trotz der modernen Reformen von 1495 und der Post.",
    },
    { type: "h2", id: "name-reich", text: "„Heiliges Römisches Reich Deutscher Nation“" },
    {
      type: "p",
      text: "Um diese Zeit kommt die Bezeichnung **„Heiliges Römisches Reich Deutscher Nation“** auf. Der Name spiegelt die spätmittelalterlich-frühneuzeitliche Selbstbeschreibung des Reiches.",
    },
    {
      type: "p",
      text: "Quiz: „Welche Bezeichnung kam um diese Zeit auf?“ → **Heiliges Römisches Reich Deutscher Nation** – nicht Deutscher Bund, nicht Hansebund.",
    },
    {
      type: "p",
      text: "Der Name verbindet **Römisch**, **Heilig** und **Deutscher Nation** – er ist kein neuer Staat 1871, sondern eine längere Reichstradition mit neuem Schlagwort.",
    },
    {
      type: "p",
      text: "Hollegger (2005) vertieft Maximilians Politik; im Stub reicht das Paar **1495** + Reichsname neben **1477** Burgund.",
    },
    {
      type: "callout",
      title: "Stub-Kern Reichsname",
      text: "Um **Maximilian / 1495** im Lexikon: voller Name „Heiliges Römisches Reich Deutscher Nation“ als Merksatz.",
    },
    {
      type: "p",
      text: "Diese Sektion hat **kein** weiteres Bild – der Fokus liegt auf der **Bezeichnung** und ihrer zeitlichen Einordnung neben Landfriede und Gericht.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Mit Buchdruck und Reichsreform endet Saison 03 an der Schwelle zur Neuzeit. Zurück zum Medienumbruch: [Gutenberg](/spiel/epoche/epoche-03/artikel/gutenberg).",
    },
    {
      type: "p",
      text: "Drei Punkte: **Burgund 1477**; **Landfriede und Reichskammergericht 1495**; **„letzter Ritter“**. Dann: Wissen beweisen.",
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