import { q } from "@/data/helpers";

/** SEO long-form article: Kimbern, Teutonen und Caesar (Saison 00 / Folge 3) */
export const ARTICLE_KIMBERN_CAESAR = {
  id: "kimbern-caesar",
  episode: "e00-3",
  parent: "germanen",
  title: "Kimbern, Teutonen und Caesar",
  headline: "Kimbern, Teutonen und Caesar: Erste Zusammenstöße am Rhein",
  summary:
    "Ab 113 v. Chr. erschüttern Kimbern und Teutonen römische Heere; Marius siegt 102/101. Später setzt Caesar den Rhein als Grenze und baut 55 v. Chr. eine Brücke – vor allem als Machtdemonstration.",
  seo: {
    title: "Kimbern, Teutonen & Caesar am Rhein | Deutsche Eroberung",
    description:
      "Wer waren Kimbern und Teutonen, wie besiegte Marius sie 102/101 v. Chr. und warum baute Caesar 55 v. Chr. eine Brücke über den Rhein?",
    image: "/articles/kimbern-caesar/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-04T12:00:00+02:00",
  },
  answer: {
    heading: "Wer waren die Kimbern und Teutonen?",
    text:
      "Kimbern und Teutonen waren Gruppen aus dem Norden, die ab etwa 113 v. Chr. nach Süden zogen und mehrere römische Heere besiegten, bis Gaius Marius sie 102 und 101 v. Chr. schlug. Die Namen stammen aus römischer Überlieferung; die genaue Herkunft bleibt umstritten. Später setzt Caesar den Rhein als Grenze und baut 55 v. Chr. eine Brücke als Machtdemonstration.",
  },
  weiterlesen: [
    { id: "germanen", label: "Germanen: Sammelbegriff und Alltag" },
    { id: "varusschlacht", label: "Varusschlacht 9 n. Chr." },
  ],
  takeaways: [
    "Ab 113 v. Chr. ziehen Kimbern und Teutonen durch Europa und besiegen mehrere römische Heere.",
    "Gaius Marius schlägt sie 102 und 101 v. Chr. vernichtend – ein Wendepunkt für Rom.",
    "Julius Caesar beschreibt in „De bello Gallico“ den Rhein als Grenze zwischen Galliern und Germanen.",
    "55 v. Chr. lässt Caesar eine Rheinbrücke bauen – vor allem als Machtdemonstration, nicht als Dauerübergang.",
    "Diese frühen Konflikte gehören zur Vorgeschichte der späteren Germanen–Rom-Erzählung (Varusschlacht, Limes).",
  ],
  glossary: [
    { term: "Kimbern / Teutonen", text: "Gruppen, die ab dem späten 2. Jh. v. Chr. durch Europa ziehen und römische Heere schlagen, bis Marius sie besiegt." },
    { term: "Gaius Marius", text: "Römischer Feldherr und Konsul; Sieger über Teutonen (102) und Kimbern (101 v. Chr.)." },
    { term: "De bello Gallico", text: "Caesars Bericht über den Gallischen Krieg – prägt das Bild von Galliern, Germanen und dem Rhein." },
    { term: "Rheinbrücke 55 v. Chr.", text: "Kurzlebige Holzbrücke Caesars über den Rhein; Signal römischer Reichweite, danach Abriss." },
  ],
  promo: {
    products: ["chronistin-tee", "banner-poster", "lexikon-tote", "feldzug-cap"],
  },
  blocks: [
    {
      type: "video",
      src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1698052508618790%2F&show_text=false&width=267&t=0",
      href: "https://www.facebook.com/reel/1698052508618790/",
      width: 267,
      height: 476,
      title: "Kimbern, Teutonen und Caesar",
      caption: "90 Sekunden Einstieg: Erste Zusammenstöße am Rhein – Marius, Caesar und die Brücke von 55 v. Chr.",
      credit: "Facebook Reel · Deutsche Eroberung",
    },
    {
      type: "figure",
      src: "/articles/kimbern-caesar/hero.jpg",
      alt: "Illustration eines Wanderzugs von Kimbern und Teutonen durch Europa",
      width: 1200,
      height: 675,
      caption: "Illustration: Bewegungen großer Gruppen – und die Angst Roms vor dem Norden.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Lange vor Arminius und dem Limes lernt Rom Gruppen kennen, die aus dem Norden und Osten kommen: die **Kimbern** und **Teutonen**. Ab **113 v. Chr.** ziehen sie durch Europa, besiegen römische Heere und lösen eine Krise aus, die erst **Gaius Marius** 102/101 v. Chr. beendet. Jahrzehnte später formt **Julius Caesar** das Bild vom **Rhein** als Grenze – und lässt 55 v. Chr. eine Brücke bauen, die mehr Politik als Dauerbauwerk ist.",
    },
    {
      type: "p",
      text: "Dieser Artikel vertieft den [Germanen-Beitrag](/spiel/epoche/epoche-00/artikel/germanen) für Folge 3 der [Saison Vorgeschichte & Germanen](/spiel/epoche/epoche-00). Er liefert die Quiz-Fakten zu Kimbern, Marius, Caesar und der Rheinbrücke – und erklärt, warum diese Episoden den späteren Konflikt um Germanien vorbereiten.",
    },
    {
      type: "p",
      text: "Quellen sind römisch: Berichte, die Siege feiern und Gefahr dramatisieren. Archäologie und moderne Forschung korrigieren Details, aber die Kernchronologie bleibt schul- und quiztauglich. Wo Unsicherheit bleibt, sagen wir das klar.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Kimbern, Teutonen, Caesar" },
    {
      type: "table",
      caption: "Erste Zusammenstöße – Eckdaten",
      headers: ["Merkmal", "Angabe"],
      rows: [
        ["Beginn der Züge", "ab ca. 113 v. Chr."],
        ["Gruppen", "Kimbern und Teutonen (römische Namen)"],
        ["Römische Krise", "Niederlagen, u. a. bei Noreia und Arausio"],
        ["Entscheidung", "Marius siegt 102 (Teutonen) und 101 v. Chr. (Kimbern)"],
        ["Caesar-Text", "De bello Gallico – Rhein als Grenze"],
        ["Rheinbrücke", "55 v. Chr., Machtdemonstration"],
        ["Kontext", "Vorgeschichte zu Germanen–Rom / Varusschlacht"],
      ],
    },
    {
      type: "p",
      text: "Die Namen Kimbern und Teutonen stammen aus römischer Überlieferung. Herkunft und ethnische Zuordnung sind in der Forschung umstritten – oft mit dem nordmitteleuropäischen Raum und Wanderbewegungen verbunden. Für das Lernspiel reicht: große, mobile Verbände, die Rom im späten 2. Jahrhundert v. Chr. ernsthaft bedrohen.",
    },
    {
      type: "p",
      text: "Caesar gehört zeitlich später, gehört aber thematisch dazu: Er schreibt die **Grenze am Rhein** fest und macht „Germanen“ zum Gegenbegriff der Gallier. Kimbernkrieg und Caesar-Rhein sind zwei Kapitel derselben Lernspur – frühe Begegnung und politische Kartierung.",
    },
    { type: "h2", id: "zuege", text: "Die Kimbern- und Teutonenzüge" },
    {
      type: "p",
      text: "Ab etwa **113 v. Chr.** berichten Quellen von Bewegungen der Kimbern und Teutonen durch Europa. Sie besiegen römische Heere – darunter schwere Schläge, die in Rom als Katastrophe wahrgenommen werden. Orte wie **Noreia** und später **Arausio** (Orange) stehen für diese Angst: Legionen vernichtet, Vertrauen erschüttert.",
    },
    {
      type: "p",
      text: "Warum sie zogen, bleibt teilweise Spekulation: Klima, Bevölkerungsdruck, Suche nach Land, politische Dynamik in den Herkunftsregionen. Sicher ist die Wirkung: Rom muss reagieren, Heere reformieren, Feldherren mit Sondergewalten ausstatten. Die Krise wird zum Motor für den Aufstieg des **Marius**.",
    },
    {
      type: "callout",
      text: "Merksatz: Kimbern und Teutonen sind die frühen „Schocknachrichten“ aus dem Norden – bevor Tacitus und Arminius das Germanenbild prägen.",
    },
    {
      type: "p",
      text: "Wichtig gegen Mythen: Das war kein „deutscher Ursprungsfeldzug“. Es waren historische Wander- und Kriegskonflikte der späten Republik – in römischen Worten erzählt. Nationale Umdeutungen des 19. Jahrhunderts gehören nicht in die Antike zurückprojiziert.",
    },
    { type: "h2", id: "marius", text: "Marius siegt: Aquae Sextiae 102 und Vercellae 101 v. Chr." },
    {
      type: "figure",
      src: "/articles/kimbern-caesar/marius.jpg",
      alt: "Illustration roemischer Legionen unter Marius",
      width: 1200,
      height: 675,
      caption: "Illustration: Römische Disziplin trifft auf die Kimbern- und Teutonenzüge.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Gaius Marius** besiegt die **Teutonen** 102 v. Chr. und die **Kimbern** 101 v. Chr. Diese Siege beenden die unmittelbare Bedrohung und machen Marius zum Retter Roms in der öffentlichen Erzählung. Für den Schulkontext genügen die Jahre und der Name – Details der Schlachtfelder können je nach Quelle schwanken.",
    },
    {
      type: "p",
      text: "Marius steht zugleich für militärische Reformen und die Macht von Feldherren in der späten Republik. Der Kimbernkrieg ist also nicht nur „Barbarenkrieg“, sondern Teil der römischen Innenpolitik: Wer siegt, gewinnt Ruhm, Klientel und Einfluss. Plutarch und andere Traditionen stilisieren den Feldzug entsprechend.",
    },
    {
      type: "p",
      text: "Nach 101 v. Chr. verschwinden Kimbern und Teutonen als große Bedrohung aus dem Vordergrund. Das Trauma bleibt: Rom weiß, dass aus dem Norden Gefahr kommen kann. Genau dieses Gedächtnis speist später die Politik am Rhein und die Dramatik der [Varusschlacht](/spiel/epoche/epoche-00/artikel/varusschlacht).",
    },
    { type: "h2", id: "caesar", text: "Caesar, Gallien und der Rhein" },
    {
      type: "p",
      text: "In den 50er Jahren v. Chr. führt **Julius Caesar** den Gallischen Krieg. In **De bello Gallico** zeichnet er Gallier und Germanen – und den **Rhein** als Trennlinie. Die Darstellung dient der Rechtfertigung: wer jenseits des Rheins steht, ist „anders“, gefährlicher, ein Argument für Eingriffe und Grenzen.",
    },
    {
      type: "p",
      text: "Ob der Rhein ethnisch eine klare Grenze war, ist zweifelhaft. Politisch funktioniert er hervorragend. Caesar braucht eine Karte, die römische Leser verstehen. Deshalb gehört dieser Text in denselben Artikel wie die Kimbern: beides formt, wie Rom den Norden denkt.",
    },
    {
      type: "p",
      text: "Wer den [Germanen-Artikel](/spiel/epoche/epoche-00/artikel/germanen) gelesen hat, erkennt das Muster: Fremdbezeichnungen, Grenzlinien, Propaganda. Caesar liefert die Brücke (wörtlich und metaphorisch) zwischen früher Krise und späterer Kaiserzeit.",
    },
    { type: "h2", id: "bruecke", text: "Die Rheinbrücke von 55 v. Chr." },
    {
      type: "figure",
      src: "/articles/kimbern-caesar/bridge.jpg",
      alt: "Illustration von Caesars Holzbruecke ueber den Rhein",
      width: 1200,
      height: 675,
      caption: "Illustration: Eine Brücke als Signal – gebaut, gezeigt, wieder abgerissen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Im Jahr **55 v. Chr.** lässt Caesar eine **Holzbrücke** über den Rhein schlagen, überquert kurz und lässt die Brücke wieder abreißen. Ziel ist keine dauerhafte Provinzgründung östlich des Flusses, sondern eine **Machtdemonstration**: Rom kann jederzeit kommen.",
    },
    {
      type: "p",
      text: "Technisch prahlt der Bericht mit Ingenieurskunst – Pfähle, Strömung, Tempo. Politisch zählt die Botschaft an germanische Gruppen und an das römische Publikum. Wer nur „Brücke = Infrastruktur“ denkt, verpasst den Kern: Symbolpolitik am Grenzfluss.",
    },
    {
      type: "callout",
      text: "Quiz-Fakt: 55 v. Chr., Caesar, Rheinbrücke, Motiv = Machtdemonstration (danach Abriss).",
    },
    {
      type: "p",
      text: "Später werden Rhein und Donau zu langfristigen Bezugslinien römischer Macht – mit Kastellen, Städten und dem [Limes](/spiel/epoche/epoche-00/artikel/limes). Caesars Aktion ist ein frühes Kapitel dieser Grenzgeschichte, kein fertiges Kastellnetz.",
    },
    { type: "h2", id: "warum", text: "Warum das für Folge 3 zählt" },
    {
      type: "p",
      text: "Folge 3 heißt „Die Germanen im Blick Roms“. Ohne Kimbernkrieg fehlt der Schock; ohne Caesar fehlt die Kartierung. Zusammen erklären sie, warum Rom den Norden ernst nimmt und warum „Germanen“ zu einem Arbeitsbegriff der Politik wird – bevor Tacitus 98 n. Chr. stilisiert und Arminius 9 n. Chr. zuschlägt.",
    },
    {
      type: "p",
      text: "Im Spielparcours: erst [Wer waren die Germanen?](/spiel/epoche/epoche-00/artikel/germanen), dann dieser Artikel, danach Varusschlacht. So stapeln sich Begriff, frühe Kriege und große Niederlage ohne nationale Kurzschlüsse.",
    },
    {
      type: "p",
      text: "Vergleich zu den [Kelten](/spiel/epoche/epoche-00/artikel/kelten): Dort stehen Fürstensitze und Oppida im Vordergrund; hier Bewegungen, Feldzüge und römische Grenzpolitik. Beides gehört zur Vorgeschichte Mitteleuropas – mit unterschiedlichen Leitmotiven.",
    },
    { type: "h2", id: "quellen", text: "Quellen und Vorsicht" },
    {
      type: "p",
      text: "Caesar schreibt als Feldherr über sich selbst. Berichte zu Kimbern und Teutonen sind oft später und von Siegern geprägt. Zahlen von Heeren und Toten sind unzuverlässig. Namen können Sammelbegriffe sein. Trotzdem bleiben die Jahreszahlen und die Rolle des Marius robust genug für Schule und Quiz.",
    },
    {
      type: "p",
      text: "Gute Vermittlung sagt: Wir kennen die römische Erzählung besser als die Selbstsicht der Kimbern. Archäologie kann Wanderungen und Konfliktzonen stützen, ersetzt aber keine Tagebücher der Ziehenden. Genau diese Lücke macht Quellenkritik zur Kernkompetenz – nicht zum Spoiler.",
    },
    { type: "h2", id: "zeitleiste", text: "Zeitleiste" },
    {
      type: "timeline",
      items: [
        { date: "ab 113 v. Chr.", text: "Kimbern und Teutonen ziehen; römische Niederlagen erschüttern die Republik." },
        { date: "105 v. Chr.", text: "Schwere Niederlage bei Arausio (Orientierungswert in der Tradition)." },
        { date: "102 v. Chr.", text: "Marius besiegt die Teutonen." },
        { date: "101 v. Chr.", text: "Marius besiegt die Kimbern." },
        { date: "58–50 v. Chr.", text: "Caesars Gallischer Krieg; De bello Gallico entsteht." },
        { date: "55 v. Chr.", text: "Rheinbrücke Caesars – Machtdemonstration, danach Abriss." },
      ],
    },
    { type: "h2", id: "fazit", text: "Fazit: Schock, Sieg, Grenze" },
    {
      type: "p",
      text: "Kimbern und Teutonen bringen Rom an den Rand; Marius holt den Sieg zurück; Caesar zieht den Rhein als Linie und zeigt mit einer Brücke, wer den Fluss beherrschen kann. Das ist die Ouvertüre zur Germanen–Rom-Geschichte – nicht ihr Finale.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – Züge ab 113 v. Chr. und Marius 102/101. Zweitens – Caesar und der Rhein in De bello Gallico. Drittens – Brücke 55 v. Chr. als Machtdemonstration. Wer Folge 3 erobert, sollte sie können.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? „Wissen beweisen“ prüft genau diese Stationen – optional nach dem Germanen-Artikel und vor der Varusschlacht.",
    },
  ],
  faq: [
    {
      q: "Wann besiegte Marius Kimbern und Teutonen?",
      a: "Gaius Marius besiegte die Teutonen 102 v. Chr. und die Kimbern 101 v. Chr. Die Siege beendeten die unmittelbare Bedrohung und machten Marius in der römischen Erzählung zum Retter. Für Schule und Quiz reichen Jahre und Name; Schlachtfelddetails schwanken je nach Quelle.",
    },
    {
      q: "Was schreibt Caesar in „De bello Gallico“ über die Germanen?",
      a: "In „De bello Gallico“ beschreibt Caesar den Rhein als Grenze zwischen Galliern und Germanen – eine politisch nützliche Linie. Ob der Fluss ethnisch klar trennte, ist zweifelhaft; politisch funktioniert die Karte hervorragend. Wer jenseits des Rheins kämpfte, galt als besonders gefährlich. Das Werk prägt das römische Germanenbild nachhaltig.",
    },
    {
      q: "Warum baute Caesar 55 v. Chr. eine Rheinbrücke?",
      a: "Vor allem als Machtdemonstration: kurze Überquerung, danach Abriss – kein Dauerübergang. Caesar zeigte, dass Rom den Rhein jederzeit überschreiten konnte, wie schon 58 v. Chr. gegen Ariovist. Die Brücke war Signal, nicht Handelsstraße oder Festungsbau. Im Quiz ist genau diese Pointe prüfungsrelevant: Überqueren und wieder abreißen.",
    },
    {
      q: "Gehören Kimbern zum Germanen-Thema?",
      a: "Ja als frühe Begegnung Roms mit Gruppen aus dem Norden und Osten – thematisch vor und neben dem späteren Germanen-Diskurs. Ab etwa 113 v. Chr. zogen sie nach Süden und besiegten mehrere römische Heere, unter anderem bei Noreia und Arausio. Mehr zur Sammelbezeichnung im [Germanen-Artikel](/spiel/epoche/epoche-00/artikel/germanen).",
    },
    {
      q: "Ist das der Ursprung der Deutschen?",
      a: "Nein. Nationale Gleichsetzungen des 19. Jahrhunderts sind Mythen, keine antike Kontinuität. Kimbern und Teutonen erklären römische Krisen und Grenzpolitik, nicht eine Ursprungsnation. Marius’ Siege 102/101 v. Chr. beendeten die unmittelbare Bedrohung. Caesars Rhein-Linie folgt später; geradlinige Nationsgeschichten hält die Forschung nicht.",
    },
    {
      q: "Wer war Ariovist?",
      a: "Ariovist war ein suebischer Anführer, den Caesar 58 v. Chr. im Elsass besiegte – der erste große Rheinkonflikt in „De bello Gallico“. Er zeigt Caesars Germanenpolitik vor der Rheinbrücke von 55 v. Chr. und gehört zur frühen Begegnung Roms mit Gruppen östlich des Rheins.",
    },
  ],
  sources: [
    "Caesar, De bello Gallico",
    "Plutarch, Marius",
    "Überblicksdarstellungen zu Kimbern- und Teutonenzügen",
    "Wolters, R.: Die Römer in Germanien (Kontext Rhein / Germanenbild)",
    "Deutsche Eroberung Lexikon: Germanen und Varusschlacht",
  ],
  questions: [
    q("Welche Gruppen zogen ab 113 v. Chr. durch Europa und besiegten römische Heere?", ["Franken und Sachsen", "Kimbern und Teutonen", "Goten und Vandalen", "Hunnen und Awaren"], 1, "Sie besiegten Rom u. a. bei Noreia und Arausio."),
    q("Welcher römische Feldherr besiegte Kimbern und Teutonen?", ["Julius Caesar", "Gaius Marius", "Germanicus", "Drusus"], 1, "Marius siegte 102 und 101 v. Chr."),
    q("In welchem Jahr besiegte Marius die Teutonen?", ["113 v. Chr.", "102 v. Chr.", "55 v. Chr.", "9 n. Chr."], 1, "Ein Jahr später folgten die Kimbern (101)."),
    q("In welchem Werk beschreibt Caesar den Rhein als Grenze?", ["De bello Gallico", "Germania", "Res Gestae", "Naturalis historia"], 0, "Caesars Bericht über den Gallischen Krieg."),
    q("Warum ließ Caesar 55 v. Chr. eine Rheinbrücke bauen?", ["Für den Handel", "Als Machtdemonstration", "Für eine Stadtgründung", "Zur Flucht"], 1, "Er überquerte kurz und ließ die Brücke wieder abreißen."),
    q("Was geschah mit Caesars Rheinbrücke danach?", ["Sie steht noch heute", "Sie wurde wieder abgerissen", "Sie wurde zum Limes", "Sie wurde in Stein ersetzt"], 1, "Signal statt Dauerbauwerk."),
    q("Welcher Fluss wird bei Caesar zur Linie zwischen Galliern und Germanen?", ["Elbe", "Donau", "Rhein", "Mosel"], 2, "Politisch nützliche Grenze in De bello Gallico."),
    q("Sind Kimbern und Teutonen der Ursprung der Deutschen?", ["Ja, seit der Antike belegt", "Nein – nationale Mythen späterer Jahrhunderte", "Nur die Teutonen", "Nur über Tacitus"], 1, "Keine geradlinige Nationsgeschichte."),
  ],
  body: [
    "Ab 113 v. Chr. zogen Kimbern und Teutonen durch Europa und besiegten mehrere römische Heere, bis Gaius Marius sie 102/101 v. Chr. vernichtend schlug.",
    "Julius Caesar beschrieb in „De bello Gallico“ den Rhein als Grenze zwischen Galliern und Germanen und ließ 55 v. Chr. eine Brücke über den Fluss bauen – vor allem als Machtdemonstration.",
  ],
};
