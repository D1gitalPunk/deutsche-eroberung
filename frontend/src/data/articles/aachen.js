import { q } from "@/data/helpers";

/** SEO long-form article: Aachen (Saison 01 / Folge 4) */
export const ARTICLE_AACHEN = {
  id: "aachen",
  episode: "e01-4",
  parent: "karl-der-grosse",
  title: "Aachen – Residenz des Kaisers",
  headline: "Aachen: Pfalzkapelle, UNESCO 1978 und Königskrönungen",
  summary:
    "Aachen wurde zur bevorzugten Pfalz Karls. Die Pfalzkapelle – heute Kern des Aachener Doms – ist seit 1978 UNESCO-Welterbe, als erstes deutsches Denkmal. Bis 1531 wurden hier rund 30 deutsche Könige gekrönt.",
  seo: {
    title: "Aachen: Pfalz Karls, Dom & UNESCO 1978 | Deutsche Eroberung",
    description:
      "Aachen als bevorzugte Pfalz Karls, Pfalzkapelle im Dom, UNESCO-Welterbe seit 1978, rund 30 Königskrönungen bis 1531, Tod 814 – Residenz quellenbasiert erklärt.",
    image: "/articles/aachen/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Warum war Aachen so wichtig?",
    text:
      "Aachen wurde zur bevorzugten Pfalz Karls des Großen. Die Pfalzkapelle bildet heute den Kern des Aachener Doms und ist seit 1978 UNESCO-Welterbe – als erstes Denkmal in Deutschland überhaupt. Bis 1531 wurden hier rund 30 deutsche Könige gekrönt. Karl starb 814 in Aachen; die Stadt blieb Erinnerungs- und Krönungsort weit über die Karolingerzeit hinaus.",
  },
  takeaways: [
    "Aachen war die bevorzugte Pfalz Karls des Großen.",
    "Die Pfalzkapelle ist heute Kern des Aachener Doms.",
    "Seit 1978 ist der Dom UNESCO-Welterbe – als erstes deutsches Denkmal.",
    "Bis 1531 wurden hier rund 30 deutsche Könige gekrönt.",
    "Karl starb 814 in Aachen; die Residenz überdauerte als Krönungsort.",
  ],
  glossary: [
    { term: "Pfalz", text: "Königliche Residenz und Herrschaftszentrum; Aachen war Karls bevorzugte Pfalz." },
    { term: "Pfalzkapelle", text: "Karolingischer Kernbau des heutigen Aachener Doms – oktogonal, repräsentativ." },
    { term: "UNESCO-Welterbe", text: "Der Aachener Dom steht seit 1978 auf der Liste – erstes Denkmal in Deutschland." },
    { term: "Königskrönungen", text: "Bis 1531 wurden in Aachen rund 30 deutsche Könige gekrönt – nicht zu verwechseln mit Karls Kaiserkrönung 800 in Rom." },
    { term: "Itinerante Herrschaft", text: "Der karolingische Hof zog; „bevorzugte Pfalz“ heißt häufiger Schwerpunkt, nicht moderne Hauptstadt." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/aachen/hero.jpg",
      alt: "Pfalzkapelle und Pfalzkomplex in Aachen zur Zeit Karls des Großen",
      width: 1200,
      height: 675,
      caption: "Aachen: bevorzugte Pfalz – die Pfalzkapelle wird Kern des späteren Doms.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die [Kaiserkrönung 800](/spiel/epoche/epoche-01/artikel/karl-der-grosse) findet in Rom statt – gelebt wird das Kaisertum oft in **Aachen**. Dieser Artikel ist Parent-Vertiefung von Folge 4 der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01).",
    },
    {
      type: "p",
      text: "Rom liefert den Titel. Aachen liefert den Alltag der Macht: Hof, Kapelle, Repräsentation, Sterbeort. Wer nur „800 Peterskirche“ lernt und Aachen vergisst, kennt die Krone ohne Residenz.",
    },
    {
      type: "p",
      text: "Drei Merksätze: bevorzugte **Pfalz**, **Pfalzkapelle** / Dom, **UNESCO 1978**. Dazu: Krönungsort bis **1531**. Bildung und Schrift der gleichen Zeit: [karolingische Renaissance](/spiel/epoche/epoche-01/artikel/renaissance).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Aachen" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Rolle", "Bevorzugte Pfalz Karls"],
        ["Bau", "Pfalzkapelle = Kern des Aachener Doms"],
        ["UNESCO", "seit 1978, erstes deutsches Denkmal"],
        ["Krönungen", "rund 30 deutsche Könige bis 1531"],
        ["Tod Karls", "814 in Aachen"],
        ["Kaiserkrönung 800", "in Rom – nicht in Aachen"],
        ["Parent", "Kaiserkrönung 800"],
      ],
    },
    {
      type: "p",
      text: "Paris war Hauptsitz der Merowinger. Aachen gehört zur **karolingischen** Geografie der Macht: Thermalquellen, Lage zwischen Rhein und Maas, Platz für Hof und Kapelle. Die Stadt wird Erinnerungsort, weil Karl sie wählte – und weil spätere Könige die Wahl wiederholten.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: Aachen ≠ Ort der Kaiserkrönung 800. Pfalzkapelle ≠ gesamter heutiger Dom (der wuchs später). UNESCO 1978 ≠ Mittelalterdatum.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Zahlen: bevorzugte Pfalz (Karl), 814 Tod, 1978 UNESCO, 1531 letzte Königskrönungen. Vier Inhalte – nicht vermischen.",
    },
    { type: "h2", id: "pfalz", text: "Bevorzugte Pfalz und Pfalzkapelle" },
    {
      type: "figure",
      src: "/articles/aachen/kapelle.jpg",
      alt: "Innenraum der oktogonalen Pfalzkapelle in Aachen mit Säulen und Empore",
      width: 1200,
      height: 675,
      caption: "Pfalzkapelle: oktogonaler Kernbau – Hofkirche, Repräsentation, später Domkern.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Aachen wurde zur **bevorzugten Pfalz** Karls. Hier ließ er die **Pfalzkapelle** errichten – einen oktogonalen Sakralbau, der heute den Kern des **Aachener Doms** bildet. Hof, Kapelle und Herrschaft gehören zusammen: Wer betet und repräsentiert, regiert sichtbar.",
    },
    {
      type: "p",
      text: "Karolinger herrschten **itinerant**: Der Hof zog. „Bevorzugte Pfalz“ heißt häufiger Schwerpunkt, nicht moderne Hauptstadt mit festen Ministerien. Paderborn, Worms oder Regensburg konnten ebenfalls Pfalzorte sein – im Schul-Merksatz gilt trotzdem: bevorzugte Pfalz = **Aachen**.",
    },
    {
      type: "p",
      text: "Karl starb **814** hier. Sterbeort und Residenz fallen zusammen – das verstärkt die Erinnerung. Die Kapelle bleibt Stein gewordenes Programm: christliche Herrschaft, römische Anleihen in der Architektur, fränkische Macht im Norden.",
    },
    {
      type: "p",
      text: "Quiz-Kern: bevorzugte Pfalz = **Aachen**; Kern des Doms = **Pfalzkapelle**; Tod = **814** in Aachen.",
    },
    {
      type: "callout",
      title: "Pfalz ≠ Hauptstadt",
      text: "Wer „Hauptstadt Aachen“ sagt, übersetzt modern. Korrekt: bevorzugte Residenz im Reisekönigtum – mit Kapelle als geistlichem Zentrum.",
    },
    { type: "h2", id: "unesco", text: "UNESCO-Welterbe seit 1978" },
    {
      type: "figure",
      src: "/articles/aachen/unesco.jpg",
      alt: "Aachener Dom mit karolingischem Oktogon und gotischem Chor von außen",
      width: 1200,
      height: 675,
      caption: "Seit 1978 UNESCO-Welterbe – erstes Denkmal Deutschlands auf der Liste.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Seit **1978** ist der Aachener Dom **UNESCO-Welterbe** – als **erstes Denkmal in Deutschland** überhaupt. Der karolingische Kernbau trägt die Liste; die spätere Domgeschichte (gotischer Chor und mehr) hängt daran.",
    },
    {
      type: "p",
      text: "Welterbe ist ein modernes Label. Es sagt: Dieser Ort gilt international als herausragendes Kulturerbe. Für Schule und Spiel zählt der Doppelpunkt: mittelalterliche Residenz **und** erstes deutsches Welterbe-Denkmal am selben Ort.",
    },
    {
      type: "p",
      text: "Quiz: Jahr **1978**, Status **erstes deutsches Welterbe** – nicht 1950, nicht 1990, nicht „Naturerbe“.",
    },
    {
      type: "p",
      text: "Wer Aachen nur als „Karls Stadt“ lernt, verpasst die Brücke in die Gegenwart: Der Bau, den Karl begann, ist heute geschütztes Welterbe – und weiterhin sichtbarer Erinnerungsort.",
    },
    { type: "h2", id: "kroenungen", text: "Königskrönungen bis 1531" },
    {
      type: "figure",
      src: "/articles/aachen/kroenung.jpg",
      alt: "Mittelalterliche Königskrönung im Aachener Dom mit Bischof und Adel",
      width: 1200,
      height: 675,
      caption: "Bis 1531: rund 30 deutsche Könige in Aachen gekrönt – Nachleben der Pfalzidee.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Bis **1531** wurden in Aachen rund **30 deutsche Könige** gekrönt. Die Stadt bleibt lange nach Karl Krönungsort – ein Nachleben der Pfalzidee. Wer den Thron will, sucht die Aura von Karls Residenz.",
    },
    {
      type: "p",
      text: "Nicht verwechseln: Karls **Kaiserkrönung 800** war in **Rom** ([Parent-Artikel](/spiel/epoche/epoche-01/artikel/karl-der-grosse)). Die späteren **Königskrönungen** vieler Herrscher fanden in **Aachen** statt. Rom = Kaiser 800; Aachen = viele Könige danach.",
    },
    {
      type: "p",
      text: "Das erklärt, warum Aachen in der deutschen Erinnerung so hartnäckig bleibt: nicht nur Sterbeort Karls, sondern wiederholte Bühne der Königserhebung. Quiz-Kern: **rund 30**, bis **1531**, Ort **Aachen** – und 800 war woanders.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – bevorzugte Pfalz und Pfalzkapelle. Zweitens – UNESCO **1978**, erstes deutsches Denkmal. Drittens – rund **30** Königskrönungen bis **1531**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    {
      q: "Welche Stadt war die bevorzugte Pfalz Karls?",
      a: "Aachen; dort ließ er die Pfalzkapelle errichten.",
    },
    {
      q: "Was ist die Pfalzkapelle heute?",
      a: "Kern des Aachener Doms.",
    },
    {
      q: "Seit wann ist der Aachener Dom UNESCO-Welterbe?",
      a: "Seit 1978 – als erstes Denkmal in Deutschland.",
    },
    {
      q: "Wie viele deutsche Könige wurden in Aachen gekrönt?",
      a: "Rund 30, bis 1531.",
    },
    {
      q: "Wo starb Karl der Große?",
      a: "814 in Aachen.",
    },
    {
      q: "Zu welchem Parent-Artikel gehört Aachen?",
      a: "Zur Kaiserkrönung 800 (Folge 4).",
    },
    {
      q: "War Karls Kaiserkrönung in Aachen?",
      a: "Nein – 800 in Rom; Aachen war Residenz und später Königskrönungsort.",
    },
    {
      q: "Was bedeutet „bevorzugte Pfalz“?",
      a: "Häufiger Residenzschwerpunkt im Reisekönigtum – keine moderne Hauptstadt.",
    },
  ],
  sources: [
    "Domkapitel Aachen",
    "Fried, J.: Karl der Große, 2013",
    "McKitterick, R.: Charlemagne, 2008",
    "Deutsche Eroberung Lexikon: Saison 01 / Folge 4",
  ],
  questions: [
    q("Welche Stadt war die bevorzugte Pfalz Karls?", ["Paderborn", "Aachen", "Worms", "Regensburg"], 1, "In Aachen ließ Karl die Pfalzkapelle errichten."),
    q("Seit wann ist der Aachener Dom UNESCO-Welterbe?", ["1950", "1978", "1990", "2005"], 1, "Als erstes Denkmal in Deutschland."),
    q("Bis wann wurden in Aachen deutsche Könige gekrönt?", ["800", "814", "1531", "1806"], 2, "Rund 30 Könige bis 1531."),
    q("Was bildet heute den Kern des Aachener Doms?", ["Nur ein gotischer Chor", "Die Pfalzkapelle", "Nur ein Museum", "Nur ein Badehaus"], 1, "Karolingischer Kernbau."),
    q("Wo starb Karl der Große?", ["Rom", "Paderborn", "Aachen", "Verdun"], 2, "814 in Aachen."),
    q("Als was gilt der Aachener Dom in der UNESCO-Liste Deutschlands?", ["Letztes Denkmal", "Erstes deutsches Denkmal", "Nur Naturerbe", "Nur Industriestätte"], 1, "Welterbe seit 1978."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Bonifatius", "Kaiserkrönung 800", "Verdun 843", "Lex Salica"], 1, "Vertiefung von Folge 4."),
    q("Wo wurde Karl 800 zum Kaiser gekrönt?", ["Aachen", "Rom", "Reims", "Trier"], 1, "Peterskirche; Aachen war die Residenz."),
  ],
  body: [
    "Aachen wurde zur bevorzugten Pfalz Karls. Die Pfalzkapelle, heute Kern des Aachener Doms, ist seit 1978 UNESCO-Welterbe – als erstes deutsches Denkmal überhaupt.",
    "Karl starb 814 in Aachen. Bis 1531 wurden hier rund 30 deutsche Könige gekrönt – die Kaiserkrönung 800 dagegen fand in Rom statt.",
  ],
};
