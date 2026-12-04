import { q } from "@/data/helpers";

/** SEO long-form article: Kaiserkrönung 800 (Saison 01 / Folge 4) */
export const ARTICLE_KARL_DER_GROSSE = {
  id: "karl-der-grosse",
  episode: "e01-4",
  parent: null,
  title: "Die Kaiserkrönung 800",
  headline: "Kaiserkrönung 800: Leo III., Peterskirche und missi dominici",
  summary:
    "Am 25. Dezember 800 krönte Papst Leo III. Karl in der Peterskirche zum Kaiser. Der Westen beanspruchte erstmals seit 476 wieder ein Kaisertum. Karl regierte über Grafen und Königsboten (missi dominici) und starb 814 in Aachen.",
  seo: {
    title: "Kaiserkrönung 800: Leo III. & Karl der Große | Deutsche Eroberung",
    description:
      "Weihnachten 800: Papst Leo III. krönt Karl in der Peterskirche. Kaisertum seit 476, missi dominici, Tod 814 in Aachen – quellenbasiert erklärt.",
    image: "/articles/karl-der-grosse/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was geschah an Weihnachten 800?",
    text:
      "Am 25. Dezember 800 krönte Papst Leo III. Karl den Großen in der Peterskirche in Rom zum Kaiser. Damit beanspruchte der Westen erstmals seit dem Ende Westroms 476 wieder ein Kaisertum – zum Missfallen von Byzanz. Karl regierte über Grafen und kontrollierte sie durch Königsboten, die missi dominici. Er starb 814 in Aachen; seine Biografie schrieb später Einhard.",
  },
  takeaways: [
    "Am 25. Dezember 800 krönte Papst Leo III. Karl in der Peterskirche zum Kaiser.",
    "Der Westen beanspruchte damit erstmals seit 476 wieder ein Kaisertum – gegen den Anspruch von Byzanz.",
    "Karl regierte über Grafen und kontrollierte sie durch Königsboten (missi dominici).",
    "Er starb 814 in Aachen.",
    "Die bekannteste Biografie schrieb Einhard (Vita Karoli Magni, um 830).",
  ],
  glossary: [
    { term: "Kaiserkrönung 800", text: "Weihnachten 800: Leo III. krönt Karl in der Peterskirche in Rom." },
    { term: "Missi dominici", text: "Königsboten – Kontrolleure, die meist zu zweit durchs Reich reisten." },
    { term: "Leo III.", text: "Papst, der Karl 800 krönte; auf Karls Schutz angewiesen." },
    { term: "Einhard", text: "Verfasser der Vita Karoli Magni, der bekanntesten Biografie Karls (um 830)." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Nach den [Feldzügen](/spiel/epoche/epoche-01/artikel/karl-feldzuege) und den [Sachsenkriegen](/spiel/epoche/epoche-01/artikel/sachsenkriege) folgt die Krone: Folge 4 der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01) öffnet mit der **Kaiserkrönung 800**.",
    },
    {
      type: "p",
      text: "Vertiefungen daneben: [Aachen](/spiel/epoche/epoche-01/artikel/aachen) als Residenz und die [karolingische Renaissance](/spiel/epoche/epoche-01/artikel/renaissance) als Bildungsprogramm. Hier: Rom, Kaisertitel, Herrschaftstechnik, Tod.",
    },
    {
      type: "p",
      text: "Merkspruch: **800** Leo III. / Peterskirche – **missi dominici** – **814** Aachen.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Kaiserkrönung und Herrschaft" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Datum", "25. Dezember 800"],
        ["Ort", "Peterskirche, Rom"],
        ["Papst", "Leo III."],
        ["Bedeutung", "Kaisertum im Westen erstmals seit 476"],
        ["Kontrolle", "missi dominici (Königsboten)"],
        ["Tod", "814 in Aachen"],
        ["Biografie", "Einhard, Vita Karoli Magni (um 830)"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: **800** ist die Krönung, nicht die Königswerdung (**768**). Aachen ist Sterbeort und Pfalz – die Krönung selbst findet in **Rom** statt.",
    },
    { type: "h2", id: "kroenung", text: "Weihnachten 800: Leo III. in der Peterskirche" },
    {
      type: "p",
      text: "Am **25. Dezember 800** krönt Papst **Leo III.** Karl in der **Peterskirche** zum Kaiser. Leo war auf Karls Schutz angewiesen; die Krönung bindet Papst und Frankenkönig politisch zusammen.",
    },
    {
      type: "p",
      text: "Damit beanspruchte der **Westen** erstmals seit dem Ende Westroms **476** wieder ein Kaisertum. **Byzanz** sah das als Übergriff auf den einzig gültigen Kaiseranspruch – Missfallen, nicht Zustimmung.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Jahr **800**, Papst **Leo III.**, Ort **Peterskirche/Rom** – nicht Hadrian I., nicht Gregor I.",
    },
    {
      type: "callout",
      title: "476 und 800",
      text: "476 markiert das traditionelle Ende Westroms. 800 ist kein „Neustart Roms“, sondern ein westliches Kaisertum unter fränkischer Führung – mit Rom als Krönungsort und Aachen als Residenzschwerpunkt.",
    },
    { type: "h2", id: "herrschaft", text: "Grafen und missi dominici" },
    {
      type: "p",
      text: "Karl regierte über **Grafen**. Um sie zu kontrollieren, sandte er **Königsboten** – die **missi dominici**. Sie reisten meist zu zweit durchs Reich und prüften Verwaltung, Recht und Treue.",
    },
    {
      type: "p",
      text: "Das ist Herrschaft auf Distanz: kein modernes Beamtenheer, aber ein System von Kontrolle und Bericht. Quiz-Kern: Kontrolleure = **missi dominici**, nicht Hausmeier, nicht Kurfürsten.",
    },
    {
      type: "p",
      text: "Hausmeier waren die Macht hinter den späten Merowingern. Unter Karl ist der König selbst Kaiser – die Boten dienen ihm, sie ersetzen ihn nicht.",
    },
    { type: "h2", id: "tod", text: "814: Tod in Aachen und die Vita" },
    {
      type: "p",
      text: "Karl starb **814 in Aachen**. Die bevorzugte Pfalz wird Sterbeort – und Erinnerungsort. Details zur Pfalzkapelle und späteren Königskrönungen: [Aachen](/spiel/epoche/epoche-01/artikel/aachen).",
    },
    {
      type: "p",
      text: "Die bekannteste Biografie schrieb **Einhard**: die **Vita Karoli Magni**, entstanden **um 830**. Quiz: Biograf = Einhard, nicht Alkuin (der die Hofschule prägte) und nicht Gregor von Tours (Merowingerzeit).",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – 800 Leo III. in der Peterskirche. Zweitens – missi dominici. Drittens – Tod 814 in Aachen, Vita von Einhard. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    {
      q: "Wann wurde Karl der Große zum Kaiser gekrönt?",
      a: "Am 25. Dezember 800 in Rom.",
    },
    {
      q: "Welcher Papst krönte Karl?",
      a: "Leo III.; er war auf Karls Schutz angewiesen.",
    },
    {
      q: "Was beanspruchte der Westen mit 800?",
      a: "Erstmals seit 476 wieder ein Kaisertum – zum Missfallen von Byzanz.",
    },
    {
      q: "Wie hießen Karls Kontrolleure im Reich?",
      a: "Missi dominici – Königsboten, meist zu zweit unterwegs.",
    },
    {
      q: "Wann und wo starb Karl?",
      a: "814 in Aachen.",
    },
    {
      q: "Wer schrieb die bekannteste Biografie Karls?",
      a: "Einhard; die Vita Karoli Magni entstand um 830.",
    },
    {
      q: "Wo fand die Krönung statt?",
      a: "In der Peterskirche in Rom.",
    },
  ],
  sources: [
    "Fried, J.: Karl der Große, 2013",
    "Einhard, Vita Karoli Magni",
    "Deutsche Eroberung Lexikon: Saison 01 / Folge 4",
  ],
  questions: [
    q("In welchem Jahr wurde Karl der Große zum Kaiser gekrönt?", ["768", "774", "800", "814"], 2, "Am 25. Dezember 800 in Rom."),
    q("Welcher Papst krönte Karl?", ["Gregor I.", "Leo III.", "Hadrian I.", "Johannes XII."], 1, "Leo III. war auf Karls Schutz angewiesen."),
    q("Wie hießen Karls Kontrolleure im Reich?", ["Hausmeier", "Missi dominici", "Kurfürsten", "Landvögte"], 1, "Die „Königsboten“ reisten meist zu zweit."),
    q("Wer schrieb die bekannteste Biografie Karls?", ["Gregor von Tours", "Einhard", "Alkuin", "Widukind von Corvey"], 1, "Einhards „Vita Karoli Magni“ entstand um 830."),
    q("Wann starb Karl der Große?", ["800", "804", "814", "843"], 2, "Er starb 814 in Aachen."),
    q("Wo fand die Kaiserkrönung 800 statt?", ["Aachen", "Paderborn", "Peterskirche in Rom", "Reims"], 2, "Papst Leo III. krönte Karl in der Peterskirche."),
    q("Was beanspruchte der Westen mit der Krönung 800 erstmals seit 476?", ["Ein Kaisertum", "Nur den Papsttitel", "Nur Sachsen", "Nur Byzanz"], 0, "Zum Missfallen von Byzanz."),
    q("Über wen regierte Karl im Reich vor Ort?", ["Nur über Bischöfe", "Über Grafen", "Nur über Wikinger", "Nur über Ottonen"], 1, "Kontrolle durch missi dominici."),
  ],
  body: [
    "Am 25. Dezember 800 krönte Papst Leo III. Karl in der Peterskirche zum Kaiser. Damit beanspruchte der Westen erstmals seit 476 wieder ein Kaisertum – zum Missfallen von Byzanz.",
    "Karl regierte über Grafen und kontrollierte sie durch Königsboten (missi dominici). Er starb 814 in Aachen.",
  ],
};
