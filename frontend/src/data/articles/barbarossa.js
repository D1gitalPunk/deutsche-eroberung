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
    image: "/articles/barbarossa/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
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
      type: "figure",
      src: "/articles/barbarossa/hero.jpg",
      alt: "Friedrich I. Barbarossa als Stauferkaiser zwischen Reich, Italien und Kreuzzug",
      width: 1200,
      height: 675,
      caption: "1152 König, 1155 Kaiser – Rotbart, Italien und Mythos.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach dem [Wormser Konkordat](/spiel/epoche/epoche-02/artikel/wormser-konkordat) und dem Ende der Salier prägen **Staufer** und **Welfen** das 12. Jahrhundert. Zentralfigur: **Friedrich I. Barbarossa**.",
    },
    {
      type: "p",
      text: "Folge 5 der [Saison Heiliges Römisches Reich](/spiel/epoche/epoche-02): Dynastiebeginn, Italienpolitik, Kreuzzugstod, nationale Sage. Vertiefung: [Heinrich der Löwe](/spiel/epoche/epoche-02/artikel/heinrich-loewe).",
    },
    {
      type: "p",
      text: "Görich (2011) zeichnet Politik zwischen Reich, Italien und Erinnerung nach. Leitquelle für die Folge bleibt das Lexikon Saison 02.",
    },
    {
      type: "p",
      text: "Merkspruch: **Konrad III. 1138** – **Barbarossa** – **1152/1155** – **Legnano 1176** – **Saleph 1190** – **Kyffhäuser** (Sage).",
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
    {
      type: "p",
      text: "Quiz-Fallen: Konrad III. ≠ Friedrich I.; **1152** König ≠ **1155** Kaiser; Legnano **1176** ≠ Saleph **1190**; Kyffhäuser = **Sage**, nicht Mittelalter.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Säulen: Staufer ab 1138 · Rotbart · Legnano 1176 · Tod Saleph 1190 – Sage separat merken.",
    },
    { type: "h2", id: "staufer", text: "1138: Die Staufer beginnen" },
    {
      type: "p",
      text: "**1138** wird **Konrad III.** erster König aus dem Haus der **Staufer**. Die Dynastie löst die Salier ab und verbindet Schwaben mit königlicher Macht.",
    },
    {
      type: "p",
      text: "Sein Neffe **Friedrich I.** folgt: **1152** König, **1155** Kaiser in Rom. „Barbarossa“ ist italienisch für **„roter Bart“** – ein Beiname, der in der Chronistik festhält.",
    },
    {
      type: "p",
      text: "Quiz: Erster Stauferkönig = **Konrad III.** (1138); Barbarossa selbst wird **1152** König – nicht 1138.",
    },
    {
      type: "p",
      text: "Die Staufer stehen oft in Spannung zu den **Welfen** – mal Rivalen, mal Verbündete. [Heinrich der Löwe](/spiel/epoche/epoche-02/artikel/heinrich-loewe) ist der mächtigste Welfe neben dem Kaiser.",
    },
    { type: "h2", id: "italien", text: "Italien und Legnano 1176" },
    {
      type: "figure",
      src: "/articles/barbarossa/legnano.jpg",
      alt: "Schlacht bei Legnano 1176: Barbarossa gegen den Lombardischen Städtebund",
      width: 1200,
      height: 675,
      caption: "1176 Legnano: Niederlage gegen den Städtebund.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Wie viele Kaiser zieht Barbarossa wiederholt nach **Italien**. Er will Reichsordnung und königliche Autorität in Oberitalien durchsetzen – gegen wachsende Städtegemeinschaften.",
    },
    {
      type: "p",
      text: "Die **lombardischen Städte** verteidigen Freiheiten und Bündnisse. **1176** unterliegt Friedrich ihnen bei **Legnano** – ein Wendepunkt seiner Italienpolitik.",
    },
    {
      type: "p",
      text: "Quiz: Gegner = **Lombardischer Städtebund**, Jahr = **1176**, Ort = **Legnano** – nicht Papst allein, nicht Normannen.",
    },
    {
      type: "callout",
      title: "Italien im Reich",
      text: "Oberitalien war wirtschaftlich stark und politisch fragmentiert. Legnano symbolisiert, dass der Kaiser die Städte nicht dauerhaft knebeln konnte.",
    },
    { type: "h2", id: "saleph", text: "1190: Tod im Saleph" },
    {
      type: "figure",
      src: "/articles/barbarossa/saleph.jpg",
      alt: "Tod Barbarossas 1190: Ertrinken im Fluss Saleph auf dem Dritten Kreuzzug",
      width: 1200,
      height: 675,
      caption: "1190: Saleph in Kleinasien – kein Heldentod in der Feldschlacht.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Auf dem **Dritten Kreuzzug** ertrinkt Barbarossa **1190** im Fluss **Saleph** in Kleinasien. Kein Tod in offener Feldschlacht – ein Unfall mit enormer symbolischer Wirkung für das Reich.",
    },
    {
      type: "p",
      text: "Sein Heer bricht auseinander; der Kreuzzug verliert den charismatischen Anführer. Quiz: Kreuzzug = **Dritter**, Jahr = **1190**, Ursache = **Ertrinken** im **Saleph**.",
    },
    {
      type: "p",
      text: "Quiz-Falle: nicht Pest, nicht Gift, nicht „nur Schlacht“ – die Lexikon-Antwort lautet **Fluss Saleph**.",
    },
    { type: "h2", id: "sage", text: "Die Kyffhäuser-Sage" },
    {
      type: "figure",
      src: "/articles/barbarossa/kyffhaeuser.jpg",
      alt: "Kyffhäuser-Sage und Denkmal: schlafender Kaiser Barbarossa im Berg",
      width: 1200,
      height: 675,
      caption: "Sage: Barbarossa schläft im Kyffhäuser – Denkmal 1890–1896.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Die **Sage** lässt Barbarossa im **Kyffhäuser** schlafen, bis sein Bart den Tisch um den Berg gewickelt hat – dann kehre er zurück. Das ist **Volksüberlieferung**, keine Mittelalter-Chronik.",
    },
    {
      type: "p",
      text: "Das **Kyffhäuserdenkmal** entstand **1890–1896** – nationale Erinnerung des 19. Jahrhunderts, nicht zeitgenössische Architektur Barbarossas.",
    },
    {
      type: "callout",
      title: "Geschichte und Mythos trennen",
      text: "Saleph 1190 ist historisch. Der schlafende Kaiser im Berg ist Sage. Beides gehört zur Barbarossa-Erinnerung – aber nicht in dieselbe Faktenschublade.",
    },
    {
      type: "p",
      text: "Quiz: Berg der Sage = **Kyffhäuser** – nicht Brocken, Zugspitze oder Untersberg (andere Mythen).",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Neben dem Kaiser steht der mächtigste Fürst: [Heinrich der Löwe](/spiel/epoche/epoche-02/artikel/heinrich-loewe) – München, Lübeck, Sturz **1180**.",
    },
    {
      type: "p",
      text: "Folge 6 bringt [Friedrich II.](/spiel/epoche/epoche-02/artikel/friedrich-ii) und [Konradin / Interregnum](/spiel/epoche/epoche-02/artikel/ende-staufer). Drei Punkte: Kaiser **1155** – Legnano **1176** – Saleph **1190**. Dann: Wissen beweisen.",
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