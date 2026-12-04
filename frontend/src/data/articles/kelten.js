import { q } from "@/data/helpers";

/** SEO long-form article: Kelten in Sueddeutschland (Saison 00 / Folge 2) */
export const ARTICLE_KELTEN = {
  id: "kelten",
  episode: "e00-2",
  parent: null,
  title: "Kelten in Süddeutschland",
  headline: "Kelten in Süddeutschland: Heuneburg, Hochdorf und Oppida",
  summary:
    "Fürstensitze an der Donau, das Grab von Hochdorf mit der bronzenen Liege und große befestigte Siedlungen wie Manching – was die Eisenzeit der Kelten in Süddeutschland ausmacht.",
  seo: {
    title: "Kelten in Deutschland: Heuneburg & Co. | Deutsche Eroberung",
    description:
      "Wer waren die Kelten, wo lebten sie in Deutschland und was unterscheidet sie von den Germanen? Heuneburg, Hochdorf, Manching – mit Quellen.",
    image: "/articles/kelten/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-04T12:00:00+02:00",
  },
  answer: {
    heading: "Wer waren die Kelten?",
    text:
      "Kelten sind ein Sammelbegriff für eisenzeitliche Gruppen ab etwa 800 v. Chr. mit verwandten Sprachen und kulturellen Mustern – keine einheitliche Nation. In Deutschland lagen Schwerpunkte vor allem in Süd- und Westdeutschland (Baden-Württemberg, Bayern, Hessen, Rheinland) als Hallstatt- und Latène-Kerngebiet; Leitorte hier sind Heuneburg, Hochdorf und Manching. Der Name kommt von griechischen und römischen Außenbezeichnungen.",
  },
  takeaways: [
    "In der Eisenzeit entstanden in Süddeutschland keltische Machtzentren – darunter die Heuneburg an der Donau (6. Jh. v. Chr.).",
    "Das Fürstengrab von Hochdorf (um 530 v. Chr.) enthielt reiche Beigaben, darunter eine bronzene Liege auf Rädchen.",
    "Später bauten Kelten große befestigte Siedlungen, sogenannte Oppida – etwa Manching in Bayern.",
    "„Kelten“ ist ein Sammelbegriff für Gruppen mit verwandten Sprachen und kulturellen Mustern, keine einheitliche Nation.",
    "Eisenzeit heißt: Eisenwerkzeuge und -waffen prägen Technik und Alltag neben Handel und Prunk.",
  ],
  glossary: [
    { term: "Heuneburg", text: "Frühkeltischer Fürstensitz an der Donau (Baden-Württemberg); im 6. Jh. v. Chr. ein wichtiges Zentrum nördlich der Alpen." },
    { term: "Hochdorf", text: "Fürstengrab um 530 v. Chr. bei Eberdingen-Hochdorf; bekannt u. a. für die bronzene Liege." },
    { term: "Oppidum", text: "Große befestigte keltische Siedlung der späten Eisenzeit; Beispiel: Manching in Bayern." },
    { term: "Hallstatt / Latène", text: "Stufen der mitteleuropäischen Eisenzeit; Hallstatt früher, Latène später – oft mit „keltischer“ Kultur verbunden." },
  ],
  promo: {
    products: ["chronistin-tee", "banner-poster", "lexikon-tote", "feldzug-cap"],
  },
  blocks: [
    {
      type: "video",
      src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2265795117317717%2F&show_text=false&width=267&t=0",
      href: "https://www.facebook.com/reel/2265795117317717/",
      width: 267,
      height: 476,
      title: "Kelten in Süddeutschland",
      caption: "90 Sekunden Einstieg: Heuneburg, Hochdorf und Oppida – Macht in der Eisenzeit.",
      credit: "Facebook Reel · Deutsche Eroberung",
    },
    {
      type: "figure",
      src: "/articles/kelten/hero.jpg",
      alt: "Illustration eines keltischen Fuerstensitzes an der Donau",
      width: 1200,
      height: 675,
      caption: "Illustration: Macht und Siedlung in der Eisenzeit Süddeutschlands.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Lange vor Arminius und dem Limes prägen **keltische Gruppen** Süddeutschland: Fürstensitze auf Anhöhen, reiche Gräber, später riesige befestigte Siedlungen. Die **Eisenzeit** bringt neue Technik – und neue Formen von Macht. Wer Folge 2 der [Saison Vorgeschichte & Germanen](/spiel/epoche/epoche-00) spielt, braucht Heuneburg, Hochdorf und Oppida.",
    },
    {
      type: "p",
      text: "Nach der [Himmelsscheibe von Nebra](/spiel/epoche/epoche-00/artikel/nebra) wechselt der Fokus von Bronze-Himmelsbildern zu Eisenzeit-Herrschaft. Die Kelten der Region handeln über die Alpen, bauen monumentale Anlagen und hinterlassen Gräber, die bis heute Museen füllen. Gleichzeitig ist „Kelte“ kein Ausweis einer einheitlichen Nation – sondern ein historischer Sammelbegriff.",
    },
    {
      type: "p",
      text: "Dieser Artikel erklärt Steckbrief, Heuneburg, Hochdorf, Oppida und den Übergang zur Begegnung mit Rom. Wo Populärmythen (Hörnerhelme, „ein Volk“) irreführen, korrigieren wir. Für Schule und Quiz bleiben die Kernfakten klar und prüfbar.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Kelten in Süddeutschland" },
    {
      type: "table",
      caption: "Eisenzeitliche Keltenwelt – Eckdaten",
      headers: ["Merkmal", "Angabe"],
      rows: [
        ["Zeitraum (Fokus)", "ca. 800–50 v. Chr. (Hallstatt / Latène)"],
        ["Region", "Süddeutschland, angrenzend Alpenraum / Mitteleuropa"],
        ["Leitorte", "Heuneburg, Hochdorf, Manching u. a."],
        ["Frühe Macht", "Fürstensitze (6. Jh. v. Chr.)"],
        ["Berühmtes Grab", "Hochdorf um 530 v. Chr. (Bronzeliege)"],
        ["Späte Siedlungen", "Oppida (große Befestigungen)"],
        ["Technik", "Eisen neben Handel, Keramik, Prunkgütern"],
      ],
    },
    {
      type: "p",
      text: "Die Eisenzeit beginnt in Mitteleuropa grob um **800 v. Chr.** (Hallstattzeit). Später folgt die Latènezeit – oft eng mit dem Bild „der Kelten“ verbunden. Absolute Grenzen sind fließend; für das Lernspiel reicht: Eisenzeit = neues Kapitel nach der Bronzezeit, mit Fürsten, Gräbern und später Oppida.",
    },
    {
      type: "p",
      text: "Wichtig: Kelten sprechen verwandte Sprachen und teilen kulturelle Muster – aber sie sind keine moderne Staatsnation. Caesar und andere antike Autoren beschreiben „Kelten/Gallier“ aus römischer Sicht. Archäologie zeigt lokale Vielfalt: Süddeutschland hat eigene Zentren und Grabrituale.",
    },
    {
      type: "p",
      text: "Wer nur Comics kennt, denkt an Hörnerhelme und Barbaren. Die Realität ist handwerklich, vernetzt und oft luxuriös: Importwaren aus dem Mittelmeerraum, Gold und Bronze in Gräbern, sorgfältig gebaute Siedlungen. Genau das macht Heuneburg und Hochdorf so stark für den Geschichtsunterricht.",
    },
    { type: "h2", id: "eisenzeit", text: "Was die Eisenzeit verändert" },
    {
      type: "p",
      text: "Eisen ist härter und – je nach Zugang – breiter nutzbar als Bronze. Werkzeuge und Waffen verändern Landwirtschaft, Handwerk und Krieg. Gleichzeitig bleibt Prestige an seltenen Materialien und Importen hängen: Korallen, Mittelmeerkeramik, Edelmetalle. Eisenzeit heißt also Technik **und** Status.",
    },
    {
      type: "p",
      text: "Soziale Unterschiede werden sichtbarer. Fürstensitze und Prunkgräber zeigen Eliten, die Land, Arbeitskraft und Fernhandel organisieren. Unter ihnen leben Bauern, Handwerker und Abhängige – die meisten Spuren sind alltäglich und weniger spektakulär als ein Fürstengrab, aber sie tragen die Wirtschaft.",
    },
    {
      type: "p",
      text: "Landschaftlich prägen Wallanlagen, Grabhügel und Siedlungsplätze die Karte Süddeutschlands. Viele Orte sind heute Museen, Parks oder Bodendenkmale. Wer vor Ort geht, sieht oft Rekonstruktionen – die Originalfunde liegen geschützt in Sammlungen.",
    },
    {
      type: "callout",
      text: "„Kelten“ im Schul- und Spielkontext meint eisenzeitliche Gruppen Mitteleuropas/Süddeutschlands – nicht eine einzige Königsdynastie.",
    },
    { type: "h2", id: "heuneburg", text: "Die Heuneburg an der Donau" },
    {
      type: "figure",
      src: "/articles/kelten/heuneburg.jpg",
      alt: "Illustration der Heuneburg mit stilisierter Mauer",
      width: 1200,
      height: 675,
      caption: "Illustration: Heuneburg – frühkeltischer Fürstensitz an der Donau.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die **Heuneburg** bei Hundersingen an der Donau gehört zu den bekanntesten frühkeltischen Zentren. Im **6. Jahrhundert v. Chr.** war sie eines der wichtigsten Machtzentren **nördlich der Alpen**. Befestigung, Siedlung und Kontakte in den Süden machen sie zum Lehrstück: Hier sitzt Elite, hier fließt Handel, hier wird gebaut.",
    },
    {
      type: "p",
      text: "Berühmt ist die Phase mit einer Mauer in **Lehmziegeltechnik** – ein Bau, der mediterrane Anregungen spiegelt. Ob „Stadt“ im antiken Sinn oder Fürstensitz mit Vorstadt: Die Debatte läuft. Für Quiz und Schule reicht die klare Zuordnung: **frühkeltischer Fürstensitz an der Donau**, 6. Jh. v. Chr.",
    },
    {
      type: "p",
      text: "Um die Heuneburg gruppieren sich Grabhügel und Siedlungsspuren. Die Landschaft erzählt Macht: Wer oben sitzt, kontrolliert Routen und Ressourcen. Wer unten arbeitet, trägt den Alltag. Archäologie macht diese Hierarchie sichtbar, ohne jeden Bewohner namentlich zu kennen.",
    },
    {
      type: "p",
      text: "Für Besucherinnen und Besucher gibt es Freilicht- und Museumselemente rund um die Heuneburg. Rekonstruktionen helfen, Wälle und Häuser zu verstehen – immer mit dem Hinweis: Modelle sind Deutungen auf Basis von Befunden.",
    },
    {
      type: "p",
      text: "Die Donau als Verkehrsader erklärt den Standort: Flüsse verbinden Regionen, erleichtern Transport und Kontrolle. Ein Fürstensitz an der Donau sitzt an einer der großen Linien Mitteleuropas – strategisch und symbolisch.",
    },
    { type: "promo", slot: "mid", index: 2 },
    { type: "h2", id: "hochdorf", text: "Das Fürstengrab von Hochdorf" },
    {
      type: "figure",
      src: "/articles/kelten/hochdorf.jpg",
      alt: "Illustration der bronzenen Liege aus dem Fuerstengrab von Hochdorf",
      width: 1200,
      height: 675,
      caption: "Illustration: Bronzeliege mit Rädchen – Leitfund von Hochdorf.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Um **530 v. Chr.** wurde bei **Hochdorf** (Eberdingen) ein Mann mit außergewöhnlichen Beigaben bestattet. Das Grab ist ein Schlüsselstück der frühkeltischen Elite: Wagen, Trinkservice, Goldschmuck – und die berühmte **bronzene Liege auf Rädchen**. Der Tote lag darauf; das Möbelstück verbindet Prunk und Ritual.",
    },
    {
      type: "p",
      text: "Im Quiz lautet die Pointe: das ungewöhnliche Möbelstück ist eine **bronzene Liege**, kein goldener Thron und kein Elfenbeinbett. Genau solche Merkhilfen machen Hochdorf spielbar – und bleiben archäologisch korrekt.",
    },
    {
      type: "p",
      text: "Prunkgräber zeigen, was Eliten sich leisten konnten und was sie fürs Jenseits (oder fürs Ansehen der Lebenden) für nötig hielten. Importierte und lokal gefertigte Objekte mischen sich. Hochdorf ist deshalb auch ein Kapitel über Fernkontakte: Süddeutschland war kein Isolat.",
    },
    {
      type: "p",
      text: "Das **Keltenmuseum Hochdorf** vermittelt Fund und Rekonstruktionen. Wer die Liege sieht – original oder nachgebildet – versteht sofort, warum das Grab berühmt ist: Es ist greifbarer Luxus der Eisenzeit, nicht nur abstrakte „Macht“.",
    },
    {
      type: "p",
      text: "Gräber wie Hochdorf sind Momentaufnahmen eines Rituals. Was im Leben dauerhaft war – Häuser, Felder, Werkstätten – vergeht leichter. Deshalb wirken Elitegräber in Museen so dominant: Sie überliefern das Spektakuläre besonders gut.",
    },
    {
      type: "stats",
      items: [
        { value: "6. Jh. v. Chr.", label: "Bluete der Heuneburg" },
        { value: "~530 v. Chr.", label: "Grab von Hochdorf" },
        { value: "Oppida", label: "Spaete Grosssiedlungen" },
      ],
    },
    { type: "h2", id: "oppida", text: "Oppida: große befestigte Siedlungen" },
    {
      type: "p",
      text: "In der späteren Eisenzeit entstehen **Oppida**: große, oft wallbewehrte Siedlungen mit Handwerk, Handel und dichter Bebauung. Ein bekanntes Beispiel in Bayern ist **Manching**. Oppida sind keine römischen Kastelle und keine mittelalterlichen Burgen – sie sind keltische Großformen eigener Art.",
    },
    {
      type: "p",
      text: "Im Quiz: Große befestigte Keltensiedlungen heißen **Oppida**. Manching steht als Merkort. Wälle, Tore und Innenbebauung zeigen Organisation im großen Maßstab – näher an „Stadt“ als viele frühere Weiler, auch wenn antike Autoren und moderne Definitionen streiten.",
    },
    {
      type: "p",
      text: "Oppida markieren eine neue Phase: mehr Menschen an einem Ort, spezialisiertes Handwerk, Münzen und Fernhandel in der Spätlatènezeit. Gleichzeitig gerät die keltische Welt zunehmend in den Sog römischer Expansion – in Gallien dramatisch, in Süddeutschland mit eigener Zeitlinie bis zur römischen Provinzialisierung.",
    },
    {
      type: "p",
      text: "Das **Kelten Römer Museum Manching** verbindet beide Welten: keltische Siedlung und spätere römische Präsenz. Für Saison 00 ist Manching der Oppidum-Anker, bevor Folge 3 die Germanen im Blick Roms aufgreift.",
    },
    { type: "h2", id: "alltag", text: "Alltag, Handwerk und Austausch" },
    {
      type: "p",
      text: "Neben Fürsten gab es den Alltag: Ackerbau, Viehzucht, Töpferei, Eisenverarbeitung, Textilien. Frauen und Männer arbeiteten in Haushalten, die mehr produzierten als nur für den Eigenbedarf – Überschüsse ernährten Eliten und Handwerk. Ohne diesen Unterbau wären Heuneburg und Hochdorf undenkbar.",
    },
    {
      type: "p",
      text: "Handel verbindet Süddeutschland mit dem Mittelmeerraum und Nachbarregionen. Wein, Keramik, Korallen und Metallobjekte erscheinen in Elitekontexten. Umgekehrt fließen Rohstoffe und Produkte nach Süden. Die Alpen sind Grenze und Brücke zugleich.",
    },
    {
      type: "p",
      text: "Religion und Ritual erschließen sich vor allem über Gräber, Heiligtümer und Opferfunde – selten über Texte der Kelten selbst in dieser Region. Deshalb bleibt vieles Deutung. Gute Vermittlung sagt: Wir sehen Handlungen und Objekte, nicht fertige Glaubensbekenntnisse.",
    },
    {
      type: "p",
      text: "Kinder lernen Handwerk und Feldarbeit im Haushalt; Spezialisten schmieden Eisen und treiben Handel. Die Eisenzeit ist kein ständiges Schlachtgemälde – sie ist vor allem Produktion, Vorrat und soziale Ordnung, unterbrochen von Festen, Konflikten und Bestattungen. Genau diese Mischung macht die Epoche glaubwürdig.",
    },
    { type: "h2", id: "mythos", text: "Mythen und Missverständnisse" },
    {
      type: "p",
      text: "Hörnerhelme als Standard? Meist nein – ein modernes Bild. Einheitliches „Keltenreich Deutschland“? Nein. Druiden als Fantasy-Zauberer? Überzeichnet. Die historische Keltenwelt ist regional, handwerklich und politisch fragmentiert – und gerade deshalb interessant.",
    },
    {
      type: "p",
      text: "Auch die Gleichsetzung „Kelten = Iren/Schotten von heute“ greift für Süddeutschland der Eisenzeit zu kurz. Sprachen und Traditionen wandern und wandeln sich über Jahrtausende. Archäologie vor Ort bleibt der beste Einstieg für Saison 00.",
    },
    {
      type: "callout",
      text: "Für das Quiz zählen Heuneburg (Fürstensitz), Hochdorf (Bronzeliege) und Oppida/Manching – nicht Hörnerhelm-Klischees.",
    },
    { type: "h2", id: "rom", text: "Ausblick: Kelten, Germanen, Rom" },
    {
      type: "p",
      text: "Später beschreiben römische Autoren Kelten/Gallier und Germanen – oft mit politischen Interessen. In Süddeutschland endet die freie keltische Eisenzeit mit der Eingliederung in römische Herrschaftsräume. Städte wie Augsburg wachsen auf römischen Grundlagen; das Lexikon greift das in den Römerstadt-Artikeln auf.",
    },
    {
      type: "p",
      text: "Folge 3 öffnet den Blick auf [Germanen](/spiel/epoche/epoche-00/artikel/germanen) im römischen Diskurs – ein anderer Sammelbegriff, eine andere Geschichte. Wer Kelten und Germanen säuberlich trennt, vermeidet den Fehler, alles „vor den Römern“ zu einer Masse zu machen.",
    },
    {
      type: "p",
      text: "Der Bogen in Saison 00 bleibt: von [Neandertalern](/spiel/epoche/epoche-00/artikel/neandertaler) und [Eiszeitkunst](/spiel/epoche/epoche-00/artikel/eiszeitkunst) über [Bandkeramiker](/spiel/epoche/epoche-00/artikel/bandkeramik) und Nebra bis zu Kelten – und weiter zu Rom. Jedes Kapitel hat eigene Leitfunde.",
    },
    { type: "h2", id: "museen", text: "Wo man Kelten heute sieht" },
    {
      type: "p",
      text: "Zentrale Anlaufstellen sind das Umfeld der **Heuneburg**, das **Keltenmuseum Hochdorf** und das **Kelten Römer Museum Manching**. Dazu kommen Landesmuseen mit Eisenzeit-Abteilungen. Originale sind empfindlich; Rekonstruktionen und digitale Vermittlung ergänzen.",
    },
    {
      type: "p",
      text: "Für das Lernspiel reichen drei Merkorte: Heuneburg = Fürstensitz, Hochdorf = Bronzeliege, Manching = Oppidum. Wer die drei kann, besteht den Kelten-Teil von Folge 2 – und hat ein Gerüst für Museumsbesuche.",
    },
    {
      type: "p",
      text: "Bodendenkmale verdienen Schutz. Raubgrabungen zerstören Kontext wie bei der Himmelsscheibe – nur eben bei Gräbern und Siedlungen der Eisenzeit. Öffentliche Archäologie lebt von Geduld und Gesetz, nicht von Schatzjägerromantik.",
    },
    { type: "h2", id: "kontrast", text: "Von der Himmelsscheibe zu den Fürsten" },
    {
      type: "table",
      caption: "Zwei Kapitel von Folge 2",
      headers: ["Thema", "Himmelsscheibe (Nebra)", "Kelten (Sueddeutschland)"],
      rows: [
        ["Zeit", "fruehe Bronzezeit (~3600 J.)", "Eisenzeit (u. a. 6. Jh. / spaeter)"],
        ["Leitobjekt", "Bronzescheibe mit Gold", "Fuerstensitze, Grab, Oppida"],
        ["Botschaft", "Himmelsbild / Hort", "Macht, Pracht, Grosssiedlung"],
        ["Quiz-Kern", "Alter, Fund, Plejaden", "Heuneburg, Liege, Oppida"],
      ],
    },
    {
      type: "p",
      text: "Bronzezeit und Eisenzeit sind keine scharfen Mauern im Alltag der Menschen – aber sie helfen der Orientierung. Nebra zeigt symbolisches Himmelswissen; Kelten zeigen organisierte Macht in Landschaft und Grab. Zusammen machen sie Folge 2 rund.",
    },
    {
      type: "p",
      text: "Wer beide Artikel liest, trainiert den Epochenwechsel: von Hort und Himmel zu Wall und Fürstengrab. Das ist genau die Bewegung, die das Quiz abbildet – und die Museen in Sachsen-Anhalt und Baden-Württemberg/Bayern getrennt erzählen.",
    },
    { type: "h2", id: "zeitleiste", text: "Zeitleiste" },
    {
      type: "timeline",
      items: [
        { year: "ca. 800 v. Chr.", text: "Beginn der Eisenzeit (Hallstatt) in Mitteleuropa – Orientierungswert." },
        { year: "6. Jh. v. Chr.", text: "Bluete der Heuneburg als fruehkeltischer Fuerstensitz an der Donau." },
        { year: "um 530 v. Chr.", text: "Fuerstengrab von Hochdorf mit bronzener Liege." },
        { year: "spaete Eisenzeit", text: "Oppida wie Manching – grosse befestigte Siedlungen." },
        { year: "1. Jh. v. Chr. ff.", text: "Roemische Expansion; keltische Welt gerät unter Druck / wird provinzialisiert." },
      ],
    },
    { type: "h2", id: "fazit", text: "Fazit: Macht sichtbar gemacht" },
    {
      type: "p",
      text: "Die Kelten Süddeutschlands hinterlassen keine einheitliche Flagge, aber klare Orte: **Heuneburg** als Fürstensitz, **Hochdorf** als Prunkgrab mit Bronzeliege, **Oppida** wie Manching als Großsiedlungen. Eisenzeit heißt Technik, Handel und Hierarchie – greifbar in Wällen und Gräbern.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – Heuneburg ist das 6.-Jahrhundert-Zentrum an der Donau. Zweitens – Hochdorf liefert die bronzene Liege als Merkbild. Drittens – Oppida sind die großen befestigten Siedlungen der späteren Keltenzeit. Wer Folge 2 erobert, sollte sie können.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? Folge 2 verbindet Nebra mit Heuneburg, Hochdorf und Manching – optional nach diesem Artikel und dem Beitrag zur Himmelsscheibe.",
    },
  ],
  faq: [
    {
      q: "Wer waren die Kelten in Süddeutschland?",
      a: "In Süddeutschland lebten eisenzeitliche Gruppen, die wir heute als Kelten fassen: verwandte Sprachen und kulturelle Muster, sichtbar in Fürstensitzen, Prunkgräbern und Oppida. Caesar und andere Römer beschreiben sie von außen – kein Selbstname „Kelten“. Es war keine einheitliche Nation. Leitorte sind die Heuneburg an der Donau, Hochdorf und Manching.",
    },
    {
      q: "Was ist die Heuneburg?",
      a: "Die Heuneburg ist ein frühkeltischer Fürstensitz an der Donau bei Hundersingen. Im 6. Jahrhundert v. Chr. gehörte sie zu den wichtigsten Zentren nördlich der Alpen. Bekannt ist eine Mauer in Lehmziegeltechnik mit mediterranen Anregungen. Mauern, Handel und Siedlungsspuren zeigen Macht und Vernetzung in der Hallstattzeit.",
    },
    {
      q: "Was fand man im Fürstengrab von Hochdorf?",
      a: "Im Fürstengrab von Hochdorf (um 530 v. Chr.) lagen reiche Beigaben, darunter eine bronzene Liege auf Rädchen. Dazu kamen Gold, Wagen und Trinkgeschirr. Im Quiz ist die Liege das Merkbild – kein goldener Thron. Das Grab zeigt Status und Handwerk frühkeltischer Eliten in Süddeutschland.",
    },
    {
      q: "Was sind Oppida?",
      a: "Oppida sind große befestigte keltische Siedlungen der späteren Eisenzeit. Ein bekanntes Beispiel ist Manching in Bayern. Wälle, Tore und Innenbebauung zeigen Organisation im großen Maßstab. Sie dienten als Zentren für Handel, Handwerk und Kontrolle – Vorformen urbaner Strukturen vor der römischen Stadt.",
    },
    {
      q: "Wann beginnt die Eisenzeit in Mitteleuropa?",
      a: "Orientierungswert: um 800 v. Chr. mit der Hallstattzeit. Später folgt die Latènezeit mit Oppida und neuen Formen von Handwerk und Siedlung. Eisen ist härter und breiter nutzbar als Bronze; Prestige hängt weiter an Importen und Edelmetallen. Eisenwerkzeuge und -waffen prägen Technik und Alltag neben Handel und Prunk.",
    },
    {
      q: "Trugen Kelten Hörnerhelme?",
      a: "Hörnerhelme sind vor allem ein modernes Klischee. Typische Helme und Ausrüstung sehen anders aus; Hörner sind keine Standardausstattung. Archäologie zeigt handwerkliche Pracht und Fernhandel – nicht Barbaren-Karikaturen. Funde wie Hochdorf zeigen eher Prunk, Fibeln und Tracht – nicht das Comic-Bild mit Hörnern.",
    },
    {
      q: "Wo kann man Keltenfunde sehen?",
      a: "Unter anderem im Umfeld der Heuneburg, im Keltenmuseum Hochdorf und im Kelten Römer Museum Manching sowie in Landesmuseen mit Eisenzeit-Abteilungen. Dort liegen Originalfunde und Rekonstruktionen zu Fürstensitzen, Gräbern und Oppida. Rekonstruktionen helfen bei Wällen und Häusern – mit Hinweis, dass Modelle Deutungen sind.",
    },
    {
      q: "Wo lebten die Kelten in Deutschland?",
      a: "Schwerpunkte lagen in Süd- und Westdeutschland: Baden-Württemberg, Bayern, Hessen und das Rheinland als Hallstatt- und Latène-Kerngebiet. Leitorte dieses Artikels sind Heuneburg, Hochdorf und Manching an Donau und in Bayern. Weitere eisenzeitliche Zentren gab es auch weiter nördlich; die Grenzen blieben fließend.",
    },
    {
      q: "Was ist der Unterschied zwischen Kelten und Germanen?",
      a: "Beide Namen sind Außenbezeichnungen griechischer und römischer Autoren, keine Selbstnationen. Keltisch und germanisch bezeichnen unterschiedliche Sprachfamilien; Caesar zog am Rhein eine politische Linie. In der Praxis mischten sich Gruppen – der Gegensatz ist oft römisches Ordnungsdenken. Mehr zum römischen Sammelbegriff im [Germanen-Artikel](/spiel/epoche/epoche-00/artikel/germanen).",
    },
  ],
  sources: [
    "Keltenmuseum Hochdorf: Fürstengrab und Dauerausstellung",
    "Heuneburg / Freilicht- und Forschungseinrichtungen an der Donau",
    "Kelten Römer Museum Manching: Oppidum und römische Zeit",
    "Überblicksforschung zu Hallstatt- und Latènekultur in Süddeutschland",
    "Landesämter für Denkmalpflege Baden-Württemberg und Bayern: Eisenzeitbefunde",
    "Deutsche Eroberung Lexikon: Anschlussartikel Himmelsscheibe und Germanen",
  ],
  questions: [
    q("Was ist die Heuneburg?", ["Eine Römerstadt", "Ein frühkeltischer Fürstensitz an der Donau", "Eine Stauferburg", "Ein Kloster"], 1, "Im 6. Jh. v. Chr. wichtiges Zentrum nördlich der Alpen."),
    q("Welches ungewöhnliche Möbelstück fand man im Fürstengrab von Hochdorf?", ["Einen Thron aus Gold", "Eine bronzene Liege", "Einen Spiegel aus Glas", "Ein Bett aus Elfenbein"], 1, "Liege auf Rädchen, um 530 v. Chr."),
    q("Wie nennt man große befestigte Keltensiedlungen?", ["Kastelle", "Pfalzen", "Oppida", "Vici"], 2, "Z. B. Manching in Bayern."),
    q("Welches Metall gab der Eisenzeit vor allem den Namen?", ["Kupfer", "Eisen", "Zinn", "Gold"], 1, "Ab ca. 800 v. Chr. (Hallstattzeit)."),
    q("Wann etwa datiert das Fürstengrab von Hochdorf?", ["um 5500 v. Chr.", "um 530 v. Chr.", "9 n. Chr.", "476 n. Chr."], 1, "Frühkeltische Elite."),
    q("Welches Oppidum in Bayern ist besonders bekannt?", ["Saalburg", "Manching", "Kalkriese", "Trier"], 1, "Kelten Römer Museum Manching."),
    q("Waren die Kelten eine einheitliche Nation?", ["Ja, mit einem König für ganz Europa", "Nein – Sammelbegriff für verwandte Gruppen", "Nur in Rom", "Nur Mythen"], 1, "Vielfalt statt Einheitsstaat."),
    q("Hörnerhelme als Standard der Kelten – stimmt das?", ["Ja, archäologisch überall belegt", "Nein, vor allem ein modernes Klischee", "Nur bei den Bandkeramikern", "Nur bei Neandertalern"], 1, "Vermittlung korrigiert das Bild."),
  ],
  body: [
    "In der Eisenzeit entstanden in Süddeutschland keltische Machtzentren wie die Heuneburg an der Donau (6. Jh. v. Chr.). Das Grab des Keltenfürsten von Hochdorf (um 530 v. Chr.) enthielt reiche Beigaben, darunter eine bronzene Liege auf Rädchen.",
    "Später bauten die Kelten große befestigte Siedlungen, sogenannte Oppida – etwa Manching in Bayern.",
  ],
};
