import { q } from "@/data/helpers";

/** SEO long-form article: Heinrich I. (Saison 02 / Folge 1) */
export const ARTICLE_HEINRICH_I = {
  id: "heinrich-i",
  episode: "e02-1",
  parent: null,
  title: "Heinrich I. – der erste Sachse auf dem Thron",
  headline: "Heinrich I.: Fritzlar 919, Freundschaftsbündnisse und Riade 933",
  summary:
    "919 wurde der Sachsenherzog Heinrich in Fritzlar zum König erhoben. Er verzichtete auf die kirchliche Salbung, band die Herzöge durch Freundschaftsbündnisse und besiegte die Ungarn 933 bei Riade.",
  seo: {
    title: "Heinrich I.: Fritzlar 919 & Riade 933 | Deutsche Eroberung",
    description:
      "Heinrich I., erster Sachse auf dem ostfränkischen Thron: Erhebung in Fritzlar 919, Verzicht auf Salbung, Burgenbau und Sieg über die Ungarn bei Riade 933.",
    image: "/articles/heinrich-i/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wer war Heinrich I.?",
    text:
      "Heinrich I. (reg. 919–936) war Sachsenherzog und der erste König aus dem sächsischen Haus der Liudolfinger (Ottonen). 919 in Fritzlar erhoben, verzichtete er auf die kirchliche Salbung, band die Herzöge durch Freundschaftsbündnisse und schlug die Ungarn 933 bei Riade.",
  },
  takeaways: [
    "919 wurde Heinrich in Fritzlar (Nordhessen) zum König erhoben – der erste Sachse auf dem Thron.",
    "Er verzichtete auf die kirchliche Salbung und wollte sich nicht an die Kirche binden.",
    "Herzöge band er durch Freundschaftsbündnisse an sich, nicht nur durch Zwang.",
    "Gegen die ungarischen Reiterheere schloss er einen Waffenstillstand und baute Burgen aus.",
    "933 besiegte er die Ungarn bei Riade – ein erster großer Abwehr-Erfolg.",
  ],
  glossary: [
    { term: "Fritzlar", text: "Ort der Königserhebung Heinrichs I. 919 in Nordhessen." },
    { term: "Liudolfinger", text: "Sächsisches Herzogshaus; Heinrich I. begründet die königliche Linie der späteren Ottonen." },
    { term: "Riade", text: "Schlachtort 933, an dem Heinrich I. die Ungarn besiegte." },
    { term: "Freundschaftsbündnis", text: "Persönliches Treueverhältnis zwischen König und Herzögen; Heinrichs Alternative zu rein kirchlicher Legitimation." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Nach dem Ende der ostfränkischen Karolinger (911) und der kurzen Herrschaft Konrads I. wählen die Großen **919** einen neuen Weg: den **Sachsenherzog Heinrich**. Mit ihm beginnt die Dynastie, die später **Ottonen** heißt – und die Linie zum Heiligen Römischen Reich.",
    },
    {
      type: "p",
      text: "Dieser Artikel eröffnet Folge 1 der [Saison Heiliges Römisches Reich (Frühphase)](/spiel/epoche/epoche-02): Erhebung, Herrschaftsstil, Ungarnabwehr. Weiter geht es mit [Otto dem Großen](/spiel/epoche/epoche-02/artikel/otto-grosse) und dem [Reichskirchensystem](/spiel/epoche/epoche-02/artikel/reichskirche).",
    },
    {
      type: "p",
      text: "Leitquelle bleibt **Widukind von Corvey** (*Sachsengeschichte*). Kernfakten für Schule und Quiz: Fritzlar 919, Verzicht auf Salbung, Riade 933.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Heinrich I." },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Person", "Heinrich I. (der Vogler)"],
        ["Dynastie", "Liudolfinger / Ottonen"],
        ["Königserhebung", "919 in Fritzlar"],
        ["Besonderheit", "Verzicht auf kirchliche Salbung"],
        ["Ungarnsieg", "933 bei Riade"],
        ["Leitquelle", "Widukind von Corvey, Sachsengeschichte"],
      ],
    },
    {
      type: "p",
      text: "Der Beiname „Vogler“ ist späte Überlieferung und Anekdote – fürs Quiz zählen Ort, Jahr und Politik, nicht die Vogeljagd.",
    },
    { type: "h2", id: "erhebung", text: "919: Erhebung in Fritzlar" },
    {
      type: "p",
      text: "**919** wird Heinrich in **Fritzlar** (Nordhessen) zum König erhoben. Er ist Sachsenherzog – der erste Sachse auf dem ostfränkischen Thron. Damit verschiebt sich das Machtzentrum vom fränkischen Kernraum stärker nach Sachsen.",
    },
    {
      type: "p",
      text: "Wichtig: Heinrich **verzichtet auf die kirchliche Salbung**. Er will sich nicht an die Kirche binden und setzt auf die Zustimmung der Großen. Die Herzöge bindet er durch **Freundschaftsbündnisse** – persönliche Absprachen statt nur Befehlsgewalt.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Ort = **Fritzlar**, Jahr = **919**, Verzicht = **kirchliche Salbung**.",
    },
    { type: "h2", id: "ungaren", text: "Ungarngefahr und Burgenbau" },
    {
      type: "p",
      text: "Seit dem späten 9. Jahrhundert bedrohen **ungarische Reiterheere** Bayern, Sachsen und weitere Regionen. Heinrich schließt einen **Waffenstillstand**, nutzt die Zeit und **baut Burgen aus** – Stützpunkte für Abwehr und Herrschaft.",
    },
    {
      type: "p",
      text: "Die Politik ist pragmatisch: Zeit kaufen, Infrastruktur schaffen, dann schlagen. Widukind betont die militärische Vorbereitung; die Forschung ordnet sie in die Konsolidierung der ottonischen Königsherrschaft ein.",
    },
    { type: "h2", id: "riade", text: "933: Sieg bei Riade" },
    {
      type: "p",
      text: "**933** besiegt Heinrich die Ungarn bei **Riade**. Es ist ein erster großer Erfolg gegen die Reiterheere – noch bevor Otto I. 955 auf dem Lechfeld den entscheidenden Schlag führt.",
    },
    {
      type: "p",
      text: "Merke die Unterscheidung: **Riade 933** = Heinrich I.; **Lechfeld 955** = Otto der Große. Beide gehören zur Ungarnabwehr, aber zu unterschiedlichen Herrschern und Jahren.",
    },
    {
      type: "callout",
      title: "Zwei Ungarnsiege",
      text: "Riade (933) zeigt, dass Abwehr möglich ist. Lechfeld (955) beendet die großen Streifzüge – die Ungarn werden im Karpatenbecken sesshaft. Im Quiz nicht vertauschen.",
    },
    { type: "h2", id: "quellen", text: "Wie wir das wissen" },
    {
      type: "p",
      text: "Zentrale Erzählquelle ist **Widukind von Corvey**. Ergänzend: Urkunden, Annalen und die spätere ottonische Historiographie. Giese (2008) bündelt die Forschung zu Heinrich I.",
    },
    {
      type: "p",
      text: "Für Spiel und Schule: stabile Kernfakten zuerst – Fritzlar, Salbungsverzicht, Riade – Kontroversen als Fußnote.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Nach Heinrich folgt **Otto I.**: Krönung in Aachen 936, Lechfeld 955, Kaiserkrönung 962. Das [Reichskirchensystem](/spiel/epoche/epoche-02/artikel/reichskirche) erklärt, warum Bischöfe zur Machtstütze werden.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – Fritzlar 919. Zweitens – keine kirchliche Salbung. Drittens – Riade 933. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wo wurde Heinrich I. 919 zum König erhoben?", a: "In Fritzlar in Nordhessen." },
    { q: "Worauf verzichtete Heinrich I. bei seiner Erhebung?", a: "Auf die kirchliche Salbung." },
    { q: "Wie band Heinrich die Herzöge an sich?", a: "Durch Freundschaftsbündnisse." },
    { q: "Wo besiegte Heinrich I. 933 die Ungarn?", a: "Bei Riade." },
    { q: "Welche Dynastie beginnt mit Heinrich I.?", a: "Die Liudolfinger / Ottonen." },
    { q: "Wer ist eine Leitquelle zu Heinrich I.?", a: "Widukind von Corvey mit der Sachsengeschichte." },
  ],
  sources: [
    "Widukind von Corvey, Sachsengeschichte",
    "Giese, W.: Heinrich I., 2008",
    "Deutsche Eroberung Lexikon: Saison 02 / Folge 1",
  ],
  questions: [
    q("Wo wurde Heinrich I. 919 zum König erhoben?", ["Aachen", "Fritzlar", "Magdeburg", "Mainz"], 1, "In Fritzlar in Nordhessen."),
    q("Worauf verzichtete Heinrich I. bei seiner Erhebung?", ["Auf die Krone", "Auf die kirchliche Salbung", "Auf das Herzogtum Sachsen", "Auf ein Heer"], 1, "Er wollte sich nicht an die Kirche binden."),
    q("Wie band Heinrich I. die Herzöge an sich?", ["Nur durch Salbung", "Durch Freundschaftsbündnisse", "Durch die Hanse", "Durch byzantinische Titel"], 1, "Persönliche Absprachen statt nur kirchlicher Bindung."),
    q("Wo besiegte Heinrich I. 933 die Ungarn?", ["Lechfeld", "Riade", "Pressburg", "Merseburg"], 1, "Ein erster großer Erfolg gegen die Reiterheere."),
    q("Was baute Heinrich gegen die Ungarn aus?", ["Eine Flotte", "Burgen", "Die Hanse", "Den Limes"], 1, "Nach einem Waffenstillstand und zur Abwehr."),
    q("Welchem Stamm entstammte Heinrich I.?", ["Franken", "Sachsen", "Bayern", "Schwaben"], 1, "Er war Sachsenherzog – der erste Sachse auf dem Thron."),
    q("Welche Quelle berichtet besonders über Heinrich I.?", ["Tacitus", "Widukind von Corvey", "Gregor von Tours", "Einhard"], 1, "Die Sachsengeschichte."),
    q("Welcher Ungarnsieg gehört zu Otto dem Großen – nicht zu Heinrich?", ["Riade 933", "Lechfeld 955", "Legnano 1176", "Bouvines 1214"], 1, "Riade = Heinrich; Lechfeld = Otto."),
  ],
  body: [
    "919 wurde der Sachsenherzog Heinrich in Fritzlar zum König erhoben. Er verzichtete auf die kirchliche Salbung und band die Herzöge durch Freundschaftsbündnisse an sich.",
    "Gegen die ungarischen Reiterheere schloss er einen Waffenstillstand, baute Burgen aus und besiegte die Ungarn 933 bei Riade.",
  ],
};
