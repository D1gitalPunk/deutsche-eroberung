import { q } from "@/data/helpers";

/** SEO long-form article: Germanen (Saison 00 / Folge 3) */
export const ARTICLE_GERMANEN = {
  id: "germanen",
  episode: "e00-3",
  parent: null,
  title: "Wer waren die Germanen?",
  headline: "Germanen: Römischer Sammelbegriff, Stämme und der Mythos einer Nation",
  summary:
    "Warum „Germanen“ vor allem eine Fremdbezeichnung ist, was Caesar und Tacitus schrieben, wie Cherusker, Chatten und Sueben lebten – und warum Germanen nicht automatisch Deutsche sind.",
  seo: {
    title: "Germanen: Wer sie waren, wo sie lebten | Deutsche Eroberung",
    description:
      "Wer waren die Germanen, wo lebten sie und welche Stämme gab es? Römischer Sammelbegriff, Tacitus’ Germania und der Mythos „Germanen = Deutsche“.",
    image: "/articles/germanen/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-04T12:00:00+02:00",
  },
  answer: {
    heading: "Wer waren die Germanen?",
    text:
      "„Germanen“ ist vor allem ein römischer Sammelbegriff für verschiedene Gruppen nördlich der Alpen – keine Selbstbezeichnung einer einheitlichen Nation. Caesar und Tacitus’ „Germania“ (98 n. Chr.) prägen das literarische Bild; Archäologie zeigt bäuerliche Stämme mit Langhäusern und Kontakt zu Rom. Die Gleichung „Germanen = Deutsche“ ist eine Konstruktion des 19. Jahrhunderts.",
  },
  weiterlesen: [
    { id: "kimbern-caesar", label: "Kimbern, Teutonen und Caesar am Rhein" },
    { id: "varusschlacht", label: "Varusschlacht 9 n. Chr." },
    { id: "voelkerwanderung", label: "Völkerwanderung: 375–476" },
  ],
  takeaways: [
    "„Germanen“ ist vor allem eine römische Fremdbezeichnung – keine Selbstbezeichnung einer einheitlichen Nation.",
    "Caesar und besonders Tacitus’ „Germania“ (98 n. Chr.) prägen das literarische Bild der Germanen.",
    "Archäologie zeigt bäuerliche Gruppen mit Langhäusern, Viehzucht und regem Austausch mit dem Römischen Reich.",
    "Cherusker, Chatten, Sueben und viele andere waren lokale Verbände – nicht „ein Volk“.",
    "Die Gleichsetzung „Germanen = Deutsche“ ist eine Konstruktion vor allem des 19. Jahrhunderts.",
  ],
  glossary: [
    { term: "Germania (Tacitus)", text: "Kurze ethnographische Schrift des Tacitus aus dem Jahr 98 n. Chr. über Land und Völker „Germaniens“ – zentrale, aber parteiische Quelle." },
    { term: "Cherusker", text: "Germanischer Stamm im Raum Weser; Arminius (Varusschlacht 9 n. Chr.) gehört zu ihnen." },
    { term: "Sueben", text: "Großer Sammelbegriff römischer Autoren für mehrere Gruppen östlich des Rheins; oft mit Wanderungen und Kriegen verbunden." },
    { term: "Fremdbezeichnung", text: "Name, den Außenstehende vergeben. Die betroffenen Gruppen nannten sich selbst anders und nicht einheitlich „Germanen“." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "video",
      src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F29282461464747552%2F&show_text=false&width=267&t=0",
      href: "https://www.facebook.com/reel/29282461464747552/",
      width: 267,
      height: 476,
      title: "Wer waren die Germanen?",
      caption: "90 Sekunden Einstieg: Römischer Sammelbegriff, Tacitus und der Mythos einer Nation.",
      credit: "Facebook Reel · Deutsche Eroberung",
    },
    {
      type: "figure",
      src: "/articles/germanen/hero.jpg",
      alt: "Illustration germanischer Langhaeuser in einer Waldlandschaft",
      width: 1200,
      height: 675,
      caption: "Illustration: Siedlung und Wald – Alltag jenseits des römischen Stadtbilds.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Wer „Germanen“ hört, denkt oft an wilde Krieger, Hermannsdenkmal und eine direkte Linie zu „den Deutschen“. Die Forschung erzählt eine andere Geschichte: **Germanen** ist vor allem ein **römischer Sammelbegriff**. Die so bezeichneten Gruppen – Cherusker, Chatten, Sueben und viele andere – verstanden sich selbst nicht als ein Volk und schon gar nicht als Vorläufer eines modernen Nationalstaats.",
    },
    {
      type: "p",
      text: "Dieser Artikel gehört zur Folge 3 der [Saison Vorgeschichte & Germanen](/spiel/epoche/epoche-00). Er ordnet den Begriff ein, stellt Caesar und Tacitus vor, skizziert Alltag und Archäologie und grenzt den Mythos des 19. Jahrhunderts klar ab. Vertiefungen zu [Kimbern, Teutonen und Caesar](/spiel/epoche/epoche-00/artikel/kimbern-caesar) sowie später zur [Varusschlacht](/spiel/epoche/epoche-00/artikel/varusschlacht) hängen daran.",
    },
    {
      type: "p",
      text: "Wichtig für Schule und Quiz: Wir trennen **Quelle** (was Römer schreiben), **Archäologie** (was Siedlungen und Gräber zeigen) und **Mythos** (was spätere Jahrhunderte daraus machten). Nur so bleibt „Germanen“ lernbar – ohne nationale Märchen.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Germanen auf einen Blick" },
    {
      type: "table",
      caption: "Germanen – Eckdaten für Schule und Quiz",
      headers: ["Merkmal", "Angabe"],
      rows: [
        ["Begriff", "Vor allem römische Fremdbezeichnung"],
        ["Zentrale Texte", "Caesar, De bello Gallico; Tacitus, Germania (98 n. Chr.)"],
        ["Region (römische Sicht)", "Großraum östlich des Rheins / „Germania“"],
        ["Beispiele für Gruppen", "Cherusker, Chatten, Sueben u. a."],
        ["Lebensweise", "Bauern, Langhäuser, Viehzucht, Handel"],
        ["Kontakt mit Rom", "Krieg, Diplomatie, Handel, Hilfstruppen"],
        ["Mythos", "Germanen = Deutsche (vor allem 19. Jh.)"],
      ],
    },
    {
      type: "p",
      text: "Die Tabelle ist eine Orientierung, keine Landkarte mit festen Grenzen. Römer zeichneten „Germania“ grob; archäologische Kulturen decken sich nicht 1:1 mit Tacitus’ Stammesnamen. Für das Lernspiel reicht der Kern: **Sammelbegriff**, **Texte**, **lokale Vielfalt**, **kein Einheitsvolk**.",
    },
    {
      type: "p",
      text: "Zeitlich liegt der Fokus hier auf der späten Republik und der frühen Kaiserzeit – also der Phase, in der Rom den Rhein zum Bezugspunkt macht und Autoren „Germanen“ als Gegenbild zu Galliern und Römern beschreiben. Frühere und spätere Wanderungen (Kimbernzüge, Völkerwanderung) gehören dazu, werden aber in eigenen Artikeln vertieft.",
    },
    { type: "h2", id: "begriff", text: "Was bedeutet „Germanen“ wirklich?" },
    {
      type: "p",
      text: "In der Antike schreiben vor allem **Außenstehende**. Julius Caesar braucht in „De bello Gallico“ klare Fronten: Gallier hier, Germanen dort – der **Rhein** als Linie. Ob diese Linie ethnisch „wahr“ war, ist zweitrangig; sie war politisch nützlich. Wer jenseits des Rheins kämpfte, konnte als besonders gefährlich und „anders“ dargestellt werden.",
    },
    {
      type: "p",
      text: "Die betroffenen Gruppen hatten eigene Namen und Loyalitäten: zu Clan, Gefolgschaft, Siedlungsraum. Eine gemeinsame Selbstbezeichnung „wir Germanen“ ist nicht belegt. Deshalb spricht die Forschung lieber von **germanischen Gruppen** oder von konkreten Stammesnamen – und warnt vor dem Bild einer geschlossenen Nation.",
    },
    {
      type: "callout",
      text: "Merksatz: „Germanen“ sagt mehr über römische Wahrnehmung als über eine einheitliche Identität der Bezeichneten.",
    },
    {
      type: "p",
      text: "Das klingt nüchtern, ist aber zentral. Viele Missverständnisse entstehen, wenn man Tacitus liest wie eine Volkszählung oder Caesar wie einen Ethnologen. Beide schreiben für römische Leser: mit Vorurteilen, Vergleichen und politischen Absichten. Trotzdem bleiben ihre Texte unverzichtbar – weil wir sonst noch weniger Schriftquellen hätten.",
    },
    { type: "h2", id: "tacitus", text: "Tacitus’ „Germania“ (98 n. Chr.)" },
    {
      type: "figure",
      src: "/articles/germanen/tacitus.jpg",
      alt: "Illustration einer Schriftrolle mit dem Titel Germania",
      width: 1200,
      height: 675,
      caption: "Illustration: Tacitus’ kurze Schrift prägt bis heute das Bild „der Germanen“.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Im Jahr **98 n. Chr.** entsteht Tacitus’ kleine Schrift **Germania**. Sie beschreibt Land, Sitten, Stämme und Kriegführung – oft in Kontrast zur römischen Gesellschaft. Manche Passagen klingen wie Bewunderung für „Einfachheit“ und Tapferkeit; andere wie abwertende Klischees. Beides gehört zur Gattung: ethnographische Skizze mit moralischer Pointe.",
    },
    {
      type: "p",
      text: "Tacitus war nie ein neutraler Reporter im Teutoburger Wald. Er arbeitete mit Berichten, älteren Autoren und römischen Deutungsmustern. Deshalb darf man Einzelheiten (Frisuren, Versammlungen, Ehebräuche) nicht als gesicherte Statistik lesen. Als **Quelle für römische Vorstellungen** und als Textfund für spätere Jahrhunderte ist die Germania dennoch enorm wirksam.",
    },
    {
      type: "p",
      text: "Im Quiz und in der Schule genügt: Autor **Tacitus**, Werk **Germania**, Jahr **98 n. Chr.**, Inhalt: Land und Völker „Germaniens“ aus römischer Sicht. Wer tiefer geht, fragt immer: Was will der Text beweisen – über Germanen oder über Rom?",
    },
    { type: "h2", id: "caesar", text: "Caesar, Rhein und erste Zusammenstöße" },
    {
      type: "p",
      text: "Schon vor Tacitus formt **Caesar** das Bild. In den Gallischen Kriegen überquert er den Rhein, lässt **55 v. Chr.** eine Brücke bauen – vor allem als **Machtdemonstration** – und reißt sie wieder ab. Der Fluss wird zur mentalen Grenze zwischen Galliern und Germanen, auch wenn Realität und Propaganda auseinanderlaufen.",
    },
    {
      type: "p",
      text: "Früher noch erschüttern **Kimbern und Teutonen** (ab 113 v. Chr.) römische Heere, bis **Gaius Marius** sie 102/101 v. Chr. vernichtend schlägt. Diese Züge gehören zur Vorgeschichte der Germanen-Erzählung: Rom lernt Gruppen kennen, die aus dem Norden und Osten kommen und Grenzen überschreiten. Details stehen im Artikel [Kimbern, Teutonen und Caesar](/spiel/epoche/epoche-00/artikel/kimbern-caesar).",
    },
    {
      type: "p",
      text: "Nach Caesar und Augustus bleibt der Rhein lange die praktische Linie römischer Macht. Östlich davon gibt es Einfluss, Handel, Feldzüge – aber keine dauerhafte Provinzialisierung wie in Gallien. Genau diese Spannung macht die spätere [Varusschlacht](/spiel/epoche/epoche-00/artikel/varusschlacht) so folgenreich.",
    },
    { type: "h2", id: "staemme", text: "Germanische Stämme: Cherusker, Chatten, Sueben und andere" },
    {
      type: "p",
      text: "Römische Autoren listen Stämme – Auswahl nach den Quellen: **Cherusker** (Weserraum, Arminius), **Chatten**, **Sueben** (weiter Sammelbegriff), **Semnonen**, **Hermunduren**, **Markomannen**, **Quaden** und weitere Verbände. Solche Namen sind nützlich – und riskant, wenn man sie wie moderne Bundesländer denkt.",
    },
    {
      type: "p",
      text: "Verbände konnten sich spalten, verbünden, umbenennen. Gefolgschaften hingen an Anführern. „Stamm“ meint hier keine feste DNA-Nation, sondern politische und soziale Zusammenhänge, die sich ändern. Archäologie bestätigt Vielfalt: unterschiedliche Siedlungsformen, Grabrituale und Importmuster von Region zu Region.",
    },
    {
      type: "p",
      text: "Für Spielerinnen und Spieler reicht die Merkliste: mehrere Namen, lokale Bezüge, kein Einheitsstaat. Wer „die Germanen“ als eine Armee mit einer Flagge imaginiert, liegt falsch – und fällt in die Falle des 19. Jahrhunderts.",
    },
    { type: "h2", id: "alltag", text: "Alltag: Langhäuser, Bauern, Viehzucht" },
    {
      type: "p",
      text: "Hinter dem Kriegsbild der Quellen liegt ein bäuerlicher Alltag. Archäologie zeigt **Langhäuser**, Felder, Viehhaltung, Keramik und Werkzeug. Menschen leben in Dörfern und Weilern, nicht in Marmorfora. Eisenwerkzeuge, Weberei und Holzbau prägen die materielle Kultur – spektakulär oft erst, wenn römische Importgüter oder Waffen in Gräbern auftauchen.",
    },
    {
      type: "p",
      text: "Gesellschaftlich spielen Verwandtschaft, Gefolgschaft und Status eine Rolle. Eliten tauschen Geschenke, führen Kriege, verhandeln mit Rom. Die Mehrheit arbeitet. Genau dieses Normalbild fehlt in populären Darstellungen, die nur Speere und Schilde zeigen. Ein Lernspiel braucht beides: Konflikt **und** Siedlung.",
    },
    {
      type: "p",
      text: "Verglichen mit den [Kelten in Süddeutschland](/spiel/epoche/epoche-00/artikel/kelten) gibt es Überschneidungen und Unterschiede: Eisenzeittechnik, regionale Zentren, aber andere römische Narrative und andere Leitorte. „Keltisch“ und „germanisch“ sind Kategorien der Außenwahrnehmung und der späteren Forschung – keine Ausweise, die Menschen damals in der Tasche trugen.",
    },
    { type: "h2", id: "kontakt", text: "Kontakt mit Rom: Handel, Hilfstruppen, Grenze" },
    {
      type: "figure",
      src: "/articles/germanen/exchange.jpg",
      alt: "Illustration von Handel und Kontakt am Rhein zwischen Roemern und germanischen Siedlungen",
      width: 1200,
      height: 675,
      caption: "Illustration: Der Rhein trennt – und verbindet zugleich durch Handel und Diplomatie.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Rom und die germanischen Gruppen sind keine getrennten Welten. Es gibt **Handel** (Wein, Metall, Luxusgüter gegen Rohstoffe und Sklaven), **Diplomatie**, Geiseln und **Hilfstruppen** im römischen Heer. Arminius selbst hatte römische MilitärErfahrung – ein Detail, das den Hinterhalt von 9 n. Chr. erst verständlich macht.",
    },
    {
      type: "p",
      text: "An Rhein und Donau entstehen später Provinzstädte, Kastelle und der [Limes](/spiel/epoche/epoche-00/artikel/limes). Germanische Gruppen leben diesseits und jenseits der Grenze, dienen Rom oder bekämpfen es, wechseln Seiten. „Barbaren gegen Zivilisation“ ist ein römisches Framing – die Realität ist Verflechtung.",
    },
    {
      type: "callout",
      text: "Wer nur den Feindbild-Germanen kennt, übersieht: Viele Kontakte liefen über Markt, Sold und Heirat – nicht nur über Schlachten.",
    },
    {
      type: "p",
      text: "Für die Saisonkarte heißt das: Folge 3 erklärt den Begriff und die ersten großen Begegnungen; Folge 4 macht mit Varusschlacht und Limes den militärischen Höhepunkt; Folge 5 zeigt römisches Stadtleben. Germanen bleiben der rote Faden – aber nie als Einheitskostüm.",
    },
    { type: "h2", id: "mythos", text: "Der Mythos: Germanen = Deutsche?" },
    {
      type: "p",
      text: "Im **19. Jahrhundert** wird „Germanen“ zum nationalen Ursprungsmythos. Arminius wird zu „Hermann“, Tacitus zur Ahnenbibel, Wälder und Bärte zum Identitätskitsch. Die Gleichsetzung **Germanen = Deutsche** dient der Nationsbildung – nicht der Archäologie. Sie sortiert Vielfalt zu einer geraden Linie um und schließt andere Geschichten aus.",
    },
    {
      type: "p",
      text: "Die Forschung widerspricht klar: Moderne Deutsche sind das Ergebnis von Jahrhunderten – Römer, Franken, Slawen, Migration, Städte, Kirchen, Staaten. Antike Stammesnamen erklären keine DNA einer Nation. Wer das im Unterricht sagt, schützt vor Ideologie und macht Geschichte ehrlicher.",
    },
    {
      type: "p",
      text: "Deutsche Eroberung behandelt den Mythos als Lerngegenstand: sichtbar am Hermannsdenkmal (1875), spürbar in älteren Schulbüchern – und korrigierbar durch Quellenkritik. Im Quiz ist die Antwort eindeutig: Die Gleichsetzung stammt **vor allem aus dem 19. Jahrhundert**, nicht aus der Antike.",
    },
    { type: "h2", id: "quellenkritik", text: "Wie man Germanen-Quellen liest" },
    {
      type: "p",
      text: "Drei Fragen helfen immer: Wer schreibt? Für wen? Mit welchem Ziel? Caesar will Erfolge und Grenzen rechtfertigen. Tacitus will Rom spiegeln. Spätere Autoren kopieren und moralisieren. Archäologie ergänzt und korrigiert – aber liefert keine Stammes-Ausweise auf Keramikscherben.",
    },
    {
      type: "p",
      text: "Zahlen und Stammeslisten wirken präzise, sind aber oft unscharf. „Sueben“ kann vieles meinen. „Germania“ ist ein Raumkonzept. Wer das transparent hält, bleibt prüfbar – und gewinnt trotzdem klare Quizfakten: Tacitus 98, Caesar am Rhein, Cherusker/Arminius, Mythos 19. Jahrhundert.",
    },
    {
      type: "p",
      text: "Empfohlenes Lesepaket in der App: dieser Artikel, dann [Kimbern & Caesar](/spiel/epoche/epoche-00/artikel/kimbern-caesar), danach [Varusschlacht](/spiel/epoche/epoche-00/artikel/varusschlacht). So baut sich Folge 3 und 4 ohne nationale Kurzschlüsse auf.",
    },
    { type: "h2", id: "zeitleiste", text: "Zeitleiste" },
    {
      type: "timeline",
      items: [
        { date: "ab 113 v. Chr.", text: "Kimbern und Teutonen ziehen durch Europa; schwere römische Niederlagen." },
        { date: "102/101 v. Chr.", text: "Gaius Marius besiegt Kimbern und Teutonen." },
        { date: "55 v. Chr.", text: "Caesar lässt eine Rheinbrücke bauen – Machtdemonstration." },
        { date: "9 n. Chr.", text: "Varusschlacht: Arminius vernichtet drei Legionen." },
        { date: "98 n. Chr.", text: "Tacitus veröffentlicht die Germania." },
        { date: "19. Jahrhundert", text: "Nationale Mythen setzen Germanen und Deutsche gleich." },
      ],
    },
    { type: "h2", id: "fazit", text: "Fazit: Sammelbegriff statt Ursprungsnation" },
    {
      type: "p",
      text: "Germanen sind kein fertiges Volk mit Flagge und Hauptstadt. Sie sind ein **römischer Blick** auf vielfältige Gruppen östlich und entlang des Rheins – dokumentiert in Texten, sichtbar in Siedlungen, dramatisch in Kriegen, missbraucht in nationalen Mythen.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – Fremdbezeichnung, keine Selbstnation. Zweitens – Tacitus’ Germania 98 n. Chr. und Caesar am Rhein sind Leitquellen. Drittens – Germanen = Deutsche ist ein Mythos des 19. Jahrhunderts. Wer Folge 3 erobert, sollte das können.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? „Wissen beweisen“ prüft genau diese Punkte – optional nach dem Lesen und vor dem Sprung zu Kimbern und Varusschlacht.",
    },
  ],
  faq: [
    {
      q: "Was ist Tacitus’ Germania?",
      a: "Tacitus’ „Germania“ ist eine kurze Schrift aus dem Jahr 98 n. Chr. über Land und Völker „Germaniens“. Sie prägt bis heute das literarische Bild, ist aber aus römischer Perspektive geschrieben und kein neutrales Volkslexikon. Tacitus war kein Reporter im Teutoburger Wald; er nutzte Berichte und ältere Autoren.",
    },
    {
      q: "Haben sich die Germanen selbst so genannt?",
      a: "Nicht als einheitliches Volk. Der Name kommt vor allem von römischen Autoren. Vor Ort zählten Namen der Stämme und Verbände – Cherusker, Sueben und andere – nicht eine gemeinsame Selbstbezeichnung „Germanen“. Eine gemeinsame „wir Germanen“-Identität ist nicht belegt; Forschung spricht von germanischen Gruppen.",
    },
    {
      q: "Wie lebten germanische Gruppen?",
      a: "Überwiegend bäuerlich: Langhäuser, Felder, Viehzucht und Handwerk mit Eisenwerkzeugen, Weberei und Keramik. Gesellschaftlich zählen Verwandtschaft, Gefolgschaft und Eliten mit Geschenken und Krieg. Dazu kamen Handel und Konflikte mit dem Römischen Reich. Archäologie zeigt Dörfer und Austausch, kein Bild einer Großstadt-Nation.",
    },
    {
      q: "Sind Germanen und Deutsche dasselbe?",
      a: "Nein. Die Gleichsetzung „Germanen = Deutsche“ ist vor allem eine Konstruktion des 19. Jahrhunderts. Arminius wurde zu „Hermann“ stilisiert; Tacitus wurde zur Ahnenbibel. Das Hermannsdenkmal von 1875 gehört zu dieser Nachdeutung. Antike Quellen kennen keine deutsche Nation; aus Wanderungen und Kontakten entstanden später andere Reiche und Identitäten.",
    },
    {
      q: "Welche Rolle spielt Caesar?",
      a: "Caesar prägt die Rhein-Grenze zwischen Galliern und Germanen in „De bello Gallico“ und demonstriert 55 v. Chr. römische Macht mit einer Rheinbrücke, die er wieder abreißen ließ. Seine Darstellung ist Politik und Propaganda, bleibt aber eine Leitquelle für den Germanen-Begriff. Früher kämpfte Marius gegen Kimbern und Teutonen.",
    },
    {
      q: "Wo lebten die Germanen?",
      a: "Nach römischen Quellen lebten germanische Gruppen zwischen Rhein, Donau und Weichsel bis nach Südskandinavien. Die Grenzen waren fließend; Caesar und Tacitus zeichnen Räume, keine festen Staaten. Östlich des Rheins gibt es Einfluss und Handel, aber keine dauerhafte Provinz wie in Gallien. Archäologie zeigt Vielfalt statt einer geschlossenen „Germanen-Karte“.",
    },
    {
      q: "Wie sahen die Germanen aus?",
      a: "Kleidung und Alltag kennt man vor allem aus Moor- und Grabfunden: wollene Gewänder, Fibeln, einfache Tracht. Römische Importgüter und Waffen erscheinen in Gräbern der Eliten. Tacitus’ „rotblond“ ist ein literarisches Topos, kein Messprotokoll. Körperbau und Haarfarbe variierten; feste Zentimeterangaben ohne Quellenbeleg gehören nicht hierher.",
    },
  ],
  sources: [
    "Tacitus, Germania (98 n. Chr.)",
    "Caesar, De bello Gallico",
    "Wolters, R.: Die Römer in Germanien (Überblick)",
    "Museum und Park Kalkriese: Kontext Arminius / Cherusker",
    "Römisch-Germanische Kommission / Landesmuseen: Siedlungsarchäologie",
    "Deutsche Eroberung Lexikon: Anschlussartikel Kimbern-Caesar und Varusschlacht",
  ],
  questions: [
    q("Wer prägte den Begriff „Germanen“ maßgeblich?", ["Die Germanen selbst", "Römische Autoren", "Mönche des Mittelalters", "Humanisten der Renaissance"], 1, "Vor allem Caesar und Tacitus als Sammelbegriff."),
    q("Wie heißt das Werk des Tacitus über die Germanen?", ["Annales", "Germania", "De bello Gallico", "Historia Francorum"], 1, "Es entstand 98 n. Chr."),
    q("Wann entstand Tacitus’ Germania?", ["55 v. Chr.", "9 n. Chr.", "98 n. Chr.", "476 n. Chr."], 2, "Kurze ethnographische Schrift der frühen Kaiserzeit."),
    q("Waren die Germanen eine einheitliche Nation?", ["Ja, mit einem König", "Nein – römischer Sammelbegriff für viele Gruppen", "Nur die Cherusker", "Nur Mythen"], 1, "Lokale Verbände statt Einheitsvolk."),
    q("Welche Lebensweise zeigt die Archäologie vor allem?", ["Nur Nomaden ohne Siedlung", "Bäuerlich mit Langhäusern und Viehzucht", "Nur Großstädte wie Rom", "Nur Klöster"], 1, "Dörfer, Felder, Handwerk – plus Kontakt mit Rom."),
    q("Warum ließ Caesar 55 v. Chr. eine Rheinbrücke bauen?", ["Für den Handel", "Als Machtdemonstration", "Für eine Stadtgründung", "Zur Flucht"], 1, "Kurze Überquerung, dann Abriss."),
    q("Welcher Stamm wird mit Arminius verbunden?", ["Helvetier", "Cherusker", "Ägypter", "Etrusker"], 1, "Cherusker im Weserraum."),
    q("Seit wann setzt man Germanen und Deutsche gleich?", ["Seit der Antike", "Seit Karl dem Großen", "Vor allem seit dem 19. Jahrhundert", "Erst seit 1990"], 2, "Nationale Konstruktion, keine antike Gleichung."),
  ],
  body: [
    "„Germanen“ ist vor allem eine Fremdbezeichnung römischer Autoren wie Caesar und Tacitus. Die so bezeichneten Gruppen – Cherusker, Chatten, Sueben und viele andere – verstanden sich selbst nicht als ein Volk.",
    "Archäologische Funde zeigen eine bäuerliche Lebensweise mit Langhäusern, Viehzucht und regem Austausch mit dem Römischen Reich. Die Gleichsetzung „Germanen = Deutsche“ ist eine Konstruktion des 19. Jahrhunderts.",
  ],
};
