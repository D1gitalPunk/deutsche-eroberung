import { q } from "@/data/helpers";

/** SEO long-form article: Sachsenkriege (Saison 01 / Folge 3) */
export const ARTICLE_SACHSENKRIEGE = {
  id: "sachsenkriege",
  episode: "e01-3",
  parent: "karl-feldzuege",
  title: "Die Sachsenkriege (772–804)",
  headline: "Sachsenkriege: Irminsul 772, Verden 782, Widukind 785",
  summary:
    "772 zerstören die Franken die Irminsul. Über 30 Jahre folgen Krieg, Aufstände und Zwangschristianisierung. 782 nennen die Reichsannalen 4500 Hinrichtungen in Verden (umstritten); 785 lässt sich Widukind taufen. Bis 804 dauert der Konflikt.",
  seo: {
    title: "Sachsenkriege 772-804: Irminsul, Verden, Widukind | Deutsche Eroberung",
    description:
      "Sachsenkriege Karls des Grossen: Irminsul 772, ueber 30 Jahre Krieg, Verdener Blutgericht 782 umstritten, Taufe Widukinds 785, Ende um 804.",
    image: "/articles/sachsenkriege/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-05",
  },
  takeaways: [
    "Die Sachsenkriege dauerten von 772 bis 804 – über 30 Jahre.",
    "772 zerstörten die Franken das sächsische Heiligtum Irminsul.",
    "782 sprechen die Reichsannalen von 4500 Hinrichtungen in Verden; Zahl und Ablauf sind umstritten.",
    "785 ließ sich der Sachsenführer Widukind taufen; Karl soll Taufpate gewesen sein.",
    "Es ging um Herrschaft, Zwangschristianisierung und die Ostgrenze des Frankenreichs.",
  ],
  glossary: [
    { term: "Irminsul", text: "Sächsisches Heiligtum; 772 von Franken zerstört. Genauer Standort unbekannt." },
    { term: "Verden 782", text: "Laut Reichsannalen Massenhinrichtung von Sachsen; Zahl (4500) und Ablauf in der Forschung umstritten." },
    { term: "Widukind", text: "Führender Sachsenwiderstand; 785 Taufe, traditionell mit Karl als Taufpate." },
    { term: "Zwangschristianisierung", text: "Durchsetzung der Taufe und Zerstörung alter Kulte unter militärischem Druck." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/sachsenkriege/hero.jpg",
      alt: "Sachsenkriege: fränkische Kolonne und Sachsen im norddeutschen Wald",
      width: 1200,
      height: 675,
      caption: "Der längste Krieg Karls – Wald, Aufstand, Mission.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "In [Karls Eroberungen](/spiel/epoche/epoche-01/artikel/karl-feldzuege) öffnet Folge 3 Italien, Awaren und Roland. Hier liegt der schwerste Teil: die **Sachsenkriege (772–804)** – Parent-Vertiefung desselben Feldzugsbogens in der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01).",
    },
    {
      type: "p",
      text: "Drei Stationen tragen das Quiz: **Irminsul 772**, **Verden 782** (umstritten), **Widukind 785**. Der Rest ist Dauer: Aufstand, Strafexpedition, Mission, wieder Aufstand.",
    },
    {
      type: "p",
      text: "Tonfall: klar, nicht spekulativ-heldisch. Karl expandiert. Sachsen wehren sich. Die Quellen sind fränkisch – und parteiisch.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Sachsenkriege" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Zeitraum", "772-804 (ueber 30 Jahre)"],
        ["Startsignal", "772 Zerstoerung der Irminsul"],
        ["782", "Verden: Reichsannalen nennen 4500 - umstritten"],
        ["785", "Taufe Widukinds"],
        ["Gegnerbild", "Sachsen / Fuehrer Widukind"],
        ["Mittel", "Krieg, Geiseln, Zwangschristianisierung"],
        ["Parent", "Karls Eroberungen"],
      ],
    },
    {
      type: "p",
      text: "„Über 30 Jahre“ ist der Schul-Merksatz. Einzelkampagnen und Friedensschlüsse unterbrechen, beenden den Konflikt aber erst um **804**.",
    },
    { type: "h2", id: "irminsul", text: "772: Die Irminsul fällt" },
    {
      type: "figure",
      src: "/articles/sachsenkriege/irminsul.jpg",
      alt: "Zerstörung des Heiligtums Irminsul 772 durch fränkische Soldaten",
      width: 1200,
      height: 675,
      caption: "772: Das Heiligtum Irminsul wird zerstört – genauer Ort unbekannt.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**772** zerstören die Franken das sächsische Heiligtum **Irminsul**. Wo genau, wissen wir nicht. Symbolisch ist der Schlag klar: Kultzentrum weg, fränkische Macht da.",
    },
    {
      type: "p",
      text: "Nicht verwechseln mit der **Donareiche** bei Geismar (**723**, Bonifatius). Andere Zeit, anderer Raum, anderes Heiligtum.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Jahr **772**, Objekt **Irminsul**, Akteur **Franken unter Karl**.",
    },
    {
      type: "callout",
      title: "Quellenlage",
      text: "Wir sehen die Kriege vor allem durch fränkische Annalen. Sachsenstimmen fehlen weitgehend. Deshalb: Fakten nennen, Zahlen mit Vorbehalt lesen.",
    },
    { type: "h2", id: "dauer", text: "Krieg als Wiederholungsschleife" },
    {
      type: "p",
      text: "Nach 772 folgt kein schneller Sieg. Sachsen erheben sich erneut, Karl zieht wieder, Geiseln und Garnisonen wechseln die Seiten der Grenze. **Zwangschristianisierung** gehört zum Programm: Taufe als Loyalitätsbeweis, alte Kulte als Feindbild.",
    },
    {
      type: "p",
      text: "Das unterscheidet diesen Krieg von einem einzelnen Italienfeldzug: Er ist Besatzungspolitik unter Waffen – Jahrzehnte lang.",
    },
    {
      type: "p",
      text: "Für die Ostgrenze des Frankenreichs zählt das Ergebnis: Sachsenraum wird karolingisch integriert – unter hohen Kosten.",
    },
    { type: "h2", id: "verden", text: "782: Verden – Zahl und Zweifel" },
    {
      type: "p",
      text: "Die **Reichsannalen** berichten für **782** von **4500** hingerichteten Sachsen bei **Verden**. Ob Zahl und Ablauf so stimmen, ist in der **Forschung umstritten**.",
    },
    {
      type: "p",
      text: "Für Schule und Quiz gilt die Doppelaussage: Die Quelle nennt 4500 – **und** das ist umstritten. Wer nur die Zahl ohne Vorbehalt lernt, lernt Propaganda, nicht Methode.",
    },
    {
      type: "p",
      text: "Auch ohne exakte Opferzahl bleibt 782 ein Symboljahr für Härte und Abschreckung im Sachsenkrieg.",
    },
    { type: "h2", id: "widukind", text: "785: Widukind lässt sich taufen" },
    {
      type: "figure",
      src: "/articles/sachsenkriege/widukind.jpg",
      alt: "Taufe Widukinds 785 mit Karl dem Großen als Taufpate",
      width: 1200,
      height: 675,
      caption: "785: Widukind empfängt die Taufe – traditionell mit Karl als Taufpate.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**785** lässt sich der Sachsenführer **Widukind** taufen. Die Tradition nennt **Karl** als Taufpaten. Politisch ist die Taufe Kapitulation und Integration: Der Gegner tritt in die fränkisch-christliche Ordnung ein.",
    },
    {
      type: "p",
      text: "Der Krieg endet damit nicht sofort – bis **804** folgen weitere Züge. Aber Widukinds Taufe ist die narrative Wende: vom offenen Widerstand zur Einbindung.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: Widukind ≠ Arminius; 785 ≠ 772; Taufe ≠ Ende aller Kämpfe.",
    },
    { type: "h2", id: "erbe", text: "Was bleibt" },
    {
      type: "p",
      text: "Die Sachsenkriege machen aus einer Grenzregion eine karolingische Provinz – und aus Karl die Figur, die Expansion und Mission zusammendenkt. Später bauen ottonische Sachsen auf dem auf, was hier erzwungen wurde.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – 772–804, Irminsul am Anfang. Zweitens – Verden 782 umstritten. Drittens – Widukind 785 getauft. Dann: Wissen beweisen.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? Die Fragen prüfen Jahre, Heiligtum, Verden-Vorbehalt und Widukind – und trennen Irminsul von der Donareiche.",
    },
  ],
  faq: [
    {
      q: "Wie lange dauerten die Sachsenkriege?",
      a: "Von 772 bis 804 – über 30 Jahre.",
    },
    {
      q: "Welches Heiligtum zerstörten die Franken 772?",
      a: "Die Irminsul; der genaue Standort ist unbekannt.",
    },
    {
      q: "Was ist am Verdener Blutgericht 782 umstritten?",
      a: "Zahl und Ablauf der Hinrichtungen; die Reichsannalen nennen 4500 Opfer.",
    },
    {
      q: "Wer war Widukind?",
      a: "Ein führender Sachsenwiderstandskämpfer; 785 ließ er sich taufen.",
    },
    {
      q: "Wann ließ sich Widukind taufen?",
      a: "785; traditionell soll Karl Taufpate gewesen sein.",
    },
    {
      q: "Worin unterscheidet sich die Irminsul von der Donareiche?",
      a: "Irminsul: Sachsen, 772, unter Karl. Donareiche: Geismar, 723, unter Bonifatius.",
    },
    {
      q: "Zu welchem Parent-Artikel gehört dieser Text?",
      a: "Zu Karls Eroberungen (Folge 3).",
    },
  ],
  sources: [
    "Reichsannalen (Annales regni Francorum)",
    "Becher, M.: Karl der Große, 2014",
    "Fried, J.: Karl der Große, 2013",
    "Deutsche Eroberung Lexikon: Saison 01 / Folge 3",
  ],
  questions: [
    q("Welches Volk bekämpfte Karl über mehr als 30 Jahre?", ["Sachsen", "Normannen", "Ungarn", "Bretonen"], 0, "Die Sachsenkriege dauerten von 772 bis 804."),
    q("Welches sächsische Heiligtum zerstörten die Franken 772?", ["Die Externsteine", "Die Irminsul", "Den Donnersberg", "Die Donareiche"], 1, "Ihr genauer Standort ist unbekannt."),
    q("Welcher Sachsenführer ließ sich 785 taufen?", ["Arminius", "Widukind", "Liudolf", "Hermann Billung"], 1, "Karl selbst soll Taufpate gewesen sein."),
    q("Was ist am „Verdener Blutgericht“ 782 umstritten?", ["Ob Karl beteiligt war", "Zahl und Ablauf der Hinrichtungen", "Ob es in Bayern stattfand", "Ob es Sachsen betraf"], 1, "Die Reichsannalen nennen 4500 Opfer."),
    q("Wann begannen die Sachsenkriege?", ["751", "772", "800", "843"], 1, "Mit der Zerstörung der Irminsul."),
    q("Bis wann dauerten die Sachsenkriege ungefähr?", ["785", "800", "804", "843"], 2, "Über 30 Jahre ab 772."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Bonifatius allein", "Karls Eroberungen", "Verdun 843", "Lex Salica"], 1, "Vertiefung von Folge 3."),
    q("Was war ein Ziel neben der militärischen Unterwerfung?", ["Nur Handel mit Byzanz", "Zwangschristianisierung", "Nur Städtebau in Rom", "Nur Wikingerbuendnisse"], 1, "Taufe und Kultbruch unter Druck."),
  ],
  body: [
    "772 zerstörten die Franken das sächsische Heiligtum Irminsul. Es folgten über 30 Jahre Krieg, Aufstände und Zwangschristianisierung.",
    "782 ließ Karl laut den Reichsannalen in Verden 4500 Sachsen hinrichten – Zahl und Ablauf sind in der Forschung umstritten. Der Sachsenführer Widukind ließ sich 785 taufen.",
  ],
};
