import { q } from "@/data/helpers";

/** SEO long-form article: Karls Eroberungen (Saison 01 / Folge 3) */
export const ARTICLE_KARL_FELDZUEGE = {
  id: "karl-feldzuege",
  episode: "e01-3",
  parent: null,
  title: "Karls Eroberungen",
  headline: "Karls Feldzüge: Langobarden 774, Awaren, Roncesvalles 778",
  summary:
    "Karl (747/748–814) wird 768 König, ab 771 allein. 774 erobert er das Langobardenreich, in den 790ern zerschlagen Franken das Awarenreich; 778 fällt die Nachhut bei Roncesvalles – Stoff des Rolandslieds. Die Sachsenkriege vertieft der Folgeartikel.",
  seo: {
    title: "Karl der Grosse Feldzuege: 774, Awaren, Roland 778 | Deutsche Eroberung",
    description:
      "Karls Eroberungen: Koenig ab 768, Langobarden 774, Awarenreich in den 790ern, Niederlage Roncesvalles 778 und Rolandslied – Feldzugsbogen der Karolingerzeit.",
    image: "/articles/karl-feldzuege/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-05",
  },
  takeaways: [
    "Karl wird 768 König (mit Karlmann), ab 771 alleiniger Herrscher.",
    "774 erobert er das Langobardenreich und nennt sich auch König der Langobarden.",
    "In den 790er Jahren zerschlagen fränkische Heere das Awarenreich im Donauraum.",
    "778 erleidet die Nachhut bei Roncesvalles eine Niederlage – Stoff des Rolandslieds.",
    "Die langen Sachsenkriege (772–804) haben einen eigenen Vertiefungsartikel.",
  ],
  glossary: [
    { term: "Langobarden", text: "Germanisches Reich in Italien; 774 von Karl erobert (Pavia)." },
    { term: "Awaren", text: "Reitervolk im Donauraum; ihr Reich wird in den 790ern von Franken zerschlagen." },
    { term: "Roncesvalles", text: "Pyrenäenpass; 778 Untergang der fränkischen Nachhut – Kern des Rolandslieds." },
    { term: "Rolandslied", text: "Altfranzösisches Epos über den Tod Rolands; literarische Nachwirkung von 778." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/karl-feldzuege/hero.jpg",
      alt: "Fränkisches Heer Karls des Großen auf einem Höhenzug über weite Flusslandschaften",
      width: 1200,
      height: 675,
      caption: "Ein Reich wächst – von den Pyrenäen bis zur Elbe.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach [Pippin 751](/spiel/epoche/epoche-01/artikel/pippin) kommt der Sohn, der das Frankenreich sprengt: **Karl** (747/748–814). Folge 3 der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01) öffnet mit dem großen Feldzugsbogen – Italien, Donau, Pyrenäen.",
    },
    {
      type: "p",
      text: "Die **Sachsenkriege** sind der längste Schatten dieses Kapitels. Sie haben einen eigenen Artikel: [Die Sachsenkriege (772–804)](/spiel/epoche/epoche-01/artikel/sachsenkriege). Hier: Königswerdung, Langobarden, Awaren, Roland.",
    },
    {
      type: "p",
      text: "Merkspruch: **768** König, **774** Langobarden, **790er** Awaren, **778** Roncesvalles/Roland.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Karls Feldzüge" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Koenig ab", "768 (mit Karlmann), ab 771 allein"],
        ["Italien", "774 Langobardenreich / Koenig der Langobarden"],
        ["Donau", "790er: Awarenreich zerschlagen, Schatz"],
        ["Pyrenaeen", "778 Roncesvalles, Nachhut, Rolandslied"],
        ["Vertiefung", "Sachsenkriege 772-804 (eigener Artikel)"],
        ["Lebenszeit", "747/748-814"],
      ],
    },
    {
      type: "p",
      text: "„Vom Ebro bis zur Elbe“ ist Bildsprache für die Spannweite: Spanienfeldzug und sächsische Ostgrenze rahmen ein Imperium, das noch kein modernes Europa ist – aber dessen Maßstab setzt.",
    },
    { type: "h2", id: "koenig", text: "768/771: König werden" },
    {
      type: "p",
      text: "**768** wird Karl König der Franken – zunächst gemeinsam mit seinem Bruder **Karlmann**. Nach Karlmanns Tod **771** regiert Karl allein. Die Doppelherrschaft endet; die Solo-Expansion beginnt.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Königswerdung **768**, nicht 751 (das war Pippin) und nicht 800 (Kaiserkrönung).",
    },
    {
      type: "callout",
      title: "Namen",
      text: "Karl der Grosse / Charlemagne – der Beiname kommt spaeter. In den Quellen ist er rex Francorum, bald auch rex Langobardorum, spaeter imperator.",
    },
    { type: "h2", id: "langobarden", text: "774: Das Langobardenreich" },
    {
      type: "figure",
      src: "/articles/karl-feldzuege/langobarden.jpg",
      alt: "Belagerung Pavias 774: fränkisches Heer vor der langobardischen Hauptstadt",
      width: 1200,
      height: 675,
      caption: "774: Nach der Belagerung Pavias – Karl wird König der Langobarden.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**774** erobert Karl das **Langobardenreich** in Italien (Belagerung von **Pavia**). Fortan führt er auch den Titel **König der Langobarden**. Der Papst gewinnt einen Schutzherrn – die Linie der Pippinschen Schenkung setzt sich fort.",
    },
    {
      type: "p",
      text: "Italien wird karolingisch geprägt. Für Schule und Quiz: Jahr **774**, Volk **Langobarden**, Titel **König der Langobarden**.",
    },
    {
      type: "p",
      text: "Nicht verwechseln mit der späteren Kaiserkrönung 800 – Eroberung und Kaisertum sind zwei Stufen.",
    },
    { type: "h2", id: "awaren", text: "Die 790er: Awaren und Donau" },
    {
      type: "p",
      text: "In den **790er Jahren** zerschlagen fränkische Heere das Reich der **Awaren** im Donauraum und erbeuten den legendären **Awarenschatz**. Der Osten öffnet sich für fränkische Kontrolle und Mission.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: Awaren ≠ Ungarn (die kommen später), und nicht mit Tours/Poitiers 732 vermischen.",
    },
    {
      type: "p",
      text: "Der Schatz wird in den Quellen als Sensationsfund erzählt – Symbol für den Ruin einer Reitermacht und den Reichtum, der nach Westen fließt.",
    },
    { type: "h2", id: "roncesvalles", text: "778: Roncesvalles und das Rolandslied" },
    {
      type: "figure",
      src: "/articles/karl-feldzuege/roncesvalles.jpg",
      alt: "Hinterhalt bei Roncesvalles 778 in einem Pyrenäenpass",
      width: 1200,
      height: 675,
      caption: "778: Die Nachhut fällt in den Pyrenäen – Stoff für das Rolandslied.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**778** erleidet die fränkische **Nachhut** in den Pyrenäen bei **Roncesvalles** eine Niederlage. Der Markgraf **Roland** fällt – und wird Jahrhunderte später Held des **Rolandslieds**.",
    },
    {
      type: "p",
      text: "Historisch: ein Rückzugsgefecht nach einem Spanienzug. Literarisch: Verrat, Horn, Heldentod. Fürs Quiz beides trennen – aber die Brücke nennen: **778 → Rolandslied**.",
    },
    {
      type: "p",
      text: "Nicht verwechseln mit dem Nibelungenlied (Burgunder/436-Kern) – anderes Epos, anderer historischer Kern.",
    },
    { type: "h2", id: "sachsen", text: "Ausblick: Sachsenkriege" },
    {
      type: "p",
      text: "Parallel und länger als alles andere laufen die **Sachsenkriege (772–804)** – Irminsul, Verden, Widukind. Details: [Die Sachsenkriege](/spiel/epoche/epoche-01/artikel/sachsenkriege).",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – 768/771 König. Zweitens – 774 Langobarden. Drittens – 790er Awaren, 778 Roncesvalles/Roland. Dann: Wissen beweisen.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? Die Fragen prüfen Jahre und Schauplätze – und trennen Langobarden, Awaren und Roland voneinander.",
    },
  ],
  faq: [
    {
      q: "Wann wurde Karl König der Franken?",
      a: "768; zunächst gemeinsam mit Karlmann, ab 771 allein.",
    },
    {
      q: "Welches Reich eroberte Karl 774 in Italien?",
      a: "Das Langobardenreich; danach nannte er sich auch König der Langobarden.",
    },
    {
      q: "Was geschah in den 790er Jahren im Donauraum?",
      a: "Fränkische Heere zerschlugen das Awarenreich und erbeuteten den Awarenschatz.",
    },
    {
      q: "Was ist Roncesvalles 778?",
      a: "Niederlage der fränkischen Nachhut in den Pyrenäen; historischer Kern des Rolandslieds.",
    },
    {
      q: "Welches Epos geht auf 778 zurück?",
      a: "Das Rolandslied.",
    },
    {
      q: "Wo stehen die Sachsenkriege?",
      a: "Als Vertiefung in einem eigenen Artikel (772–804).",
    },
    {
      q: "Wie spannt man Karls Reich bildlich?",
      a: "Vom Ebro bis zur Elbe – Westgrenze Spanienzug, Ostgrenze Sachsen/Elbe.",
    },
  ],
  sources: [
    "Einhard, Vita Karoli Magni",
    "Fried, J.: Karl der Große, 2013",
    "Becher, M.: Karl der Große, 2014",
    "Deutsche Eroberung Lexikon: Saison 01 / Folge 3",
  ],
  questions: [
    q("Wann wurde Karl König der Franken?", ["751", "768", "774", "800"], 1, "Zunächst gemeinsam mit seinem Bruder Karlmann."),
    q("Welches Reich eroberte Karl 774 in Italien?", ["Ostgoten", "Langobarden", "Byzanz", "Vandalen"], 1, "Nach der Belagerung von Pavia."),
    q("Welches Reich im Donauraum zerschlugen die Franken in den 790ern?", ["Das Awarenreich", "Das Bulgarenreich", "Das Grossmaehrische Reich", "Das Ungarnreich"], 0, "Sie erbeuteten den Awarenschatz."),
    q("Welches Epos geht auf die Niederlage 778 bei Roncesvalles zurück?", ["Nibelungenlied", "Rolandslied", "Parzival", "Hildebrandslied"], 1, "Der Markgraf Roland fiel in den Pyrenäen."),
    q("Ab wann regierte Karl allein?", ["768", "771", "774", "800"], 1, "Nach dem Tod Karlmanns."),
    q("Wie nannte sich Karl nach 774 zusätzlich?", ["Nur Herzog", "Koenig der Langobarden", "Nur Papst", "Nur Konsul"], 1, "Titel nach der Italien-Eroberung."),
    q("Was passierte 778 in den Pyrenäen?", ["Kaiserkrönung", "Niederlage der Nachhut bei Roncesvalles", "Taufe Widukinds", "Vertrag von Verdun"], 1, "Stoff des Rolandslieds."),
    q("Welcher Artikel vertieft die Sachsenkriege?", ["Pippin 751", "Sachsenkriege 772-804", "Lex Salica", "Koeln 321"], 1, "Eigene Vertiefung in Folge 3."),
  ],
  body: [
    "Karl (747/748–814) wurde 768 König, zunächst gemeinsam mit seinem Bruder Karlmann, ab 771 allein. 774 eroberte er das Langobardenreich in Italien und nannte sich fortan auch „König der Langobarden“.",
    "In den 790er Jahren zerschlugen fränkische Heere das Reich der Awaren im Donauraum und erbeuteten deren legendären Schatz. 778 erlitt die Nachhut in den Pyrenäen bei Roncesvalles eine Niederlage – Stoff des Rolandslieds.",
  ],
};
