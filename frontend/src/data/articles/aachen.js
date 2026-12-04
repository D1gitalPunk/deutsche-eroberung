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
      "Aachen als bevorzugte Pfalz Karls, Pfalzkapelle im Dom, UNESCO-Welterbe seit 1978, rund 30 Königskrönungen bis 1531 – Residenz erklärt.",
    image: "/articles/aachen/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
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
    { term: "Pfalzkapelle", text: "Karolingischer Kernbau des heutigen Aachener Doms." },
    { term: "UNESCO-Welterbe", text: "Der Aachener Dom steht seit 1978 auf der Liste – erstes Denkmal in Deutschland." },
    { term: "Königskrönungen", text: "Bis 1531 wurden in Aachen rund 30 deutsche Könige gekrönt." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Die [Kaiserkrönung 800](/spiel/epoche/epoche-01/artikel/karl-der-grosse) findet in Rom statt – gelebt wird das Kaisertum oft in **Aachen**. Dieser Artikel ist Parent-Vertiefung von Folge 4 der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01).",
    },
    {
      type: "p",
      text: "Drei Merksätze: bevorzugte **Pfalz**, **Pfalzkapelle** / Dom, **UNESCO 1978**. Dazu: Krönungsort bis **1531**.",
    },
    {
      type: "p",
      text: "Bildung und Schrift der gleichen Zeit: [karolingische Renaissance](/spiel/epoche/epoche-01/artikel/renaissance).",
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
        ["Parent", "Kaiserkrönung 800"],
      ],
    },
    {
      type: "p",
      text: "Paris war Hauptsitz der Merowinger. Aachen gehört zur karolingischen Geografie der Macht – Thermalquellen, Lage, Repräsentation.",
    },
    { type: "h2", id: "pfalz", text: "Bevorzugte Pfalz und Pfalzkapelle" },
    {
      type: "p",
      text: "Aachen wurde zur **bevorzugten Pfalz** Karls. Hier ließ er die **Pfalzkapelle** errichten – heute Kern des **Aachener Doms**. Hof, Kapelle und Herrschaft gehören zusammen.",
    },
    {
      type: "p",
      text: "Quiz-Kern: bevorzugte Pfalz = **Aachen**, nicht Paderborn, Worms oder Regensburg (die auch Pfalzorte sein konnten, aber nicht „die“ Residenz im Schul-Merksatz).",
    },
    {
      type: "p",
      text: "Karl starb **814** hier. Sterbeort und Residenz fallen zusammen – das verstärkt die Erinnerung an Aachen als Zentrum.",
    },
    {
      type: "callout",
      title: "Pfalz ≠ Hauptstadt",
      text: "Karolinger herrschten itinerant: Der Hof zog. „Bevorzugte Pfalz“ heißt häufiger Schwerpunkt, nicht moderne Hauptstadt mit Ministerien.",
    },
    { type: "h2", id: "unesco", text: "UNESCO-Welterbe seit 1978" },
    {
      type: "p",
      text: "Seit **1978** ist der Aachener Dom **UNESCO-Welterbe** – als **erstes Denkmal in Deutschland** überhaupt. Der karolingische Kernbau trägt die Liste; die spätere Domgeschichte hängt daran.",
    },
    {
      type: "p",
      text: "Quiz: Jahr **1978**, Status **erstes deutsches Welterbe** – nicht 1950, nicht 1990.",
    },
    {
      type: "p",
      text: "Für Schule und Spiel zählt der Doppelpunkt: mittelalterliche Residenz **und** modernes Welterbe-Label am selben Ort.",
    },
    { type: "h2", id: "kroenungen", text: "Königskrönungen bis 1531" },
    {
      type: "p",
      text: "Bis **1531** wurden in Aachen rund **30 deutsche Könige** gekrönt. Die Stadt bleibt lange nach Karl Krönungsort – ein Nachleben der Pfalzidee.",
    },
    {
      type: "p",
      text: "Nicht verwechseln: Karls **Kaiserkrönung 800** war in **Rom**. Die späteren **Königskrönungen** vieler Herrscher fanden in **Aachen** statt.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – bevorzugte Pfalz. Zweitens – UNESCO 1978. Drittens – rund 30 Krönungen bis 1531. Dann: Wissen beweisen.",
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
  ],
  sources: [
    "Domkapitel Aachen",
    "Fried, J.: Karl der Große, 2013",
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
    "Bis 1531 wurden hier rund 30 deutsche Könige gekrönt.",
  ],
};
