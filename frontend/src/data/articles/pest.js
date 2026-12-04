import { q } from "@/data/helpers";

/** SEO long-form article: Der Schwarze Tod (Saison 03 / Folge 4) */
export const ARTICLE_PEST = {
  id: "pest",
  episode: "e03-4",
  parent: null,
  title: "Der Schwarze Tod",
  headline: "Schwarzer Tod 1348/49: Pest, Geißler und wirtschaftliche Folgen",
  summary:
    "Die Pest erreichte 1348/49 das Reich. In Europa starb etwa ein Drittel der Bevölkerung. Geißler zogen als Bußbewegung durchs Land; Dörfer verödeten, Löhne stiegen, weil Arbeitskräfte fehlten.",
  seo: {
    title: "Schwarzer Tod 1348/49: Pest im Reich | Deutsche Eroberung",
    description:
      "Die große Pest 1347–1351: Ankunft 1348/49 im Reich, etwa ein Drittel Tote in Europa, Geißlerbewegung und steigende Löhne bei Arbeitskräftemangel.",
    image: "/articles/pest/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was war der Schwarze Tod?",
    text:
      "Der Schwarze Tod bezeichnet die große Pestwelle von 1347–1351. 1348/49 erreichte sie das Reich; in Europa starb etwa ein Drittel der Bevölkerung. Geißler übten öffentliche Buße; wirtschaftlich stiegen die Löhne, weil Arbeitskräfte fehlten.",
  },
  takeaways: [
    "Die Pest erreichte 1348/49 das Reich (aus dem Mittelmeerraum).",
    "In Europa starb etwa ein Drittel der Bevölkerung – regional unterschiedlich.",
    "Geißler geißelten sich öffentlich als Buße gegen die „Strafe Gottes“.",
    "Ganze Dörfer verödeten.",
    "Löhne stiegen, weil Arbeitskräfte fehlten.",
  ],
  glossary: [
    { term: "Schwarzer Tod", text: "Bezeichnung für die große Pestwelle Mitte des 14. Jahrhunderts." },
    { term: "Geißler", text: "Bußbewegung; öffentliche Selbstgeißelung als Versuch, Gottes Strafe abzuwenden." },
    { term: "1348/49", text: "Jahre, in denen die Pest das Reich erreichte." },
    { term: "Arbeitskräftemangel", text: "Folge der Sterblichkeit; trieb Löhne nach oben." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Mitten in der Zeit Karls IV. und der Hanse trifft Europa eine Katastrophe: die **Pest**. Der **Schwarze Tod** (1347–1351) verändert demographische und wirtschaftliche Verhältnisse tief.",
    },
    {
      type: "p",
      text: "Folge 4 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03). Die gewalttätige Folge für jüdische Gemeinden: [Pestpogrome](/spiel/epoche/epoche-03/artikel/pogrome).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Schwarzer Tod" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Welle", "1347–1351"],
        ["Im Reich", "1348/49"],
        ["Opfer Europa", "Etwa ein Drittel"],
        ["Deutung vieler Zeitgenossen", "Strafe Gottes"],
        ["Bußbewegung", "Geißler"],
        ["Wirtschaft", "Löhne steigen (Arbeitskräftemangel)"],
      ],
    },
    { type: "h2", id: "ankunft", text: "1348/49: Die Pest im Reich" },
    {
      type: "p",
      text: "Die Pest erreicht **1348/49** das Reich – aus dem **Mittelmeerraum** kommend. In Europa stirbt **etwa ein Drittel** der Bevölkerung; in manchen Städten mehr. Regional ist die Sterblichkeit sehr unterschiedlich.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Jahr im Reich = **1348/49**, Größenordnung = **ein Drittel** – nicht ein Zehntel und nicht neun Zehntel als Merksatz.",
    },
    { type: "h2", id: "geissler", text: "Die Geißler" },
    {
      type: "p",
      text: "**Geißler** ziehen durch das Land und versuchen, Gottes Strafe durch **öffentliche Selbstgeißelung** abzuwenden. Sie heilen keine Kranken und bauen keine Krankenhäuser – sie üben Buße.",
    },
    {
      type: "callout",
      title: "Deutung der Zeit",
      text: "Viele Zeitgenossen deuten die Pest als Strafe Gottes. Die Geißlerbewegung ist Ausdruck dieser religiösen Krise – nicht moderne Seuchenhygiene.",
    },
    { type: "h2", id: "folgen", text: "Verödung und steigende Löhne" },
    {
      type: "p",
      text: "Ganze **Dörfer veröden**. Weil Arbeitskräfte fehlen, **steigen die Löhne**. Die Pest hat also nicht „keine Folgen“ und lässt Löhne nicht sinken – der Stub und die Quest nennen den Anstieg klar.",
    },
    {
      type: "p",
      text: "Demographie und Arbeitsmarkt hängen zusammen: Weniger Menschen auf dem Land und in den Städten bedeuten höhere Nachfrage nach Arbeit.",
    },
    { type: "h2", id: "quellen", text: "Wie wir das wissen" },
    {
      type: "p",
      text: "Vertiefend u. a. **Bergdolt, K.: Der Schwarze Tod in Europa (2017)**. Chroniken, Steuerlisten und Friedhöfe helfen, Ausmaß und Folgen zu schätzen – immer mit regionaler Vorsicht.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Die Pestwelle geht mit Gewalt gegen Juden einher: [Die Pestpogrome 1348–1350](/spiel/epoche/epoche-03/artikel/pogrome). Später: Universitäten und Konzil.",
    },
    {
      type: "p",
      text: "Drei Punkte: 1348/49; etwa ein Drittel; Geißler und steigende Löhne. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann erreichte die Pest das Reich?", a: "1348/49, aus dem Mittelmeerraum kommend." },
    { q: "Wie viele Menschen in Europa starben etwa?", a: "Etwa ein Drittel; regional sehr unterschiedlich." },
    { q: "Was taten die Geißler?", a: "Sie geißelten sich öffentlich als Buße." },
    { q: "Welche wirtschaftliche Folge hatte die Pest?", a: "Löhne stiegen, weil Arbeitskräfte fehlten." },
  ],
  sources: [
    "Bergdolt, K.: Der Schwarze Tod in Europa, 2017",
    "Deutsche Eroberung Lexikon: Saison 03 / Folge 4",
  ],
  questions: [
    q("Wann erreichte die Pest das Reich?", ["1215", "1348/49", "1415", "1517"], 1, "Aus dem Mittelmeerraum kommend."),
    q("Wie viele Menschen in Europa starben etwa?", ["Ein Zehntel", "Ein Drittel", "Neun Zehntel", "Fast niemand"], 1, "Regional sehr unterschiedlich."),
    q("Was taten die Geißler?", ["Sie heilten Kranke", "Sie geißelten sich öffentlich als Buße", "Sie bauten Krankenhäuser", "Sie flohen ins Ausland"], 1, "Sie deuteten die Pest als Strafe Gottes."),
    q("Welche wirtschaftliche Folge hatte die Pest?", ["Löhne sanken stark", "Löhne stiegen, Arbeitskräfte fehlten", "Geld wurde abgeschafft", "Keine Folgen"], 1, "Viele Dörfer verödeten."),
    q("Wie nennt man die große Pestwelle oft?", ["Schwarzer Tod", "Goldene Bulle", "Interregnum", "Hanse"], 0, "1347–1351."),
    q("Was geschah mit manchen Dörfern?", ["Sie wurden Hansestädte", "Sie verödeten", "Sie wurden Universitäten", "Sie wurden Kurfürstentümer"], 1, "Demographische Katastrophe."),
    q("Woher kam die Pest ins Reich?", ["Aus dem Mittelmeerraum", "Aus Amerika", "Aus Island allein", "Aus Japan"], 0, "Ausbreitungsweg."),
    q("Welches Thema vertieft die Gewalt gegen Juden in der Pestzeit?", ["Gutenberg", "Pestpogrome", "Sachsenspiegel", "Karlštejn"], 1, "Folgeartikel."),
  ],
  body: [
    "Die Pest erreichte 1348/49 das Reich. In Europa starb etwa ein Drittel der Bevölkerung, in manchen Städten mehr.",
    "Geißler zogen durch das Land und versuchten, Gottes Strafe durch öffentliche Selbstgeißelung abzuwenden. Ganze Dörfer verödeten; Löhne stiegen, weil Arbeitskräfte fehlten.",
  ],
};
