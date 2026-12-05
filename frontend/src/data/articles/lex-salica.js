import { q } from "@/data/helpers";

/** SEO long-form article: Lex Salica und Reichsteilungen (Saison 01 / Folge 1) */
export const ARTICLE_LEX_SALICA = {
  id: "lex-salica",
  episode: "e01-1",
  parent: "chlodwig",
  title: "Lex Salica und Reichsteilungen",
  headline: "Lex Salica: Bußgeldrecht und die Teilung des Frankenreichs",
  summary:
    "Unter Chlodwig wurde die Lex Salica aufgezeichnet – das Recht der salischen Franken mit Bußgeldkatalog. Nach seinem Tod teilten die Söhne das Reich: Austrasien, Neustrien und Burgund rivalisierten über Generationen.",
  seo: {
    title: "Lex Salica & Reichsteilungen: Bußen, Söhne, Teilreiche | Deutsche Eroberung",
    description:
      "Lex Salica als Volksrecht der salischen Franken, Bußgelder statt Verfassung, Reichsteilung unter Chlodwigs Söhnen – Austrasien, Neustrien, Burgund erklärt.",
    image: "/articles/lex-salica/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-05",
  },
  takeaways: [
    "Die Lex Salica ist das unter Chlodwig aufgezeichnete Volksrecht der salischen Franken.",
    "Sie regelt vor allem Bußgelder für Vergehen – kein modernes Gesetzbuch.",
    "Nach fränkischem Brauch wurde das Reich unter den Söhnen geteilt.",
    "Daraus entstanden rivalisierende Teilreiche: Austrasien, Neustrien und Burgund.",
    "Recht und Erbe erklären, warum Merowinger-Macht später an die Hausmeier abwanderte.",
  ],
  glossary: [
    { term: "Lex Salica", text: "Aufgezeichnetes Recht der salischen Franken; Schwerpunkt Bußgelder (Wergeld und Kompositionen)." },
    { term: "Austrasien", text: "Östliches Teilreich der Merowinger (u. a. Rhein-Maas-Raum)." },
    { term: "Neustrien", text: "Westliches Teilreich um das Pariser Becken." },
    { term: "Burgund", text: "Südöstliches Teilreich; Name erinnert an ältere Burgunderherrschaft, hier als merowingisches Teilreich." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/lex-salica/hero.jpg",
      alt: "Schreiber zeichnet die Lex Salica auf Pergament in einer fränkischen Halle auf",
      width: 1200,
      height: 675,
      caption: "Recht wird Schrift – Bußen, nicht Verfassung.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Wer [Chlodwig I.](/spiel/epoche/epoche-01/artikel/chlodwig) kennt, kennt die Einigung. Dieser Artikel ist die zweite Hälfte derselben Folge: **Was hält das Reich zusammen – und was zerreißt es wieder?** Antwort eins: die **Lex Salica**. Antwort zwei: die **Teilung unter den Söhnen**.",
    },
    {
      type: "p",
      text: "Beides gehört in Folge 1 der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01). Ohne Recht und Erbe wirkt die spätere Hausmeier-Macht wie ein Zufall. Mit ihnen wird klar: Merowinger-Könige behalten den Titel – die Struktur erodiert.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Recht und Teilung" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Text", "Lex Salica (Recht der salischen Franken)"],
        ["Zeitraum", "unter / um Chlodwig aufgezeichnet"],
        ["Inhaltsschwerpunkt", "Bußgelder für Vergehen"],
        ["Erbe", "Teilung unter den Söhnen"],
        ["Teilreiche", "Austrasien, Neustrien, Burgund"],
        ["Parent", "Chlodwig I. und die Merowinger"],
      ],
    },
    {
      type: "p",
      text: "„Lex“ klingt nach römischem Gesetz. Die Lex Salica ist aber **germanisches Volksrecht in lateinischer Schrift** – eine Kodifikation von Gewohnheit, keine Verfassung mit Gewaltenteilung.",
    },
    { type: "h2", id: "lex", text: "Was die Lex Salica wirklich regelt" },
    {
      type: "p",
      text: "Im Zentrum stehen **Bußgelder**: Wer Schaden zufügt, zahlt – an Opfer bzw. Sippe. Das mindert Blutrache und macht Konflikte berechenbarer. Körperverletzungen, Diebstahl, Beleidigung: katalogisiert in Summen.",
    },
    {
      type: "p",
      text: "Bekannt (und oft missverstanden) ist der Artikel zum Erbe an Boden: Töchter sind vom Erbe an **Sal-Land** ausgeschlossen – später politisch missbraucht, im Ursprung ein enger Erbrechtsatz, kein „Frauenbild des Mittelalters“ in einem Satz.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Merksatz: Lex Salica = Bußgeldkatalog der salischen Franken, unter Chlodwig schriftlich. Nicht verwechseln mit Sachsenspiegel (viel später) oder römischem Codex.",
    },
    {
      type: "p",
      text: "Die Aufzeichnung dient der Herrschaft: Ein König, der Recht **schreiben** lässt, beansprucht Ordnung über viele Stämme und romanische Untertanen hinweg.",
    },
    {
      type: "p",
      text: "Latein als Sprache der Kodifikation heißt nicht „römisch gedacht“. Schreiber und Kleriker übersetzen fränkische Praxis in eine Schriftkultur, die Verwaltung und Kirche lesen können.",
    },
    {
      type: "p",
      text: "Vergleiche helfen: Der spätere **Sachsenspiegel** ist hochmittelalterlich. Der **Codex Justinianus** ist oströmisch. Die Lex Salica sitzt dazwischen chronologisch früher und kulturell woanders – fränkisch, bußenzentriert.",
    },
    {
      type: "p",
      text: "Fürs Quiz reicht die harte Kante: Name **Lex Salica**, Träger **salische Franken**, Inhaltsschwerpunkt **Bußgelder**, Zeitfenster **unter Chlodwig**.",
    },
    { type: "h2", id: "teilung", text: "Reichsteilung: Brauch, nicht Betriebsunfall" },
    {
      type: "figure",
      src: "/articles/lex-salica/teilung.jpg",
      alt: "Drei merowingische Teilreiche Austrasien, Neustrien und Burgund in einer Landschaft",
      width: 1200,
      height: 675,
      caption: "Drei Farben, eine Dynastie: Teilreiche rivalisieren über Generationen.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Nach fränkischem Brauch erben **alle Söhne**. Das Reich wird geteilt. Nach Chlodwigs Tod (511) entstehen Machtblöcke, die in der Forschung klassisch als **Austrasien** (Osten), **Neustrien** (Westen) und **Burgund** (Südosten) gefasst werden.",
    },
    {
      type: "p",
      text: "Teilung heißt nicht sofort Chaos – aber dauerhafte Rivalität. Könige bekriegen sich, heiraten sich, setzen sich ab. Genau in dieser Dauerkrise wächst die Macht der **Hausmeier**, der obersten Hofverwalter – Stoff für Folge 2.",
    },
    {
      type: "p",
      text: "Quiz-Falle: „Der älteste Sohn erbte alles“ ist **falsch**. Richtig: Teilung unter den Söhnen.",
    },
    {
      type: "p",
      text: "**Austrasien** blickt zum Rhein und zu den östlichen Gefolgschaften. **Neustrien** sitzt auf dem alten gallorömischen Kern um Paris. **Burgund** hält den Südosten – Namen erinnern an ältere Burgunder, hier aber als merowingisches Teilreich.",
    },
    {
      type: "p",
      text: "Grenzen schwanken. Für Schule und Spiel genügt das Dreieck der Namen und die Logik: Teilung erzeugt Konkurrenz um Land, Gefolgschaft und Bischofssitze.",
    },
    {
      type: "p",
      text: "Königinnen und Hausmeierinnen spielen in den Quellen oft mit – Intrigen sind Politik. Das Lexikon hält den Kern schlank: Brauch der Teilung → rivalisierende Höfe.",
    },
    { type: "h2", id: "warum", text: "Warum das für die Karolinger zählt" },
    {
      type: "p",
      text: "Wer nur Schlachten lernt, versteht Pippin und Karl nicht. Die Lex Salica zeigt: Franken denken Recht als Ausgleich. Die Teilungen zeigen: Königtum ist teilbar. Hausmeier nutzen beides – Verwaltung statt Heiligenschein.",
    },
    {
      type: "p",
      text: "Später berufen sich Könige und Juristen immer wieder auf „salisches“ Erbe. Für diese Folge reicht die historische Schicht: **Chlodwig-Zeit, Bußen, Teilreiche**.",
    },
    {
      type: "p",
      text: "Folge 2 setzt bei den [Hausmeiern und Karl Martell](/spiel/epoche/epoche-01/artikel/hausmeier) an: Dieselbe Verwaltungselite, die in Teilreichskrisen geübt ist, greift nach dem Königtum.",
    },
    {
      type: "p",
      text: "Wer Recht und Teilung verstanden hat, sieht Pippin 751 nicht als plötzlichen Coup, sondern als Endpunkt einer langen Verschiebung von Titel und Macht.",
    },
    { type: "h2", id: "quellen", text: "Quellenlage kurz" },
    {
      type: "p",
      text: "Die Lex Salica ist in mehreren lateinischen Fassungen überliefert; Forscher datieren Schichten unterschiedlich. Für den Spielkanon zählt die Zuordnung zur frühen Merowingerzeit unter Chlodwig.",
    },
    {
      type: "p",
      text: "Teilreiche und Rivalitäten spiegeln sich bei Gregor von Tours und späteren Chronisten – immer mit Agenda. Deshalb: Kernfakten trennen von Anekdoten.",
    },
    { type: "h2", id: "mitnehmen", text: "Zum Mitnehmen" },
    {
      type: "p",
      text: "Drei Punkte: Erstens – Lex Salica = Volksrecht der salischen Franken, Bußgelder. Zweitens – Reichsteilung unter den Söhnen. Drittens – Austrasien, Neustrien, Burgund als rivalisierende Teilreiche. Parent-Artikel: Chlodwig.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? Die Fragen prüfen Recht vs. Erbe – und ob du Merowinger-Teilung nicht mit Primogenitur verwechselst.",
    },
  ],
  faq: [
    {
      q: "Was ist die Lex Salica?",
      a: "Das unter Chlodwig aufgezeichnete Volksrecht der salischen Franken, vor allem ein Bußgeldkatalog.",
    },
    {
      q: "Ist die Lex Salica eine Verfassung?",
      a: "Nein. Sie kodifiziert Gewohnheitsrecht und Bußen, keine moderne Staatsordnung.",
    },
    {
      q: "Was geschah nach Chlodwigs Tod mit dem Reich?",
      a: "Es wurde unter den Söhnen geteilt; daraus entstanden Teilreiche wie Austrasien, Neustrien und Burgund.",
    },
    {
      q: "Was ist Austrasien?",
      a: "Das östliche merowingische Teilreich (Rhein-Maas-Raum und angrenzende Gebiete).",
    },
    {
      q: "Was ist Neustrien?",
      a: "Das westliche Teilreich um das Pariser Becken.",
    },
    {
      q: "Warum sind die Teilungen wichtig?",
      a: "Dauerhafte Rivalität schwächte die Könige und begünstigte den Aufstieg der Hausmeier (Karolinger).",
    },
    {
      q: "Zu welchem Artikel gehört diese Vertiefung?",
      a: "Zu Chlodwig I. und die Merowinger (Folge 1).",
    },
  ],
  sources: [
    "Schneider, R.: Das Frankenreich, 2001",
    "Ewig, E.: Die Merowinger und das Frankenreich, 2012",
    "Überblickseditionen zur Lex Salica",
    "Deutsche Eroberung Lexikon: Chlodwig I.",
  ],
  questions: [
    q("Wie heißt das unter Chlodwig aufgezeichnete Volksrecht?", ["Sachsenspiegel", "Lex Salica", "Goldene Bulle", "Corpus Iuris"], 1, "Recht der salischen Franken."),
    q("Was regelt die Lex Salica vor allem?", ["Steuern auf Wein", "Bußgelder für Vergehen", "Kaiserwahl", "Zunftregeln"], 1, "Kompositionen und Wergeld."),
    q("Was geschah nach fränkischem Brauch beim Tod eines Königs?", ["Nur der Älteste erbte", "Das Reich wurde unter den Söhnen geteilt", "Der Papst erbte", "Losentscheid der Bischöfe"], 1, "Teilung war Brauch, nicht Ausnahme."),
    q("Welches Teilreich lag eher im Osten?", ["Neustrien", "Austrasien", "Nur Italien", "Nur England"], 1, "Austrasien = Osten."),
    q("Welches Teilreich lag um das Pariser Becken?", ["Austrasien", "Neustrien", "Sachsen", "Baiern"], 1, "Neustrien = Westen."),
    q("Welches dritte Teilreich rivalisierte oft mit?", ["Burgund", "Normandie", "Preußen", "Böhmen"], 0, "Merowingisches Burgund."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Karl der Große", "Chlodwig I.", "Bonifatius", "Verdun 843"], 1, "Vertiefung von Folge 1."),
    q("Warum begünstigen Teilungen später die Hausmeier?", ["Weil Könige rivalisieren und schwächer werden", "Weil es keine Kriege gab", "Weil Rom zurückkam", "Weil die Lex Salica verboten war"], 0, "Dauerkrise der Merowingerkönige."),
  ],
  body: [
    "Unter Chlodwig wurde das Recht der salischen Franken, die Lex Salica, aufgezeichnet. Sie regelte vor allem Bußgelder für Vergehen.",
    "Nach fränkischem Brauch wurde das Reich unter den Söhnen geteilt. Die daraus entstehenden Teilreiche Austrasien, Neustrien und Burgund rivalisierten über Generationen.",
  ],
};
