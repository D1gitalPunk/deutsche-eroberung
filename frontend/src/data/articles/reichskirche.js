import { q } from "@/data/helpers";

/** SEO long-form article: Das Reichskirchensystem (Saison 02 / Folge 1) */
export const ARTICLE_REICHSKIRCHE = {
  id: "reichskirche",
  episode: "e02-1",
  parent: "otto-grosse",
  title: "Das Reichskirchensystem",
  headline: "Ottonisch-salisches Reichskirchensystem: Bischöfe als Königsstützen",
  summary:
    "Die Ottonen statteten Bischöfe und Reichsäbte mit Land und Rechten aus. Weil geistliche Ämter nicht vererbt wurden, blieben diese Güter dem König verbunden – das sogenannte ottonisch-salische Reichskirchensystem.",
  seo: {
    title: "Reichskirchensystem der Ottonen | Deutsche Eroberung",
    description:
      "Warum Ottonen und Salier Bischöfe und Reichsäbte ausstatteten, was Nicht-Vererblichkeit bedeutet und warum der Begriff „Reichskirchensystem“ heute kritisch diskutiert wird.",
    image: "/articles/reichskirche/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was war das Reichskirchensystem?",
    text:
      "Die Ottonen (und später die Salier) statteten Bischöfe und Reichsäbte mit Land und Rechten aus. Da geistliche Ämter nicht vererbt wurden, blieben diese Güter dem König verbunden. Die Forschung nennt das oft „ottonisch-salisches Reichskirchensystem“ – ein Begriff, dessen Geschlossenheit heute kritisch diskutiert wird.",
  },
  takeaways: [
    "Ottonen statteten Bischöfe und Reichsäbte mit Land und Rechten aus.",
    "Geistliche Ämter wurden nicht vererbt – deshalb blieben Güter dem König verbunden.",
    "Bischöfe und Reichsäbte wurden so zu Stützen der Königsherrschaft.",
    "Der Fachbegriff lautet oft „ottonisch-salisches Reichskirchensystem“.",
    "Die Geschlossenheit dieses „Systems“ wird in der Forschung kritisch diskutiert.",
  ],
  glossary: [
    { term: "Reichskirche", text: "Bischöfe und Reichsäbte, die vom König mit Land und Rechten ausgestattet und politisch eingebunden wurden." },
    { term: "Investitur", text: "Einsetzung in ein Amt; später Kern des Investiturstreits zwischen König und Papst." },
    { term: "Nicht-Vererblichkeit", text: "Geistliche Ämter gehen nicht an Söhne über – im Gegensatz zu weltlichen Herzogtümern." },
    { term: "Schieffer", text: "Rudolf Schieffer kritisierte die Vorstellung eines geschlossenen „Systems“ der Reichskirchenpolitik." },
    { term: "Reichsäbte", text: "Äbte großer Reichsklöster; wie Bischöfe politisch und wirtschaftlich vom König genutzt." },
    { term: "Investiturstreit", text: "Späterer Konflikt um die Einsetzung von Bischöfen – Folge der engen König-Kirche-Bindung." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/reichskirche/hero.jpg",
      alt: "Ottonischer König übergibt Land und Rechte an Bischof und Abt",
      width: 1200,
      height: 675,
      caption: "Bischöfe und Reichsäbte: ausgestattet, nicht erblich – Stützen des Königs.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Unter [Otto dem Großen](/spiel/epoche/epoche-02/artikel/otto-grosse) und seinen Nachfolgern fällt auf: Der König stützt sich besonders auf **Bischöfe und Reichsäbte**. Warum? Weil geistliche Herrschaft **nicht vererbt** wird – und damit dem König verbunden bleibt.",
    },
    {
      type: "p",
      text: "Dieser Vertiefungsartikel gehört zu Folge 1 der [Saison Heiliges Römisches Reich](/spiel/epoche/epoche-02). Er erklärt das Instrument – und die Kritik am Begriff „System“.",
    },
    {
      type: "p",
      text: "Merkspruch: **Land und Rechte** – **nicht vererbbar** – **Königsstütze** – Begriff **ottonisch-salisch** – Kritik an der **Geschlossenheit**.",
    },
    {
      type: "p",
      text: "Magdeburg 968 und die Kaiserpolitik Ottos bleiben ohne Reichskirche unvollständig: Kirche und Königtum greifen ineinander.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Reichskirche" },
    {
      type: "table",
      caption: "Kernidee auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Akteure", "König, Bischöfe, Reichsäbte"],
        ["Mittel", "Ausstattung mit Land und Rechten"],
        ["Vorteil", "Ämter nicht vererbbar → königsnahe Güter"],
        ["Begriff", "ottonisch-salisches Reichskirchensystem"],
        ["Kritik", "Geschlossenheit des „Systems“ umstritten"],
        ["Leittext", "Schieffer 1998"],
        ["Parent", "Otto der Große"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Kern aus dem Boss-Quiz: Die Ottonen stützen sich besonders auf **Bischöfe und Reichsäbte** – nicht auf Städte, Söldner oder Hanse.",
    },
    {
      type: "p",
      text: "Für Spielerinnen und Spieler reicht die harte Kante: Ausstattung, Nicht-Vererblichkeit, Fachbegriff, Kritik. Der Rest erklärt, warum das später zum Investiturstreit führt.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Drei Säulen: Ausstattung · Nicht-Vererblichkeit · Begriff mit Kritik (Schieffer).",
    },
    { type: "h2", id: "ausstattung", text: "Land und Rechte für Geistliche" },
    {
      type: "figure",
      src: "/articles/reichskirche/ausstattung.jpg",
      alt: "König stattet Bischöfe und Reichsäbte mit Land und Rechten aus",
      width: 1200,
      height: 675,
      caption: "Ausstattung: Land und Rechte – politische und wirtschaftliche Bindung.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Die Ottonen statteten **Bischöfe und Reichsäbte** mit **Land und Rechten** aus. Diese Herren verwalteten Güter, boten dem König Ressourcen und waren in Ritualen und Politik präsent.",
    },
    {
      type: "p",
      text: "Für den König war das attraktiv: Ein loyaler Bischof konnte Grafschaften und Abgaben besser absichern als ein erblicher Herzog, der eine eigene Dynastie baut.",
    },
    {
      type: "p",
      text: "Quiz: Ausstattung = **Land und Rechte** – nicht „nur Titel“, nicht Schiffe, nicht Runen.",
    },
    { type: "h2", id: "nicht-vererbbar", text: "Warum Nicht-Vererblichkeit zählt" },
    {
      type: "figure",
      src: "/articles/reichskirche/nicht-vererbbar.jpg",
      alt: "Vergleich: erbliches Herzogtum versus nicht vererbbares Bischofsamt",
      width: 1200,
      height: 675,
      caption: "Geistliche Ämter nicht vererbbar – Güter bleiben königsnah.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Geistliche Ämter wurden **nicht vererbt**. Starb ein Bischof, fiel die Vergabe des Amtes (und damit der verbundenen Güter) wieder in den Einflussbereich des Königs – zumindest in der ottonisch-salischen Praxis, bevor der Investiturstreit das neu verhandelte.",
    },
    {
      type: "p",
      text: "Weltliche Herzogtümer dagegen tendierten zur Erblichkeit. Genau deshalb wurden Bischöfe zu **Stützen des Königs** – ein struktureller Vorteil der Reichskirche.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Güter bleiben dem König verbunden, **weil geistliche Ämter nicht vererbt wurden** – nicht weil Städte fehlten oder Rom sie kaufte.",
    },
    {
      type: "callout",
      title: "Späterer Konflikt",
      text: "Was hier als Stütze erscheint, wird im Investiturstreit zum Streitobjekt: Wer setzt Bischöfe ein – König oder Papst? Folge 4 nimmt Canossa und das Wormser Konkordat auf.",
    },
    { type: "h2", id: "begriff", text: "„System“ – und die Kritik" },
    {
      type: "figure",
      src: "/articles/reichskirche/begriff.jpg",
      alt: "Gelehrte debattieren den Begriff des ottonisch-salischen Reichskirchensystems",
      width: 1200,
      height: 675,
      caption: "Fachbegriff mit Kritik: Wie geschlossen war das „System“ wirklich?",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Die Forschung spricht vom **„ottonisch-salischen Reichskirchensystem“**. Der Begriff fasst Praxis und Politik zusammen – suggeriert aber auch Geschlossenheit und Plan.",
    },
    {
      type: "p",
      text: "**Rudolf Schieffer** (1998) hat den geschichtlichen Ort dieser Politik scharf befragt: Wie systematisch war das wirklich? Für Schule gilt: Das Modell erklärt viel – aber es war kein modernes Organisationshandbuch.",
    },
    {
      type: "p",
      text: "Quiz: Fachbegriff = **ottonisch-salisches Reichskirchensystem**; Kritik = **Geschlossenheit des Modells**.",
    },
    { type: "h2", id: "warum", text: "Warum das zu Otto gehört" },
    {
      type: "p",
      text: "Ohne Reichskirche bleibt Ottos Magdeburg-Gründung und die Kaiserpolitik unvollständig. Kirche und Königtum greifen ineinander – bis die Reformbewegung des 11. Jahrhunderts den Laieneinfluss angreift.",
    },
    {
      type: "p",
      text: "Drei Punkte: Ausstattung – Nicht-Vererblichkeit – Begriff mit Kritik. Späterer Konflikt = **Investiturstreit**. Dann: Wissen beweisen.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Als Nächstes: Theophanu und die späten Ottonen. Später: Heinrich III., Reformpäpste und Canossa – wenn die Stütze zum Konflikt wird.",
    },
    {
      type: "callout",
      title: "Parent",
      text: "Zurück zur Kaiserpolitik: [Otto der Große](/spiel/epoche/epoche-02/artikel/otto-grosse).",
    },
  ],
  faq: [
    { q: "Worauf stützten sich die Ottonen besonders?", a: "Auf Bischöfe und Reichsäbte." },
    { q: "Warum blieben Kirchengüter dem König verbunden?", a: "Weil geistliche Ämter nicht vererbt wurden." },
    { q: "Was bedeutet „Reichskirchensystem“?", a: "Die ottonisch-salische Praxis, Bischöfe und Reichsäbte mit Land und Rechten auszustatten und politisch einzubinden." },
    { q: "Ist der Begriff unumstritten?", a: "Nein – die Geschlossenheit des „Systems“ wird kritisch diskutiert (u. a. Schieffer 1998)." },
    { q: "Zu welchem Parent-Artikel gehört diese Vertiefung?", a: "Zu Otto dem Großen." },
    { q: "Womit wurden Bischöfe und Reichsäbte ausgestattet?", a: "Mit Land und Rechten." },
    { q: "Welcher Konflikt stellt später die Königseinsetzung infrage?", a: "Der Investiturstreit." },
    { q: "Wer kritisierte die Geschlossenheit des „Systems“?", a: "Unter anderem Rudolf Schieffer (1998)." },
  ],
  sources: [
    "Schieffer, R.: Der geschichtliche Ort der ottonisch-salischen Reichskirchenpolitik, 1998",
    "Deutsche Eroberung Lexikon: Saison 02 / Folge 1",
  ],
  questions: [
    q("Worauf stützten sich die Ottonen besonders?", ["Auf Städte", "Auf Bischöfe und Reichsäbte", "Auf Söldner", "Auf die Hanse"], 1, "Das sogenannte Reichskirchensystem."),
    q("Womit statteten die Ottonen Bischöfe und Reichsäbte aus?", ["Nur mit Titeln", "Mit Land und Rechten", "Nur mit Schiffen", "Nur mit Runen"], 1, "Politische und wirtschaftliche Ausstattung."),
    q("Warum blieben diese Güter dem König verbunden?", ["Weil Städte fehlten", "Weil geistliche Ämter nicht vererbt wurden", "Weil Rom sie kaufte", "Weil es keine Herzöge gab"], 1, "Im Gegensatz zu erblichen Herzogtümern."),
    q("Wie nennt die Forschung dieses Modell oft?", ["Hansebund", "Ottonisch-salisches Reichskirchensystem", "Westfälischer Friede", "Goldene Bulle"], 1, "Ein Fachbegriff mit Diskussion."),
    q("Was wird am Begriff „System“ kritisiert?", ["Dass es keine Bischöfe gab", "Die Geschlossenheit des Modells", "Dass Otto kein König war", "Dass Magdeburg fehlt"], 1, "Schieffer und andere hinterfragen die Systematik."),
    q("Welche Ämter waren typische Stützen des Königs?", ["Nur Kaufleute", "Bischöfe und Reichsäbte", "Nur Wikinger", "Nur Konsuln"], 1, "Geistliche Reichsfürsten."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Theophanu", "Otto der Große", "Canossa", "Barbarossa"], 1, "Vertiefung von Folge 1."),
    q("Welcher Konflikt stellt später die Königseinsetzung von Bischöfen infrage?", ["Hansekrieg", "Investiturstreit", "Dreißigjähriger Krieg", "Bauernkrieg"], 1, "Canossa und Wormser Konkordat."),
  ],
  body: [
    "Die Ottonen statteten Bischöfe und Reichsäbte mit Land und Rechten aus. Da geistliche Ämter nicht vererbt wurden, blieben diese Güter dem König verbunden.",
    "Die Forschung spricht vom „ottonisch-salischen Reichskirchensystem“ – ein Begriff, dessen Geschlossenheit heute kritisch diskutiert wird.",
  ],
};
