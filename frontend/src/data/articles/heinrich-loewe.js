import { q } from "@/data/helpers";

/** SEO long-form article: Heinrich der Löwe (Saison 02 / Folge 5) */
export const ARTICLE_HEINRICH_LOEWE = {
  id: "heinrich-loewe",
  episode: "e02-5",
  parent: "barbarossa",
  title: "Heinrich der Löwe",
  headline: "Heinrich der Löwe: Sachsen, Bayern, München, Lübeck und Sturz 1180",
  summary:
    "Der Welfe Heinrich der Löwe war Herzog von Sachsen und Bayern. 1158 wird München erstmals erwähnt, 1159 gründete er Lübeck neu. 1180 wurden ihm die Herzogtümer aberkannt, nachdem er Barbarossa die Gefolgschaft verweigert hatte.",
  seo: {
    title: "Heinrich der Löwe: München, Lübeck, 1180 | Deutsche Eroberung",
    description:
      "Heinrich der Löwe: Welfe, Herzog von Sachsen und Bayern, München 1158, Lübeck 1159, Aberkennung der Herzogtümer 1180, Löwendenkmal in Braunschweig.",
    image: "/articles/heinrich-loewe/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wer war Heinrich der Löwe?",
    text:
      "Heinrich der Löwe war ein Welfe und Herzog von Sachsen und Bayern – der mächtigste Fürst neben Kaiser Barbarossa. 1158 wird München erstmals erwähnt, 1159 gründete er Lübeck neu. 1180 wurden ihm die Herzogtümer aberkannt, weil er Barbarossa die Gefolgschaft verweigert hatte. Sein Löwendenkmal steht in Braunschweig.",
  },
  takeaways: [
    "Heinrich der Löwe war Welfe und Herzog von Sachsen und Bayern.",
    "1158 wird München erstmals erwähnt; 1159 gründete er Lübeck neu.",
    "Er war der mächtigste Fürst neben dem Kaiser.",
    "1180 wurden ihm die Herzogtümer aberkannt, nachdem er Barbarossa die Gefolgschaft verweigert hatte.",
    "Das Löwendenkmal steht bis heute in Braunschweig.",
  ],
  glossary: [
    { term: "Welfen", text: "Fürstengeschlecht; Rivalen und Partner der Staufer im 12. Jahrhundert." },
    { term: "Heinrich der Löwe", text: "Herzog von Sachsen und Bayern; gestürzt 1180." },
    { term: "Lübeck", text: "1159 von Heinrich dem Löwen neu gegründet." },
    { term: "Braunschweig", text: "Standort des Löwendenkmals und der Burg Dankwarderode." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/heinrich-loewe/hero.jpg",
      alt: "Heinrich der Löwe als welfischer Doppelherzog neben Kaiser Barbarossa",
      width: 1200,
      height: 675,
      caption: "Welfe, Sachsen und Bayern – Fürst neben dem Kaiser.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Neben [Barbarossa](/spiel/epoche/epoche-02/artikel/barbarossa) steht der mächtigste Fürst: **Heinrich der Löwe**. **Welfe**, Doppelherzog, Städtegründer – und Gestürzter von **1180**.",
    },
    {
      type: "p",
      text: "Vertiefung zu Folge 5 der [Saison Heiliges Römisches Reich](/spiel/epoche/epoche-02). Parent-Artikel: Barbarossa; danach folgen die späten Staufer in Folge 6.",
    },
    {
      type: "p",
      text: "Ehlers (2008) beschreibt Aufbau, Städtepolitik und Konflikt mit den Staufern. Burg **Dankwarderode** in Braunschweig bleibt physischer Anker.",
    },
    {
      type: "p",
      text: "Merkspruch: **Welfe** – Sachsen **und** Bayern – **1158** München – **1159** Lübeck – **1180** Aberkennung – **Braunschweig** (Löwe).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Heinrich der Löwe" },
    {
      type: "table",
      caption: "Kernfakten",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Haus", "Welfen"],
        ["Herzogtümer", "Sachsen und Bayern"],
        ["München", "1158 erstmals erwähnt"],
        ["Lübeck", "1159 neu gegründet"],
        ["Sturz", "1180 Aberkennung der Herzogtümer"],
        ["Denkmal", "Löwe in Braunschweig"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: München **1158** ≠ Lübeck **1159**; Sturz **1180** ≠ Barbarossas Tod **1190**; Haus = **Welfen**, nicht Staufer.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Doppelherzogtum + zwei Jahreszahlen für Städte + Sturzgrund „Gefolgschaft verweigert“ = die häufigsten Prüfungsfragen.",
    },
    { type: "h2", id: "herzog", text: "Herzog von Sachsen und Bayern" },
    {
      type: "p",
      text: "Der **Welfe** Heinrich der Löwe vereint **Sachsen und Bayern** in einer Hand. Damit ist er der **mächtigste Fürst neben dem Kaiser** – und potenzieller Rivale in Heeres- und Territorialfragen.",
    },
    {
      type: "p",
      text: "Staufer und Welfen wechseln zwischen Bündnis und Konflikt. Heinrichs Machtbasis: Herzogtümer, Burgen, Städte und ein eigenes Gefolge, das dem Kaiser nicht automatisch folgt.",
    },
    {
      type: "p",
      text: "Quiz: Herzogtümer = **Sachsen und Bayern** – nicht nur Franken, nicht nur Schwaben.",
    },
    {
      type: "p",
      text: "Braunschweig mit **Dankwarderode** wird zum politischen Zentrum des Löwen – später Standort seines berühmten Denkmals.",
    },
    { type: "h2", id: "staedte", text: "München 1158 und Lübeck 1159" },
    {
      type: "figure",
      src: "/articles/heinrich-loewe/staedte.jpg",
      alt: "Städtepolitik Heinrichs des Löwen: München 1158 und Lübeck 1159",
      width: 1200,
      height: 675,
      caption: "1158 München erwähnt, 1159 Lübeck neu gegründet.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**1158** wird **München** erstmals erwähnt – im Zusammenhang mit Heinrich dem Löwen und der Gründungspolitik in Bayern. **1159** gründet er **Lübeck** neu.",
    },
    {
      type: "p",
      text: "Städte sind Machtmittel: Handel, Zölle, königliches Gefolge – und Gegenpol zu anderen Fürsten. Lübeck wird später Schlüsselstadt an der Ostsee.",
    },
    {
      type: "p",
      text: "Quiz: München = **1158**, Lübeck = **1159** – nicht verwechseln. Berlin und Hamburg sind in dieser Folge nicht die richtigen Antworten.",
    },
    {
      type: "callout",
      title: "Zwei Daten, zwei Orte",
      text: "Wer „1159 München“ oder „1158 Lübeck“ wählt, fällt in die klassische Jahreszahlen-Falle.",
    },
    { type: "h2", id: "sturz", text: "1180: Aberkennung der Herzogtümer" },
    {
      type: "figure",
      src: "/articles/heinrich-loewe/sturz.jpg",
      alt: "Sturz Heinrichs des Löwen 1180: Aberkennung der Herzogtümer nach verweigerter Gefolgschaft",
      width: 1200,
      height: 675,
      caption: "1180: Ende des Doppelherzogtums – Konflikt mit Barbarossa.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nachdem Heinrich **Barbarossa die Gefolgschaft verweigert** hatte, werden ihm **1180** seine **Herzogtümer aberkannt**. Der Sturz zerschlägt die Macht des Doppelherzogs.",
    },
    {
      type: "p",
      text: "Nicht bloß „Streit“: Die **Verweigerung der Heeresfolge** gegenüber dem Kaiser wird zum politischen und rechtlichen Hebel. Barbarossa kann den mächtigsten Rivalen brechen.",
    },
    {
      type: "callout",
      title: "Gefolgschaft verweigert",
      text: "Nicht nur „Streit“ – die Verweigerung der Heeresfolge gegenüber dem Kaiser wird zum rechtlichen und politischen Hebel für die Aberkennung.",
    },
    {
      type: "p",
      text: "Quiz: 1180 = **Aberkennung der Herzogtümer** – nicht Krönung, nicht Kreuzzug nach Jerusalem.",
    },
    { type: "h2", id: "denkmal", text: "Der Löwe in Braunschweig" },
    {
      type: "figure",
      src: "/articles/heinrich-loewe/denkmal.jpg",
      alt: "Löwendenkmal Heinrichs des Löwen vor der Burg Dankwarderode in Braunschweig",
      width: 1200,
      height: 675,
      caption: "Braunschweig: Löwendenkmal und Dankwarderode.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Sein **Löwendenkmal** steht bis heute in **Braunschweig** bei der **Burg Dankwarderode**. Es erinnert an den Fürsten, der Städte prägte und am Kaiser scheiterte.",
    },
    {
      type: "p",
      text: "Quiz: Denkmal = **Braunschweig** – nicht München (Ersterwähnung), nicht Lübeck (Neugründung), nicht Kyffhäuser (Barbarossa-Sage).",
    },
    {
      type: "p",
      text: "Das Motiv des Löwen wird zum Wappen- und Erinnerungssymbol der Welfen – weit über Heinrichs Leben hinaus.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Folge 6: [Friedrich II.](/spiel/epoche/epoche-02/artikel/friedrich-ii), [Konradin und Interregnum](/spiel/epoche/epoche-02/artikel/ende-staufer).",
    },
    {
      type: "p",
      text: "Drei Punkte: Doppelherzog – München/Lübeck – Sturz **1180**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Welche Herzogtümer hatte Heinrich der Löwe?", a: "Sachsen und Bayern." },
    { q: "Welche Stadt wird 1158 erstmals erwähnt?", a: "München." },
    { q: "Was geschah 1159 mit Lübeck?", a: "Heinrich der Löwe gründete die Stadt neu." },
    { q: "Was geschah 1180?", a: "Ihm wurden die Herzogtümer aberkannt." },
    { q: "Wo steht das Löwendenkmal?", a: "In Braunschweig." },
  ],
  sources: [
    "Ehlers, J.: Heinrich der Löwe, 2008",
    "Burg Dankwarderode, Braunschweig",
    "Deutsche Eroberung Lexikon: Saison 02 / Folge 5",
  ],
  questions: [
    q("Welche Stadt wird 1158 erstmals erwähnt?", ["Lübeck", "München", "Braunschweig", "Berlin"], 1, "Im Zusammenhang mit Heinrich dem Löwen."),
    q("Was geschah 1180 mit Heinrich dem Löwen?", ["Er wurde Kaiser", "Ihm wurden seine Herzogtümer aberkannt", "Er gründete Hamburg", "Er zog nach Jerusalem"], 1, "Er hatte Barbarossa die Gefolgschaft verweigert."),
    q("Welche Herzogtümer hatte Heinrich der Löwe?", ["Nur Franken", "Sachsen und Bayern", "Nur Burgund", "Nur Schwaben"], 1, "Deshalb war er so mächtig."),
    q("Wann gründete Heinrich der Löwe Lübeck neu?", ["1152", "1158", "1159", "1180"], 2, "Ein Jahr nach der Ersterwähnung Münchens."),
    q("Welchem Haus gehörte Heinrich der Löwe an?", ["Salier", "Staufer", "Welfen", "Ottonen"], 2, "Rivalen und Partner der Staufer."),
    q("Warum verlor er 1180 die Herzogtümer?", ["Weil er Papst wurde", "Weil er Barbarossa die Gefolgschaft verweigert hatte", "Weil Speyer brannte", "Weil er Byzanz angriff"], 1, "Konflikt mit dem Kaiser."),
    q("Wo steht sein Löwendenkmal?", ["München", "Braunschweig", "Lübeck", "Kyffhäuser"], 1, "Bei der Burg Dankwarderode."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Canossa", "Barbarossa", "Friedrich II.", "Theophanu"], 1, "Vertiefung von Folge 5."),
  ],
  body: [
    "Der Welfe Heinrich der Löwe war Herzog von Sachsen und Bayern. 1158 wird München erstmals erwähnt, 1159 gründete er Lübeck neu.",
    "Nachdem er Barbarossa die Gefolgschaft verweigert hatte, wurden ihm 1180 seine Herzogtümer aberkannt. Sein Löwendenkmal steht bis heute in Braunschweig.",
  ],
};