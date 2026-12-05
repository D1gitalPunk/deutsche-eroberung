import { q } from "@/data/helpers";

/** SEO long-form article: Friedrich II. (Saison 02 / Folge 6) */
export const ARTICLE_FRIEDRICH_II = {
  id: "friedrich-ii",
  episode: "e02-6",
  parent: null,
  title: "Friedrich II. – „Staunen der Welt“",
  headline: "Friedrich II.: Palermo, Falkenbuch, Jerusalem 1229 und Fürstenrechte",
  summary:
    "Friedrich II. (1194–1250) wuchs in Palermo auf, sprach mehrere Sprachen, schrieb über die Falkenjagd und erwarb 1229 Jerusalem durch Verhandlungen. 1220 und 1231/32 stärkte er die Landesfürsten.",
  seo: {
    title: "Friedrich II. stupor mundi: Palermo & Jerusalem | Deutsche Eroberung",
    description:
      "Friedrich II. „Staunen der Welt“: Aufwachsen in Palermo, De arte venandi cum avibus, Jerusalem 1229 durch Verhandlung, Fürstengesetze 1220 und 1231/32.",
    image: "/articles/friedrich-ii/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wer war Friedrich II.?",
    text:
      "Friedrich II. (1194–1250), genannt „Staunen der Welt“ (stupor mundi), wuchs in Palermo auf. Er schrieb „De arte venandi cum avibus“ über die Falkenjagd, gewann 1229 Jerusalem durch Vertrag mit Sultan al-Kamil und überließ den deutschen Fürsten 1220 sowie 1231/32 wichtige Rechte – ein Schritt zur Landesherrschaft.",
  },
  takeaways: [
    "Friedrich II. wuchs in Palermo (Sizilien) auf.",
    "Beiname: „Staunen der Welt“ (stupor mundi).",
    "Er schrieb ein Buch über die Falkenjagd (De arte venandi cum avibus).",
    "1229 gewann er Jerusalem durch Verhandlungen mit Sultan al-Kamil.",
    "Gesetze von 1220 und 1231/32 stärkten die Landesfürsten.",
  ],
  glossary: [
    { term: "stupor mundi", text: "Lateinisch „Staunen der Welt“; Beiname Friedrichs II." },
    { term: "De arte venandi cum avibus", text: "Friedrichs Buch über die Falkenjagd." },
    { term: "al-Kamil", text: "Sultan, mit dem Friedrich 1229 den Vertrag über Jerusalem schloss." },
    { term: "Landesherrschaft", text: "Stärkung der Fürstenrechte gegenüber dem Königtum; Schritt in den Gesetzen 1220 und 1231/32." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/friedrich-ii/hero.jpg",
      alt: "Friedrich II. stupor mundi zwischen Sizilien, Deutschland und dem Mittelmeer",
      width: 1200,
      height: 675,
      caption: "1194–1250: Palermo, Falkenbuch, Jerusalem, Fürstenrechte.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach [Barbarossa](/spiel/epoche/epoche-02/artikel/barbarossa) folgt der vielleicht schillerndste Staufer: **Friedrich II.** – zwischen **Sizilien** und Deutschland, Falkenbuch und Fürstenrechten.",
    },
    {
      type: "p",
      text: "Folge 6 der [Saison Heiliges Römisches Reich](/spiel/epoche/epoche-02). Ende der Dynastie: [Konradin und Interregnum](/spiel/epoche/epoche-02/artikel/ende-staufer).",
    },
    {
      type: "p",
      text: "Stürner (2009) ist Leitbiographie. Friedrich gilt als **stupor mundi** – „Staunen der Welt“ – weil Zeitgenossen seine Vielseitigkeit betonten.",
    },
    {
      type: "p",
      text: "Merkspruch: **Palermo** – **Falkenbuch** – **Jerusalem 1229** (Verhandlung) – **1220 / 1231/32** Fürsten – Tod **1250**.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Friedrich II." },
    {
      type: "table",
      caption: "Quiz-Fakten",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Lebenszeit", "1194–1250"],
        ["Aufwachsen", "Palermo (Sizilien)"],
        ["Beiname", "Staunen der Welt (stupor mundi)"],
        ["Buch", "De arte venandi cum avibus (Falkenjagd)"],
        ["Jerusalem", "1229 durch Verhandlungen"],
        ["Fürstenrechte", "1220 und 1231/32"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: Aufwachsen ≠ Aachen; Jerusalem **1229** durch **Verhandlungen**, nicht Schlacht; Fürstengesetze stärken **Landesfürsten**, nicht Bauern.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: Palermo · stupor mundi · Falkenbuch · Jerusalem mit al-Kamil 1229 – plus Fürstenjahre 1220 und 1231/32.",
    },
    { type: "h2", id: "palermo", text: "Aufwachsen in Palermo" },
    {
      type: "p",
      text: "Friedrich II. wächst in **Palermo** auf – in **Sizilien**, nicht in Aachen oder am nördlichen Reichssitz. Dort verbinden sich normannische, arabische und griechisch-lateinische Einflüsse.",
    },
    {
      type: "p",
      text: "Er spricht **mehrere Sprachen** und bewegt sich zwischen Kulturwelten. Das prägt Hof, Verwaltung und seinen Ruf als außergewöhnlicher Herrscher.",
    },
    {
      type: "p",
      text: "Quiz: Aufwachsen = **Palermo** (Sizilien). Wien, Prag und Aachen sind typische Ablenkungen.",
    },
    {
      type: "p",
      text: "Das **Königreich Sizilien** ist Friedrichs Machtbasis; das deutsche Königtum regiert er oft aus der Ferne – mit Folgen für die Fürsten in Deutschland.",
    },
    { type: "h2", id: "falke", text: "Das Buch über die Falkenjagd" },
    {
      type: "figure",
      src: "/articles/friedrich-ii/falke.jpg",
      alt: "Friedrich II. und De arte venandi cum avibus: Buch über die Falkenjagd",
      width: 1200,
      height: 675,
      caption: "De arte venandi cum avibus – Wissenschaft und Jagd am Hof.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Friedrich schreibt **„De arte venandi cum avibus“** – über die **Falkenjagd**. Das Werk zeigt Beobachtungsgabe und Hofkultur, nicht nur Kriegslust.",
    },
    {
      type: "p",
      text: "Der Beiname **„Staunen der Welt“** (**stupor mundi**) spiegelt den Ruf eines Herrschers, der Gelehrsamkeit und Politik verbindet.",
    },
    {
      type: "p",
      text: "Quiz: Thema des Buchs = **Falkenjagd**; lateinischer Titel = **De arte venandi cum avibus** – nicht Lex Salica oder Sachsengeschichte.",
    },
    {
      type: "callout",
      title: "Nicht nur Kreuzzug",
      text: "In Prüfungen wird Friedrich oft nur als Kreuzfahrer gefragt. Das Falkenbuch ist ein eigenständiges Merkzeichen für Folge 6.",
    },
    { type: "h2", id: "jerusalem", text: "1229: Jerusalem durch Verhandlung" },
    {
      type: "figure",
      src: "/articles/friedrich-ii/jerusalem.jpg",
      alt: "Jerusalem 1229: Friedrich II. schließt Vertrag mit Sultan al-Kamil",
      width: 1200,
      height: 675,
      caption: "1229: Jerusalem durch Verhandlung – nicht durch Feldschlacht.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1229** erwirbt Friedrich **Jerusalem durch Verhandlungen** – Vertrag mit Sultan **al-Kamil**. Ungewöhnlich für die Kreuzzugslogik seiner Zeit, die Schlacht und Eroberung betont.",
    },
    {
      type: "p",
      text: "Der Papst und andere Kreuzfahrer reagierten skeptisch; Friedrich handelte diplomatisch. Quiz: Partner = **al-Kamil**, Methode = **Verhandlungen**.",
    },
    {
      type: "callout",
      title: "Ohne Schlacht",
      text: "Im Quiz zählt: nicht durch Heirat, Kauf oder Feldschlacht – durch Verhandlungen.",
    },
    {
      type: "p",
      text: "Quiz-Falle: „durch Schlacht“ oder „Kauf von Venedig“ – falsch. Richtig: **Verhandlungen** mit **al-Kamil**.",
    },
    { type: "h2", id: "fuersten", text: "1220 und 1231/32: Stärkung der Fürsten" },
    {
      type: "figure",
      src: "/articles/friedrich-ii/fuersten.jpg",
      alt: "Fürstengesetze 1220 und 1231/32: Stärkung der deutschen Landesfürsten",
      width: 1200,
      height: 675,
      caption: "1220 und 1231/32: Fürstenrechte und Landesherrschaft.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Den deutschen **Landesfürsten** überlässt Friedrich wichtige Rechte in **1220** und **1231/32** – ein Schritt zur Stärkung der **Landesherrschaften**.",
    },
    {
      type: "p",
      text: "Die Fürsten gewinnen gegenüber der königlichen Zentralgewalt in Deutschland; Friedrich konzentriert sich oft auf Italien und Sizilien. Langfristig schwächt das das Königtum im Norden.",
    },
    {
      type: "p",
      text: "Quiz: Gestärkt werden die **Landesfürsten** – nicht Bauern, nicht nur Städte, nicht der Papst als Ziel der Gesetze.",
    },
    {
      type: "p",
      text: "Friedrich stirbt **1250** in **Apulien**. Was folgt, ist der Zerfall der staufischen Macht – Thema des Artikels [Ende der Staufer](/spiel/epoche/epoche-02/artikel/ende-staufer).",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Konradin, Hinrichtung **1268**, **Interregnum** bis **1273** – das Ende der Dynastie schließt Saison 02.",
    },
    {
      type: "p",
      text: "Drei Punkte: Palermo – Jerusalem **1229** – Fürstenrechte **1220/1231/32**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wo wuchs Friedrich II. auf?", a: "In Palermo auf Sizilien." },
    { q: "Welchen Beinamen erhielt er?", a: "Staunen der Welt (stupor mundi)." },
    { q: "Worüber schrieb er ein Buch?", a: "Über die Falkenjagd." },
    { q: "Wie gewann er 1229 Jerusalem?", a: "Durch Verhandlungen mit Sultan al-Kamil." },
    { q: "Wen stärkten die Gesetze 1220 und 1231/32?", a: "Die Landesfürsten." },
    { q: "Wann starb Friedrich II.?", a: "1250." },
  ],
  sources: [
    "Stürner, W.: Friedrich II., 2009",
    "Deutsche Eroberung Lexikon: Saison 02 / Folge 6",
  ],
  questions: [
    q("Wo wuchs Friedrich II. auf?", ["In Aachen", "In Palermo", "In Wien", "In Prag"], 1, "In Sizilien."),
    q("Welchen Beinamen erhielt Friedrich II.?", ["Der Fromme", "Staunen der Welt", "Der Eiserne", "Der Kahle"], 1, "Lateinisch „stupor mundi“."),
    q("Worüber schrieb Friedrich II. ein Buch?", ["Über die Falkenjagd", "Über Weinbau", "Über Kriegskunst", "Über Astronomie"], 0, "„De arte venandi cum avibus“."),
    q("Wie gewann Friedrich II. 1229 Jerusalem?", ["Durch eine Schlacht", "Durch Verhandlungen", "Durch Heirat", "Durch Kauf von Venedig"], 1, "Ein Vertrag mit Sultan al-Kamil."),
    q("Wen stärkten Friedrichs Gesetze von 1220 und 1231/32?", ["Die Bauern", "Die Landesfürsten", "Die Städte", "Den Papst"], 1, "Ein Schritt zur Landesherrschaft."),
    q("Wann starb Friedrich II.?", ["1197", "1250", "1268", "1273"], 1, "In Apulien."),
    q("Wie heißt Friedrichs Falkenbuch lateinisch?", ["Lex Salica", "De arte venandi cum avibus", "MGH Constitutiones", "Sachsengeschichte"], 1, "Über die Kunst, mit Vögeln zu jagen."),
    q("Mit wem schloss Friedrich den Jerusalem-Vertrag?", ["Mit dem Papst allein", "Mit Sultan al-Kamil", "Mit Heinrich dem Löwen", "Mit Byzanz"], 1, "1229."),
  ],
  body: [
    "Friedrich II. (1194–1250) wuchs in Palermo auf. Er sprach mehrere Sprachen, schrieb ein Buch über die Falkenjagd und erwarb 1229 Jerusalem durch Verhandlungen statt durch Krieg.",
    "Den deutschen Fürsten überließ er wichtige Rechte (1220 und 1231/32) – ein Schritt zur Stärkung der Landesherrschaften.",
  ],
};