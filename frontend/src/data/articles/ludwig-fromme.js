import { q } from "@/data/helpers";

/** SEO long-form article: Ludwig der Fromme (Saison 01 / Folge 5) */
export const ARTICLE_LUDWIG_FROMME = {
  id: "ludwig-fromme",
  episode: "e01-5",
  parent: null,
  title: "Ludwig der Fromme",
  headline: "Ludwig der Fromme: Ordinatio imperii 817 und streitende Söhne",
  summary:
    "Karls Sohn Ludwig regierte 814–840. Mit der Ordinatio imperii (817) wollte er die Reichseinheit unter dem ältesten Sohn Lothar sichern. Als er dem jüngsten Sohn Karl (dem Kahlen) ein Erbe verschaffen wollte, erhoben sich die älteren Söhne mehrfach gegen den Vater.",
  seo: {
    title: "Ludwig der Fromme: Ordinatio 817 & Söhne | Deutsche Eroberung",
    description:
      "Ludwig der Fromme 814–840, Ordinatio imperii 817, Lothar als Kaisererbe, Konflikt um Karl den Kahlen – Bruderkrieg vor Verdun erklärt.",
    image: "/articles/ludwig-fromme/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wer war Ludwig der Fromme?",
    text:
      "Ludwig der Fromme, Sohn Karls des Großen, regierte als Kaiser von 814 bis 840. Mit der Ordinatio imperii von 817 wollte er die Reichseinheit unter seinem ältesten Sohn Lothar sichern. Als er seinem jüngsten Sohn Karl dem Kahlen ein Erbe verschaffen wollte, erhoben sich die älteren Söhne mehrfach gegen den Vater. Nach seinem Tod eskalierte der Konflikt bis Fontenoy und Verdun.",
  },
  takeaways: [
    "Ludwig der Fromme folgte Karl 814 und regierte bis 840.",
    "Die Ordinatio imperii (817) sollte die Reichseinheit unter Lothar sichern.",
    "Lothar sollte das Reich als Kaiser führen.",
    "Pläne für ein Erbe Karls des Kahlen lösten Aufstände der älteren Söhne aus.",
    "Nach 840 folgt der Bruderkrieg bis zu den Straßburger Eiden und Verdun 843.",
  ],
  glossary: [
    { term: "Ludwig der Fromme", text: "Sohn Karls; Kaiser 814–840." },
    { term: "Ordinatio imperii", text: "Regelung von 817 zur Reichseinheit unter dem ältesten Sohn Lothar." },
    { term: "Lothar I.", text: "Ältester Sohn Ludwigs; sollte als Kaiser die Einheit führen." },
    { term: "Karl der Kahle", text: "Jüngster Sohn Ludwigs; Erbe für ihn löste Konflikte mit den älteren Brüdern aus." },
    { term: "Ludwig der Deutsche", text: "Sohn Ludwigs; später Herrscher im Ostfrankenreich – nicht mit dem Vater verwechseln." },
    { term: "Fontenoy", text: "Schlacht 841 im Bruderkrieg nach Ludwigs Tod; Wegmarke vor Verdun." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/ludwig-fromme/hero.jpg",
      alt: "Ludwig der Fromme als Kaiser mit Kreuz und Reichsapfel, Söhne im Hintergrund",
      width: 1200,
      height: 675,
      caption: "814–840: Ordinatio, Erbe und streitende Söhne – die Einheit wankt.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach [Karl dem Großen](/spiel/epoche/epoche-01/artikel/karl-der-grosse) kommt der Sohn: Folge 5 der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01) beginnt mit **Ludwig dem Frommen** – und endet mit dem Zerbrechen der Einheit.",
    },
    {
      type: "p",
      text: "Die Teilung selbst steht im Artikel [Straßburger Eide und Verdun](/spiel/epoche/epoche-01/artikel/verdun). Hier: Regierung 814–840, Ordinatio, Söhne. Ohne diesen Konflikt kein Weg nach 843.",
    },
    {
      type: "p",
      text: "Merkspruch: **814** Nachfolge – **817** Ordinatio – Konflikt um **Karl den Kahlen** – Tod **840**.",
    },
    {
      type: "p",
      text: "Ludwig erbt das Kaisertum, nicht den unbestrittenen Frieden. Fränkischer Erbbrauch teilt unter Söhnen; das westliche Kaisertum will Einheit. Genau dazwischen steht seine Regierung.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Ludwig der Fromme" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Person", "Ludwig der Fromme (Sohn Karls)"],
        ["Regierung", "814–840"],
        ["Erlass", "Ordinatio imperii (817)"],
        ["Ziel 817", "Reichseinheit unter Lothar"],
        ["Konflikt", "Erbe für Karl den Kahlen"],
        ["Ältere Söhne", "u. a. Lothar, Ludwig der Deutsche"],
        ["Folge", "Aufstände; nach 840 Weg nach Verdun"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: Nachfolger 814 = **Ludwig der Fromme**, nicht sofort Lothar als Alleinherrscher und nicht Karl der Kahle. **Ludwig der Deutsche** = Sohn, nicht der Vater.",
    },
    {
      type: "p",
      text: "Für Spielerinnen und Spieler reicht die harte Kante: 814–840, Ordinatio 817, Lothar als Kaisererbe, Konflikt um Karl den Kahlen, Ausblick Verdun. Der Rest erklärt, warum die Einheit bricht.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: Nachfolge 814 · Ordinatio 817 · Konflikt Karl der Kahle · Tod 840 → Verdun.",
    },
    { type: "h2", id: "ordinatio", text: "Ordinatio imperii 817" },
    {
      type: "figure",
      src: "/articles/ludwig-fromme/ordinatio.jpg",
      alt: "Ludwig der Fromme übergibt die Ordinatio imperii an seinen Sohn Lothar",
      width: 1200,
      height: 675,
      caption: "817: Ordinatio imperii – Reichseinheit unter Lothar als Kaiser.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Mit der **Ordinatio imperii (817)** wollte Ludwig die **Reichseinheit** unter seinem ältesten Sohn **Lothar** sichern. Lothar sollte das Reich als **Kaiser** führen.",
    },
    {
      type: "p",
      text: "Das ist der Gegenentwurf zur klassischen Teilung unter allen Söhnen: Einheit oben, Teilhabe darunter – zumindest als Plan. Der Kaisertitel soll das Reich zusammenhalten.",
    },
    {
      type: "p",
      text: "„Ordinatio imperii“ heißt sinngemäß Ordnung bzw. Regelung des Kaiserreiches. Es ist kein modernes Verfassungsgesetz – aber der klassische Beleg, dass Ludwig die Einheit politisch retten will.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Jahr **817**, Ziel **Reichseinheit**, Träger **Lothar** als Kaisererbe – nicht 843, nicht Karl der Kahle als Oberkaiser.",
    },
    {
      type: "callout",
      title: "Einheit vs. Teilung",
      text: "Fränkischer Brauch teilte Reiche unter Söhnen. Die Ordinatio versucht, den Kaisertitel und die Einheit zu retten. Genau daran scheitert die Praxis später.",
    },
    { type: "h2", id: "soehne", text: "Streit um Karl den Kahlen" },
    {
      type: "figure",
      src: "/articles/ludwig-fromme/soehne.jpg",
      alt: "Streit zwischen Ludwig dem Frommen und seinen Söhnen um das Erbe Karls des Kahlen",
      width: 1200,
      height: 675,
      caption: "Erbe für Karl den Kahlen: die älteren Söhne erheben sich mehrfach gegen den Vater.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Als Ludwig seinem jüngsten Sohn **Karl (dem Kahlen)** ein Erbe verschaffen wollte, erhoben sich die **älteren Söhne** mehrfach gegen den Vater.",
    },
    {
      type: "p",
      text: "Der Konflikt ist familiär und politisch zugleich: Jede neue Erbportion bedroht die Anteile der anderen. Die Ordinatio gerät unter Druck – Einheit auf dem Pergament, Rebellion in der Praxis.",
    },
    {
      type: "p",
      text: "Zu den älteren gehören **Lothar** und **Ludwig der Deutsche**. Quiz: Der jüngste Sohn mit dem Konflikt-Erbe heißt **Karl der Kahle** – nicht Pippin von Italien als Merksatz dieser Folge.",
    },
    {
      type: "p",
      text: "Mehrfach heißt: nicht ein einmaliger Streit, sondern wiederholte Erhebungen. Ludwig bleibt Kaiser, aber die Autorität der Ordinatio bröckelt – und bereitet den Bruderkrieg nach seinem Tod vor.",
    },
    { type: "h2", id: "ausblick", text: "Nach 840: Weg nach Verdun" },
    {
      type: "figure",
      src: "/articles/ludwig-fromme/ausblick.jpg",
      alt: "Drei karolingische Brüder trennen sich am Fluss – Weg zur Teilung von Verdun",
      width: 1200,
      height: 675,
      caption: "Nach 840: Brüderkrieg, Fontenoy, Straßburger Eide – Verdun 843 teilt das Reich.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Ludwig stirbt **840**. Danach kämpfen die Brüder weiter – blutiger Höhepunkt **Fontenoy 841**, Bündnis **Straßburger Eide 842**, Teilung **Verdun 843**. Details: [Verdun](/spiel/epoche/epoche-01/artikel/verdun).",
    },
    {
      type: "p",
      text: "Dieser Artikel endet bewusst vor der Teilungskarte. Hier zählt: Warum die Einheit unter Ludwig bricht. Dort zählt: Wie die Brüder das Reich zerschneiden.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – Ludwig **814–840**. Zweitens – Ordinatio **817** für Einheit unter **Lothar**. Drittens – Konflikt um **Karl den Kahlen**. Dann: Wissen beweisen.",
    },
    {
      type: "callout",
      title: "Nächster Schritt",
      text: "Quiz hier, Teilung dort: [Straßburger Eide und Verdun](/spiel/epoche/epoche-01/artikel/verdun).",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? Die Fragen prüfen Nachfolge, Ordinatio und die Rollen der Söhne – bevor Verdun die Karte zerschneidet.",
    },
  ],
  faq: [
    {
      q: "Wer folgte Karl dem Großen 814?",
      a: "Ludwig der Fromme; er regierte bis 840.",
    },
    {
      q: "Was sollte die Ordinatio imperii 817 sichern?",
      a: "Die Reichseinheit unter dem ältesten Sohn Lothar.",
    },
    {
      q: "Wer sollte nach 817 als Kaiser führen?",
      a: "Lothar I., der älteste Sohn.",
    },
    {
      q: "Warum erhoben sich die älteren Söhne?",
      a: "Weil Ludwig dem jüngsten Sohn Karl dem Kahlen ein Erbe verschaffen wollte.",
    },
    {
      q: "Bis wann regierte Ludwig der Fromme?",
      a: "Bis 840.",
    },
    {
      q: "Was folgt nach seinem Tod?",
      a: "Bruderkrieg, Fontenoy, Straßburger Eide und Verdun 843.",
    },
    {
      q: "Wie heißt der jüngste Sohn im Konflikt?",
      a: "Karl der Kahle.",
    },
    {
      q: "Wer ist Ludwig der Deutsche?",
      a: "Ein Sohn Ludwigs des Frommen – nicht der Vater.",
    },
  ],
  sources: [
    "Boshof, E.: Ludwig der Fromme, 1996",
    "Schieffer, R.: Die Karolinger, 2014",
    "Deutsche Eroberung Lexikon: Saison 01 / Folge 5",
  ],
  questions: [
    q("Wer folgte Karl dem Großen 814 als Kaiser?", ["Lothar I.", "Ludwig der Fromme", "Pippin von Italien", "Karl der Kahle"], 1, "Er regierte bis 840."),
    q("Was sollte die Ordinatio imperii (817) sichern?", ["Die Reichseinheit", "Die Teilung", "Die Kaiserkrone für Byzanz", "Frieden mit den Sachsen"], 0, "Lothar sollte das Reich als Kaiser führen."),
    q("Bis wann regierte Ludwig der Fromme?", ["800", "814", "840", "843"], 2, "Nachfolger Karls ab 814."),
    q("Welcher Sohn sollte nach der Ordinatio als Kaiser führen?", ["Karl der Kahle", "Lothar I.", "Ludwig der Deutsche", "Heinrich I."], 1, "Ältester Sohn, Reichseinheit."),
    q("Für wen wollte Ludwig ein zusätzliches Erbe schaffen?", ["Für Karl den Kahlen", "Für Byzanz", "Für Widukind", "Für Konrad I."], 0, "Die älteren Söhne erhoben sich."),
    q("Was taten die älteren Söhne daraufhin?", ["Sie erhoben sich mehrfach gegen den Vater", "Sie zogen nach Byzanz", "Sie wählten Heinrich I.", "Sie gründeten die Hanse"], 0, "Konflikt ums Erbe."),
    q("In welchem Jahr erging die Ordinatio imperii?", ["800", "814", "817", "843"], 2, "Plan der Reichseinheit."),
    q("Welcher Artikel behandelt die Teilung 843?", ["Lex Salica", "Straßburger Eide und Verdun", "Bonifatius", "Neandertaler"], 1, "Folge 5, zweiter Hauptartikel."),
  ],
  body: [
    "Karls Sohn Ludwig regierte 814–840. Mit der Ordinatio imperii (817) wollte er die Reichseinheit unter seinem ältesten Sohn Lothar sichern.",
    "Als er seinem jüngsten Sohn Karl (dem Kahlen) ein Erbe verschaffen wollte, erhoben sich die älteren Söhne mehrfach gegen den Vater.",
  ],
};
