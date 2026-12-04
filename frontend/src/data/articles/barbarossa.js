import { q } from "@/data/helpers";

/** SEO long-form article: Friedrich I. Barbarossa (Saison 02 / Folge 5) */
export const ARTICLE_BARBAROSSA = {
  id: "barbarossa",
  episode: "e02-5",
  parent: null,
  title: "Friedrich I. Barbarossa",
  headline: "Barbarossa: Stauferkaiser, Legnano 1176 und Tod im Saleph 1190",
  summary:
    "1138 wurde Konrad III. erster Stauferkönig. Sein Neffe Friedrich I. „Barbarossa“ wurde 1152 König und 1155 Kaiser. 1176 unterlag er bei Legnano; 1190 ertrank er im Saleph. Die Sage lässt ihn im Kyffhäuser schlafen.",
  seo: {
    title: "Barbarossa: Legnano, Saleph, Kyffhäuser | Deutsche Eroberung",
    description:
      "Friedrich I. Barbarossa: Staufer ab Konrad III. 1138, Kaiser 1155, Niederlage bei Legnano 1176, Tod im Saleph 1190, Kyffhäuser-Sage – erklärt.",
    image: "/articles/barbarossa/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wer war Barbarossa?",
    text:
      "Friedrich I. (König ab 1152, Kaiser ab 1155) aus dem Haus der Staufer trug den Beinamen Barbarossa („roter Bart“). Er kämpfte lange gegen die lombardischen Städte, unterlag 1176 bei Legnano und ertrank 1190 auf dem Dritten Kreuzzug im Fluss Saleph. Die Sage lässt ihn im Kyffhäuser schlafen.",
  },
  takeaways: [
    "1138 wurde Konrad III. erster König aus dem Haus der Staufer.",
    "„Barbarossa“ bedeutet „roter Bart“; Friedrich wurde 1152 König und 1155 Kaiser.",
    "1176 unterlag er dem Lombardischen Städtebund bei Legnano.",
    "1190 ertrank er im Fluss Saleph auf dem Dritten Kreuzzug.",
    "Die Sage lässt ihn im Kyffhäuser schlafen.",
  ],
  glossary: [
    { term: "Barbarossa", text: "Italienisch „roter Bart“; Beiname Friedrichs I." },
    { term: "Legnano", text: "Schlacht 1176; Niederlage Barbarossas gegen den Lombardischen Städtebund." },
    { term: "Saleph", text: "Fluss in Kleinasien; Todesort Barbarossas 1190." },
    { term: "Kyffhäuser", text: "Berg der Sage, in dem Barbarossa schläft; Denkmal 1890–1896." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Nach den Saliern prägen **Staufer** und **Welfen** das 12. Jahrhundert. Zentralfigur: **Friedrich I. Barbarossa** – Rotbart, Italienkriege, Kreuzzugstod, Sage.",
    },
    {
      type: "p",
      text: "Folge 5 der [Saison Heiliges Römisches Reich](/spiel/epoche/epoche-02). Vertiefung: [Heinrich der Löwe](/spiel/epoche/epoche-02/artikel/heinrich-loewe).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Barbarossa" },
    {
      type: "table",
      caption: "Merksätze",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Erster Stauferkönig", "Konrad III. (1138)"],
        ["Beiname", "Barbarossa = roter Bart"],
        ["König / Kaiser", "1152 / 1155"],
        ["Legnano", "1176 gegen Lombardischen Städtebund"],
        ["Tod", "1190 im Saleph"],
        ["Sage", "Schlaf im Kyffhäuser"],
      ],
    },
    { type: "h2", id: "staufer", text: "1138: Die Staufer beginnen" },
    {
      type: "p",
      text: "**1138** wird **Konrad III.** erster König aus dem Haus der **Staufer**. Sein Neffe **Friedrich I.** folgt: **1152** König, **1155** Kaiser.",
    },
    {
      type: "p",
      text: "„Barbarossa“ ist italienisch für **„roter Bart“**. Görich (2011) zeichnet Politik zwischen Reich, Italien und Mythos nach.",
    },
    { type: "h2", id: "italien", text: "Italien und Legnano 1176" },
    {
      type: "p",
      text: "In Italien kämpft Barbarossa lange gegen die **lombardischen Städte**. **1176** unterliegt er ihnen bei **Legnano**. Die oberitalienischen Städte verteidigen ihre Freiheiten.",
    },
    {
      type: "p",
      text: "Quiz: Gegner = **Lombardischer Städtebund**, Jahr = **1176**, Ort = **Legnano**.",
    },
    { type: "h2", id: "saleph", text: "1190: Tod im Saleph" },
    {
      type: "p",
      text: "Auf dem **Dritten Kreuzzug** ertrinkt Barbarossa **1190** im Fluss **Saleph** in Kleinasien. Kein Heldentod in offener Feldschlacht – ein Unfall mit enormer symbolischer Wirkung.",
    },
    { type: "h2", id: "sage", text: "Die Kyffhäuser-Sage" },
    {
      type: "p",
      text: "Die Sage lässt Barbarossa im **Kyffhäuser** schlafen. Das **Kyffhäuserdenkmal** entstand **1890–1896** – nationale Erinnerung des 19. Jahrhunderts, nicht mittelalterliche Architektur.",
    },
    {
      type: "callout",
      title: "Geschichte und Mythos trennen",
      text: "Saleph 1190 ist historisch. Der schlafende Kaiser im Berg ist Sage. Beides gehört zur Barbarossa-Erinnerung – aber nicht in dieselbe Faktenschublade.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Neben dem Kaiser steht der mächtigste Fürst: Heinrich der Löwe – München, Lübeck, Sturz 1180.",
    },
    {
      type: "p",
      text: "Drei Punkte: Kaiser 1155 – Legnano 1176 – Saleph 1190. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wer war der erste Stauferkönig?", a: "Konrad III., gewählt 1138." },
    { q: "Was bedeutet „Barbarossa“?", a: "Roter Bart." },
    { q: "Wann wurde Barbarossa Kaiser?", a: "1155 (König seit 1152)." },
    { q: "Wo unterlag er 1176?", a: "Bei Legnano gegen den Lombardischen Städtebund." },
    { q: "Wie starb er 1190?", a: "Er ertrank im Fluss Saleph." },
  ],
  sources: [
    "Görich, K.: Friedrich Barbarossa, 2011",
    "Deutsche Eroberung Lexikon: Saison 02 / Folge 5",
  ],
  questions: [
    q("Wer war der erste Stauferkönig?", ["Friedrich I.", "Konrad III.", "Heinrich VI.", "Philipp von Schwaben"], 1, "Gewählt 1138."),
    q("Was bedeutet „Barbarossa“?", ["Roter Bart", "Großer Krieger", "Schwarzer Ritter", "Kahler Kopf"], 0, "Italienisch für „roter Bart“."),
    q("Wann wurde Barbarossa Kaiser?", ["1152", "1155", "1176", "1190"], 1, "König war er seit 1152."),
    q("Gegen wen unterlag Barbarossa 1176 bei Legnano?", ["Die Ungarn", "Den Lombardischen Städtebund", "Den Papst allein", "Die Normannen"], 1, "Die oberitalienischen Städte verteidigten ihre Freiheiten."),
    q("Wie starb Barbarossa 1190?", ["In einer Schlacht", "Er ertrank im Fluss Saleph", "An der Pest", "Durch Gift"], 1, "Auf dem Dritten Kreuzzug in Kleinasien."),
    q("In welchem Berg schläft Barbarossa laut Sage?", ["Brocken", "Kyffhäuser", "Zugspitze", "Untersberg"], 1, "Das Kyffhäuserdenkmal entstand 1890–1896."),
    q("Wann wurde Friedrich I. König?", ["1138", "1152", "1155", "1176"], 1, "Kaiser folgte 1155."),
    q("Auf welchem Kreuzzug starb Barbarossa?", ["Ersten", "Zweiten", "Dritten", "Vierten"], 2, "1190 im Saleph."),
  ],
  body: [
    "1138 wurde Konrad III. erster König aus dem Haus der Staufer. Sein Neffe Friedrich I., wegen seines roten Bartes „Barbarossa“ genannt, wurde 1152 König und 1155 Kaiser.",
    "In Italien kämpfte er lange gegen die lombardischen Städte und unterlag ihnen 1176 bei Legnano. Auf dem Dritten Kreuzzug ertrank er 1190 im Fluss Saleph. Die Sage lässt ihn im Kyffhäuser schlafen.",
  ],
};
