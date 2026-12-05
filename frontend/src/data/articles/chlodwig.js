import { q } from "@/data/helpers";

/** SEO long-form article: Chlodwig I. und die Merowinger (Saison 01 / Folge 1) */
export const ARTICLE_CHLODWIG = {
  id: "chlodwig",
  episode: "e01-1",
  parent: null,
  title: "Chlodwig I. und die Merowinger",
  headline: "Chlodwig I.: Frankenreich, Soissons und die Taufe in Reims",
  summary:
    "Chlodwig I. (um 466–511) einte die Franken, besiegte 486/487 bei Soissons Syagrius und ließ sich um 496/498 in Reims taufen. Mit den Merowingern beginnt die politische Vorgeschichte dessen, was später Ostfrankenreich und Deutschland wird.",
  seo: {
    title: "Chlodwig I. & Merowinger: Soissons, Taufe, Paris | Deutsche Eroberung",
    description:
      "Chlodwig I. einte die Franken, siegte bei Soissons über Syagrius (486/487), Taufe durch Remigius in Reims (um 496/498), Hauptsitz Paris – Merowinger quellenbasiert erklärt.",
    image: "/articles/chlodwig/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-05",
  },
  takeaways: [
    "Chlodwig I. (um 466–511) stammte aus dem Geschlecht der Merowinger und einte fränkische Teilstämme.",
    "486/487 besiegte er bei Soissons Syagrius, den letzten römischen Machthaber in Gallien.",
    "Die Taufe durch Bischof Remigius in Reims – traditionell um 496/498 – band das Reich an die römische Kirche.",
    "Paris wurde sein Hauptsitz; begraben wurde er dort.",
    "Wichtigste Erzählquelle: Gregor von Tours, Zehn Bücher Geschichten (6. Jh.).",
  ],
  glossary: [
    { term: "Merowinger", text: "Fränkische Königsdynastie; benannt nach dem sagenhaften Ahnherrn Merowech. Chlodwig ist ihr bekanntester früher Herrscher." },
    { term: "Syagrius", text: "Letzter römischer Machthaber in Gallien; von Chlodwig 486/487 bei Soissons besiegt." },
    { term: "Remigius", text: "Bischof von Reims; taufte Chlodwig nach der Tradition um 496/498." },
    { term: "Lex Salica", text: "Volksrecht der salischen Franken, unter Chlodwig aufgezeichnet; regelt vor allem Bußgelder." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/chlodwig/hero.jpg",
      alt: "Fränkischer König vor Halle, Fluss und römischen Ruinen im frühen Frankenreich",
      width: 1200,
      height: 675,
      caption: "Aus gallorömischen Resten und fränkischen Teilstämmen wird ein Reich.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach dem Ende Westroms ist Gallien kein leeres Brett. Römische Verwaltungstrümmer, romanische Städte und germanische Kriegergruppen liegen nebeneinander. Mitten hinein tritt **Chlodwig I.** – um **466–511**, aus dem Haus der **Merowinger**.",
    },
    {
      type: "p",
      text: "Dieser Artikel eröffnet Folge 1 der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01): Einigung der Franken, Sieg über Syagrius, Taufe, Paris. Die Vertiefung zu Recht und Erbe folgt unter [Lex Salica und Reichsteilungen](/spiel/epoche/epoche-01/artikel/lex-salica).",
    },
    {
      type: "p",
      text: "Warum zählt das für „deutsche“ Geschichte? Weil aus dem Frankenreich später West- und Ostfranken hervorgehen – und das Ostfrankenreich die Linie zu Ottonen und Reich bildet. Chlodwig ist der **Startknoten**, nicht schon „Deutschland“.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Chlodwig I." },
    {
      type: "table",
      caption: "Daten, die im Quiz sitzen müssen",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Person", "Chlodwig I. (Clovis)"],
        ["Lebenszeit", "um 466–511"],
        ["Dynastie", "Merowinger"],
        ["Schlüsselkampf", "Soissons 486/487 gegen Syagrius"],
        ["Taufe", "Remigius von Reims, traditionell um 496/498"],
        ["Hauptsitz", "Paris"],
        ["Leitquelle", "Gregor von Tours, Zehn Bücher Geschichten"],
      ],
    },
    {
      type: "p",
      text: "Die Jahreszahlen der Taufe schwanken in der Forschung (oft **496**, auch **498** oder etwas später). Für Schule und Quiz gilt die traditionelle Datierung **um 496/498** – mit dem Hinweis: Tradition, nicht Stoppuhr.",
    },
    {
      type: "p",
      text: "„Merowinger“ kommt vom sagenhaften Ahnherrn **Merowech**. Historisch greifbar wird die Dynastie vor allem mit Childerich I. (Chlodwigs Vater) und dann mit Chlodwig selbst.",
    },
    { type: "h2", id: "einigung", text: "Die Franken einen" },
    {
      type: "p",
      text: "„Die Franken“ sind zunächst keine Einheitsnation. Es gibt salische und ripuarische Gruppen, Kleinkönige, Gefolgschaften. Chlodwig beseitigt rivalisierende Herrscher und zieht Macht auf sich – teils durch Krieg, teils durch Bündnis und Intrige, wie Gregor von Tours dramatisch erzählt.",
    },
    {
      type: "p",
      text: "Wichtig fürs Verständnis: Gregor schreibt im **6. Jahrhundert**, aus kirchlicher Perspektive, mit Moral und Wunder. Er ist unverzichtbar – und kein neutrales Protokoll. Trotzdem bleiben Kernfakten stabil: Einigung, Soissons, Taufe, Paris.",
    },
    {
      type: "p",
      text: "Wer die Völkerwanderung aus [Saison 00](/spiel/epoche/epoche-00) kennt, sieht hier den nächsten Schritt: aus Wanderung und Grenzkontakt wird **Reichsbildung** auf römischem Boden.",
    },
    { type: "h2", id: "soissons", text: "Soissons 486/487: Das Ende des „römischen“ Gallien" },
    {
      type: "figure",
      src: "/articles/chlodwig/soissons.jpg",
      alt: "Schlacht bei Soissons: Franken gegen spätromanische Truppen am Fluss",
      width: 1200,
      height: 675,
      caption: "Soissons: Syagrius fällt – der letzte römische Machtblock in Gallien weicht.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**Syagrius** herrschte über ein Restgebiet um Soissons – oft „Reich des Syagrius“ genannt, faktisch die letzte römisch geprägte Machtinsel in Nordgallien. **486/487** besiegt ihn Chlodwig. Damit fällt ein entscheidendes Hindernis für fränkische Expansion.",
    },
    {
      type: "p",
      text: "Der Sieg ist mehr als eine Schlacht: Er signalisiert, dass römische Herrschaftstitel in Gallien nicht mehr tragen. Städte, Steuern, Bischöfe – die Infrastruktur bleibt, die Spitze wechselt.",
    },
    {
      type: "p",
      text: "Merke fürs Quiz: Gegner = **Syagrius**, Ort = **Soissons**, Zeit = **486/487**, Folge = Ende des letzten römischen Machthabers in Gallien.",
    },
    { type: "h2", id: "taufe", text: "Die Taufe: Remigius, Reims, römische Kirche" },
    {
      type: "figure",
      src: "/articles/chlodwig/taufe.jpg",
      alt: "Taufe Chlodwigs durch Bischof Remigius in einem steinernen Baptisterium in Reims",
      width: 1200,
      height: 675,
      caption: "Reims: Bischof Remigius tauft den König – Politik trifft Bekenntnis.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Die Taufe durch **Remigius von Reims** – traditionell **um 496/498** – ist der zweite Gründungsmythos neben Soissons. Chlodwig wählt nicht den Arianismus vieler anderer germanischer Könige, sondern die **römische** (katholische) Kirche.",
    },
    {
      type: "p",
      text: "Das hat Machtfolgen: Die romanische Bevölkerung und der Klerus gewinnen einen König „ihrer“ Kirche. Herrschaft über Gallien wird leichter. Später stilisiert die französische Königsgeschichte Reims zur Krönungsstadt – die Erinnerung beginnt hier.",
    },
    {
      type: "p",
      text: "Gregor erzählt die Taufe mit Bekehrungswundern und Schlachtgelübden. Historiker streiten über Datum und Details. Unstrittig bleibt die **Richtung**: Frankenreich und römische Kirche rücken zusammen.",
    },
    {
      type: "callout",
      title: "Arianismus kurz",
      text: "Viele gotische und andere germanische Eliten waren arianisch geprägt. Chlodwigs Entscheidung für die römische Orthodoxie unterscheidet das Frankenreich von diesen Reichen und erleichtert die Integration der gallorömischen Mehrheitskirche.",
    },
    { type: "h2", id: "paris", text: "Paris als Hauptsitz" },
    {
      type: "p",
      text: "Chlodwig macht **Paris** zu seinem politischen Schwerpunkt. Die Stadt liegt günstig zwischen eroberten Räumen und alten Verkehrswegen. Er wird dort begraben – ein Signal: Hier ist Zentrum, nicht nur Feldlager.",
    },
    {
      type: "p",
      text: "Aachen kommt erst mit den Karolingern. Für die Merowinger zählt die nordgallische Städteachse. Wer im Quiz „Hauptsitz“ liest, denkt **Paris**, nicht Aachen.",
    },
    { type: "h2", id: "recht-erbe", text: "Recht und Erbe: Ausblick auf Lex Salica" },
    {
      type: "p",
      text: "Unter Chlodwig wird das Recht der salischen Franken – die **Lex Salica** – aufgezeichnet: vor allem Bußgeldkataloge, keine moderne Verfassung. Nach seinem Tod greift fränkischer Brauch: Das Reich wird unter den **Söhnen geteilt**. Daraus entstehen Rivalitäten der Teilreiche (Austrasien, Neustrien, Burgund).",
    },
    {
      type: "p",
      text: "Details und Quiz-Vertiefung: [Lex Salica und Reichsteilungen](/spiel/epoche/epoche-01/artikel/lex-salica). Hier reicht der Merksatz: Einigung unter Chlodwig – **Teilung nach Chlodwig**.",
    },
    { type: "h2", id: "quellen", text: "Wie wir das wissen" },
    {
      type: "p",
      text: "Leitquelle bleibt **Gregor von Tours** (*Zehn Bücher Geschichten*). Ergänzend: Briefe, Konzilsakten, spätere Annalen, Archäologie (Gräber, Münzen). Die berühmte Vase von Soissons ist vor allem eine Gregors-Anekdote – gut fürs Erzählen, vorsichtig als „harte“ Einzeltatsache.",
    },
    {
      type: "p",
      text: "Für Spiel und Schule gilt: stabile Kernfakten zuerst, Forschungskontroversen als Fußnote. Soissons, Taufe/Remigius, Paris, Merowinger, Gregor – das ist das Gerüst.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Nach den Merowingern folgen Hausmeier, **Karl Martell**, **Bonifatius**, **Pippin** – der Dynastiewechsel zu den Karolingern. Folge 2 der Saison setzt genau dort an.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – Chlodwig einte die Franken (Merowinger). Zweitens – Soissons 486/487 gegen Syagrius. Drittens – Taufe durch Remigius in Reims, Hauptsitz Paris. Dann: Wissen beweisen.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? Die Fragen prüfen genau diese Kernfakten – und trennen Paris von Aachen, Syagrius von Attila, Remigius von Bonifatius.",
    },
  ],
  faq: [
    {
      q: "Wer war Chlodwig I.?",
      a: "Fränkischer König aus dem Haus der Merowinger (um 466–511), der die Franken einte und zum Christentum der römischen Kirche übertrat.",
    },
    {
      q: "Wen besiegte Chlodwig bei Soissons?",
      a: "Syagrius, den letzten römischen Machthaber in Gallien (486/487).",
    },
    {
      q: "Wer taufte Chlodwig?",
      a: "Bischof Remigius von Reims; traditionell um 496/498 datiert.",
    },
    {
      q: "Warum war die Taufe politisch wichtig?",
      a: "Sie band das Frankenreich an die römische Kirche und erleichterte die Herrschaft über die romanische Bevölkerung.",
    },
    {
      q: "Welche Stadt war Chlodwigs Hauptsitz?",
      a: "Paris.",
    },
    {
      q: "Wie heißt Chlodwigs Dynastie?",
      a: "Merowinger – benannt nach dem sagenhaften Ahnherrn Merowech.",
    },
    {
      q: "Wer ist die wichtigste Erzählquelle?",
      a: "Gregor von Tours mit den Zehn Büchern Geschichten (6. Jahrhundert).",
    },
    {
      q: "Was geschah nach Chlodwigs Tod mit dem Reich?",
      a: "Nach fränkischem Brauch wurde es unter den Söhnen geteilt; daraus entstanden rivalisierende Teilreiche.",
    },
  ],
  sources: [
    "Gregor von Tours, Zehn Bücher Geschichten",
    "Ewig, E.: Die Merowinger und das Frankenreich, 2012",
    "Schneider, R.: Das Frankenreich, 2001",
    "Deutsche Eroberung Lexikon: Saison 01 / Folge 1",
  ],
  questions: [
    q("Welcher Herrscher einte die Franken und trat zum Christentum über?", ["Pippin der Jüngere", "Chlodwig I.", "Karl Martell", "Ludwig der Fromme"], 1, "Chlodwig I. aus dem Haus der Merowinger ließ sich um 496/498 taufen."),
    q("Wen besiegte Chlodwig 486/487 bei Soissons?", ["Attila", "Syagrius", "Odoaker", "Theoderich"], 1, "Syagrius war der letzte römische Machthaber in Gallien."),
    q("Welcher Bischof taufte Chlodwig?", ["Bonifatius", "Remigius von Reims", "Gregor von Tours", "Martin von Tours"], 1, "Die Taufe fand in Reims statt."),
    q("Welche Stadt wurde Chlodwigs Hauptsitz?", ["Aachen", "Paris", "Trier", "Köln"], 1, "Chlodwig wurde in Paris begraben."),
    q("Wie heißt das unter Chlodwig aufgezeichnete Volksrecht?", ["Sachsenspiegel", "Lex Salica", "Codex Justinianus", "Goldene Bulle"], 1, "Das Recht der salischen Franken."),
    q("Wer ist die wichtigste Quelle zu Chlodwigs Leben?", ["Einhard", "Gregor von Tours", "Tacitus", "Widukind von Corvey"], 1, "Seine „Zehn Bücher Geschichten“ entstanden im 6. Jh."),
    q("Was geschah nach fränkischem Brauch beim Tod eines Königs?", ["Der älteste Sohn erbte alles", "Das Reich wurde unter den Söhnen geteilt", "Der Papst bestimmte den Nachfolger", "Die Bischöfe wählten einen König"], 1, "Daraus entstanden Teilreiche wie Austrasien und Neustrien."),
    q("Wie hieß die Dynastie Chlodwigs?", ["Karolinger", "Merowinger", "Ottonen", "Salier"], 1, "Benannt nach dem sagenhaften Ahnherrn Merowech."),
  ],
  body: [
    "Chlodwig I. (um 466–511) aus dem Geschlecht der Merowinger vereinte die fränkischen Teilstämme und besiegte 486/487 bei Soissons Syagrius, den letzten römischen Machthaber in Gallien.",
    "Seine Taufe durch Bischof Remigius in Reims – traditionell um 496/498 datiert – band das Frankenreich an die römische Kirche und erleichterte die Herrschaft über die romanische Bevölkerung. Paris wurde sein Hauptsitz.",
  ],
};
