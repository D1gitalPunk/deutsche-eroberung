import { q } from "@/data/helpers";

/** SEO long-form article: Der Große Kurfürst (Saison 05 / Folge 2) */
export const ARTICLE_GROSSER_KURFUERST = {
  id: "grosser-kurfuerst",
  episode: "e05-2",
  parent: null,
  title: "Der Große Kurfürst",
  headline: "Friedrich Wilhelm 1640–1688: Heer, Peuplierung, Brandenburg-Preußen",
  summary:
    "Friedrich Wilhelm von Brandenburg (1640–1688), der „Große Kurfürst“, baute nach dem Dreißigjährigen Krieg ein stehendes Heer auf, förderte die Peuplierung und legte mit dem Edikt von Potsdam 1685 die Basis für Brandenburg-Preußen.",
  seo: {
    title: "Großer Kurfürst Friedrich Wilhelm 1640–1688 | Deutsche Eroberung",
    description:
      "Friedrich Wilhelm von Brandenburg: stehendes Heer, Peuplierung, Edikt von Potsdam 1685, Fehrbellin 1675 – Aufstieg Brandenburg-Preußens erklärt.",
    image: "/articles/grosser-kurfuerst/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wer war der Große Kurfürst?",
    text:
      "Friedrich Wilhelm (1640–1688), Kurfürst von Brandenburg, gilt als Begründer der brandenburgisch-preußischen Macht. Er schuf ein stehendes Heer, warb Siedler an (Peuplierung) und nahm 1685 mit dem Edikt von Potsdam hugenottische Flüchtlinge auf.",
  },
  takeaways: [
    "Friedrich Wilhelm regierte Brandenburg 1640–1688; Beiname „Großer Kurfürst“.",
    "Er baute ein stehendes Heer auf – Kern der späteren preußischen Militärmacht.",
    "Peuplierung: Ansiedlung von Siedlern nach Kriegsverwüstung.",
    "Edikt von Potsdam 1685: Aufnahme französischer Hugenotten.",
    "1675 Sieg bei Fehrbellin gegen Schweden.",
  ],
  glossary: [
    { term: "Großer Kurfürst", text: "Beiname Friedrich Wilhelms von Brandenburg (1640–1688)." },
    { term: "Peuplierung", text: "Politik der Wiederbesiedlung und Bevölkerungsförderung nach dem Krieg." },
    { term: "Edikt von Potsdam", text: "1685: Angebot an französische Hugenotten, sich in Brandenburg anzusiedeln." },
    { term: "Fehrbellin", text: "Schlacht 1675; Sieg Brandenburg-Preußens über schwedische Truppen." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/grosser-kurfuerst/hero.jpg",
      alt: "Großer Kurfürst Friedrich Wilhelm: Heer, Peuplierung und Brandenburg-Preußen",
      width: 1200,
      height: 675,
      caption: "1640–1688 – Aufbau nach Westfalen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach **1648** lag Brandenburg schwer verwüstet. Kurfürst **Friedrich Wilhelm** (reg. **1640–1688**) machte aus dem zersplitterten Besitz eine handlungsfähige Macht – später „**Großer Kurfürst**“ genannt.",
    },
    {
      type: "p",
      text: "Folge 2 der [Saison Absolutismus & Aufstieg Preußens](/spiel/epoche/epoche-05), nach dem [Westfälischen Frieden](/spiel/epoche/epoche-05/artikel/westfaelischer-friede). Die **Landeshoheit** gab ihm Spielraum für Heer und Verwaltung.",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Clark, C.: Preußen. Aufstieg und Niedergang (2007)** und **Opgenoorth, E.: Friedrich Wilhelm, der Große Kurfürst (1971/78)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Stehendes Heer** – **Peuplierung** – **Fehrbellin 1675** – **Edikt von Potsdam 1685** – **Brandenburg-Preußen**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Friedrich Wilhelm** (Großer Kurfürst) ≠ **Friedrich Wilhelm I.** (Soldatenkönig 1713–1740) ≠ **Friedrich II.** (1740–1786).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Friedrich Wilhelm" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Person", "Friedrich Wilhelm von Brandenburg"],
        ["Beiname", "Großer Kurfürst"],
        ["Regierungszeit", "1640–1688"],
        ["Kernpolitik", "Stehendes Heer, Peuplierung, Merkantilismus"],
        ["Edikt von Potsdam", "1685 – Aufnahme der Hugenotten"],
        ["Schlacht", "Fehrbellin 1675 gegen Schweden"],
      ],
    },
    {
      type: "p",
      text: "Sein Territorium umfasste Brandenburg, Teile Preußens und weitere Streubesitze – die Basis für **Brandenburg-Preußen**.",
    },
    {
      type: "p",
      text: "Quiz: Vornamen des Großen Kurfürsten? → **Friedrich Wilhelm** – nicht Friedrich II., nicht Wilhelm I. als Herrscher dieser Epoche.",
    },
    {
      type: "p",
      text: "Quiz: Regierungszeit? → **1640–1688** – nicht 1701–1713 (Friedrich I. als König), nicht 1740–1786 (Friedrich II.).",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: 1640–1688 · stehendes Heer · Peuplierung · Potsdam 1685 und Fehrbellin 1675.",
    },
    {
      type: "p",
      text: "Er regierte über einen Großteil des **Dreißigjährigen Kriegs** und die Wiederaufbauzeit – Westfalen **1648** fällt in seine Regierungsmitte, nicht an ihr Ende.",
    },
    { type: "h2", id: "heer", text: "Stehendes Heer" },
    {
      type: "figure",
      src: "/articles/grosser-kurfuerst/heer.jpg",
      alt: "Stehendes Heer unter dem Großen Kurfürsten Friedrich Wilhelm von Brandenburg",
      width: 1200,
      height: 675,
      caption: "Dauerhaft unter Waffen – preußisches Erbe.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Statt nur Söldner für den Kriegsfall anzuwerben, baute Friedrich Wilhelm ein **stehendes Heer** auf: dauerhaft unter Waffen, vom Landesherrn finanziert und geführt.",
    },
    {
      type: "p",
      text: "Das Heer sicherte innere Ordnung und äußere Verhandlungsmacht. Es wurde zum Markenzeichen der späteren preußischen Politik – unter seinem Enkel **Friedrich Wilhelm I.** noch ausgebaut.",
    },
    {
      type: "p",
      text: "Quiz: „Was baute er dauerhaft auf?“ → **Ein stehendes Heer** – nicht nur Flotte, nicht nur Universitäten, nicht nur Hanse.",
    },
    {
      type: "p",
      text: "Das stehende Heer knüpft an die **Landeshoheit** von Westfalen: Wer Territorium und Steuern kontrolliert, kann Soldaten dauerhaft halten.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Großer Kurfürst** = Heer als Fundament – **Soldatenkönig** = Kantonsystem und „Lange Kerls“ eine Generation später.",
    },
    {
      type: "p",
      text: "Fehrbellin **1675** zeigt die militärische Wirkung – aber der **Aufbau** des Heeres ist die langfristigere Leistung für Preußen.",
    },
    { type: "h2", id: "peuplierung", text: "Peuplierung und Hugenotten" },
    {
      type: "figure",
      src: "/articles/grosser-kurfuerst/peuplierung.jpg",
      alt: "Peuplierung und Edikt von Potsdam 1685: Hugenotten in Brandenburg",
      width: 1200,
      height: 675,
      caption: "1685 – Siedler und Handwerk.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Peuplierung** meint die gezielte Ansiedlung von Menschen in entvölkerten Gebieten. Handwerker, Bauern und Flüchtlinge sollten Wirtschaft und Steuerkraft stärken.",
    },
    {
      type: "p",
      text: "Nach der Aufhebung des Edikts von Nantes in Frankreich (1685) bot das **Edikt von Potsdam** denselben Jahres **französischen Hugenotten** Schutz und Ansiedlung in Brandenburg. Viele brachten Handwerk und Gewerbe mit.",
    },
    {
      type: "p",
      text: "Quiz: „Was bedeutet Peuplierung?“ → **Ansiedlung von Siedlern zur Bevölkerungsförderung** – nicht nur Steuererhöhung, nicht Abschaffung der Armee.",
    },
    {
      type: "p",
      text: "Quiz: „Wann Edikt von Potsdam?“ → **1685** – nicht 1648 (Westfalen), nicht 1675 (Fehrbellin), nicht 1701 (Krönung).",
    },
    {
      type: "p",
      text: "Quiz: „Wen nahm Potsdam besonders auf?“ → **Französische Hugenotten** – nach Aufhebung des Edikts von Nantes in Frankreich.",
    },
    {
      type: "p",
      text: "Peuplierung ist **Merkantilismus** und Demographiepolitik: Mehr Einwohner = mehr Produktion, mehr Steuern, mehr Rekruten fürs Heer.",
    },
    {
      type: "callout",
      title: "Zwei Daten",
      text: "**1675 Fehrbellin** (Militär) und **1685 Potsdam** (Zuwanderung) – beide gehören zur großen Kurfürst-Epoche.",
    },
    { type: "h2", id: "fehrbellin", text: "Fehrbellin 1675" },
    {
      type: "figure",
      src: "/articles/grosser-kurfuerst/fehrbellin.jpg",
      alt: "Schlacht bei Fehrbellin 1675: Brandenburg gegen Schweden",
      width: 1200,
      height: 675,
      caption: "1675 – Sieg über Schweden.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Im Nordischen Krieg siegte Brandenburg **1675** bei **Fehrbellin** über schwedische Truppen. Der Erfolg stärkte das Ansehen des Kurfürsten und seines Heeres.",
    },
    {
      type: "p",
      text: "Militärisch und propagandistisch wurde Fehrbellin zum Symbol: Brandenburg war kein bloßer Statistenstaat mehr.",
    },
    {
      type: "p",
      text: "Quiz: „Wo 1675?“ → **Fehrbellin gegen Schweden** – nicht Lützen (Gustav Adolf 1632), nicht Rossbach/Leuthen (Friedrich II.).",
    },
    {
      type: "p",
      text: "Schweden war im 17. Jahrhundert wiederholt Gegner Brandenburgs – Fehrbellin ist der Merksatz-Sieg des Großen Kurfürsten, nicht des Soldatenkönigs.",
    },
    {
      type: "callout",
      title: "Territorium merken",
      text: "Quiz: „Welches Territorium prägte er?“ → **Brandenburg-Preußen** – nicht Bayern allein, nicht nur die Schweiz.",
    },
    {
      type: "p",
      text: "Clark deutet Fehrbellin als Wendepunkt im **Selbstverständnis** Brandenburgs: vom verwundeten Territorium zur **militärisch ernstzunehmenden** Macht.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Der Enkel **Friedrich I.** lässt sich 1701 in Königsberg zum **König in Preußen** krönen. Folge 3: [König in Preußen](/spiel/epoche/epoche-05/artikel/koenig-in-preussen).",
    },
    {
      type: "p",
      text: "Ohne Westfälische Landeshoheit, ohne Heer und ohne Zuwanderung wäre die Krönung von 1701 politisch kaum denkbar – der Große Kurfürst legt das Fundament.",
    },
    {
      type: "p",
      text: "Drei Punkte: **stehendes Heer** – **Peuplierung und Potsdam 1685** – **Fehrbellin 1675**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wer war der Große Kurfürst?", a: "Friedrich Wilhelm von Brandenburg, reg. 1640–1688." },
    { q: "Was ist Peuplierung?", a: "Gezielte Wiederbesiedlung und Bevölkerungsförderung." },
    { q: "Wann wurde das Edikt von Potsdam erlassen?", a: "1685." },
    { q: "Wo siegte Brandenburg 1675?", a: "Bei Fehrbellin gegen Schweden." },
  ],
  sources: [
    "Clark, C.: Preußen. Aufstieg und Niedergang, 2007",
    "Opgenoorth, E.: Friedrich Wilhelm, der Große Kurfürst, 1971/78",
    "Deutsche Eroberung Lexikon: Saison 05 / Großer Kurfürst",
  ],
  questions: [
    q("Wie hieß der „Große Kurfürst“ mit Vornamen?", ["Friedrich Wilhelm", "Friedrich II.", "Wilhelm I.", "August der Starke"], 0, "Kurfürst von Brandenburg 1640–1688."),
    q("Wann regierte der Große Kurfürst?", ["1517–1546", "1640–1688", "1701–1713", "1740–1786"], 1, "Nach und während des Dreißigjährigen Kriegs."),
    q("Was baute er dauerhaft auf?", ["Nur eine Flotte", "Ein stehendes Heer", "Nur Universitäten", "Nur die Hanse"], 1, "Kern späterer preußischer Militärmacht."),
    q("Was bedeutet Peuplierung?", ["Nur Steuererhöhung", "Ansiedlung von Siedlern zur Bevölkerungsförderung", "Abschaffung der Armee", "Papstwahl"], 1, "Nach der Kriegsverwüstung."),
    q("Wann wurde das Edikt von Potsdam erlassen?", ["1648", "1675", "1685", "1701"], 2, "Aufnahme französischer Hugenotten."),
    q("Wen nahm das Edikt von Potsdam besonders auf?", ["Nur Osmanen", "Französische Hugenotten", "Nur Schweden", "Nur Habsburger"], 1, "Nach Aufhebung des Edikts von Nantes."),
    q("Wo siegte Brandenburg 1675?", ["Bei Lützen", "Bei Fehrbellin", "Bei Rossbach", "Bei Leuthen"], 1, "Gegen schwedische Truppen."),
    q("Welches Territorium prägte er entscheidend?", ["Bayern allein", "Brandenburg-Preußen", "Nur die Schweiz", "Nur Sachsen"], 1, "Basis für den späteren Aufstieg."),
  ],
  body: [
    "Friedrich Wilhelm von Brandenburg (1640–1688), der Große Kurfürst, baute ein stehendes Heer auf und förderte die Peuplierung.",
    "Mit dem Edikt von Potsdam 1685 nahm er Hugenotten auf; 1675 siegte er bei Fehrbellin.",
  ],
};