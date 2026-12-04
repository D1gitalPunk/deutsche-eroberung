import { q } from "@/data/helpers";

/** SEO long-form article: Himmelsscheibe von Nebra (Saison 00 / Folge 2) */
export const ARTICLE_NEBRA = {
  id: "nebra",
  episode: "e00-2",
  parent: null,
  title: "Die Himmelsscheibe von Nebra",
  headline: "Himmelsscheibe von Nebra: Bronze, Gold und der älteste Himmelsblick",
  summary:
    "Rund 3600 Jahre alt, gefunden bei Nebra in Sachsen-Anhalt: Was die bronzene Scheibe mit Goldauflagen zeigt, wie sie entdeckt wurde – und warum sie UNESCO-Weltdokumentenerbe ist.",
  seo: {
    title: "Himmelsscheibe von Nebra: Alter & Fund | Deutsche Eroberung",
    description:
      "Was zeigt die Himmelsscheibe von Nebra, wie alt ist sie und wer fand sie? Fund 1999, Polizeiaktion 2002, Plejaden und Landesmuseum Halle.",
    image: "/articles/nebra/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-04T12:00:00+02:00",
  },
  answer: {
    heading: "Was ist die Himmelsscheibe von Nebra?",
    text:
      "Die Himmelsscheibe von Nebra ist eine Bronzescheibe mit Goldauflagen, rund 3600 Jahre alt, und gilt als älteste bekannte konkrete Himmelsdarstellung. Raubgräber fanden sie 1999 auf dem Mittelberg bei Nebra in Sachsen-Anhalt; 2002 holte eine Polizeiaktion sie zurück. Heute liegt sie im Landesmuseum für Vorgeschichte Halle und gehört seit 2013 zum UNESCO-Weltdokumentenerbe.",
  },
  takeaways: [
    "Die Himmelsscheibe von Nebra ist rund 3600 Jahre alt und stammt aus der frühen Bronzezeit.",
    "Sie wurde 1999 von Raubgräbern auf dem Mittelberg bei Nebra (Sachsen-Anhalt) gefunden und 2002 in einer Polizeiaktion sichergestellt.",
    "Goldauflagen zeigen Sonne oder Vollmond, Mondsichel und Sterne – vermutlich die Plejaden.",
    "Sie gilt als älteste bekannte konkrete Himmelsdarstellung.",
    "Seit 2013 gehört sie zum UNESCO-Weltdokumentenerbe; zu sehen u. a. im Landesmuseum Halle.",
  ],
  glossary: [
    { term: "Himmelsscheibe", text: "Bronzescheibe mit Goldauflagen aus der frühen Bronzezeit; Fundort Mittelberg bei Nebra." },
    { term: "Mittelberg", text: "Hügel bei Nebra (Sachsen-Anhalt), Fundort des Hortes mit der Scheibe und Begleitfunden." },
    { term: "Plejaden", text: "Sternhaufen; die Gruppe aus sieben Goldpunkten auf der Scheibe wird meist so gedeutet." },
    { term: "Weltdokumentenerbe", text: "UNESCO-Programm Memory of the World; die Himmelsscheibe wurde 2013 aufgenommen." },
  ],
  promo: {
    products: ["banner-poster", "chronistin-tee", "lexikon-tote", "feldzug-cap"],
  },
  blocks: [
    {
      type: "video",
      src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1597290775746285%2F&show_text=false&width=267&t=0",
      href: "https://www.facebook.com/reel/1597290775746285/",
      width: 267,
      height: 476,
      title: "Der älteste Blick auf den Himmel",
      caption: "90 Sekunden Einstieg: Himmelsscheibe von Nebra – Bronze, Gold und UNESCO-Weltdokumentenerbe.",
      credit: "Facebook Reel · Deutsche Eroberung",
    },
    {
      type: "figure",
      src: "/articles/nebra/hero.jpg",
      alt: "Illustration der Himmelsscheibe von Nebra vor einem bronzezeitlichen Nachthimmel",
      width: 1200,
      height: 675,
      caption: "Illustration: Himmelsscheibe – Bronzezeit trifft Himmelsbild.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Eine dunkle Bronzescheibe, darauf Gold: Sonne oder Vollmond, eine Sichel, Sterne. Die **Himmelsscheibe von Nebra** ist rund **3600 Jahre** alt und gilt als die **älteste bekannte konkrete Darstellung des Himmels**. Sie stammt aus der frühen Bronzezeit Mitteleuropas – lange nach den [Bandkeramikern](/spiel/epoche/epoche-00/artikel/bandkeramik), lange vor Kelten und Römern.",
    },
    {
      type: "p",
      text: "Ihre Geschichte ist doppelt spannend: einmal als Objekt der Vorgeschichte, einmal als Kriminalfall der Gegenwart. **1999** gruben Raubgräber sie aus; **2002** holte eine Polizeiaktion sie zurück. Heute liegt sie im Fokus von Museen, Schule und UNESCO – und im Quiz von Folge 2 der [Saison Vorgeschichte & Germanen](/spiel/epoche/epoche-00).",
    },
    {
      type: "p",
      text: "Dieser Artikel ordnet Alter, Fundort, Bildprogramm, Deutung und Welterbe-Status ein. Wo Forschung streitet – etwa Details der Datierung oder der genauen Sternendeutung – sagen wir das klar. Für Spiel und Unterricht bleiben die Kernfakten belastbar und prüfbar.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Die Himmelsscheibe auf einen Blick" },
    {
      type: "table",
      caption: "Himmelsscheibe von Nebra – Eckdaten",
      headers: ["Merkmal", "Angabe"],
      rows: [
        ["Alter", "ca. 3600 Jahre (frühe Bronzezeit)"],
        ["Material", "Bronze mit Goldauflagen"],
        ["Fundort", "Mittelberg bei Nebra, Sachsen-Anhalt"],
        ["Fundjahr", "1999 (Raubgrabung); Sicherstellung 2002"],
        ["Motive", "Sonne/Vollmond, Mondsichel, Sterne (u. a. Plejaden)"],
        ["Bedeutung", "älteste bekannte konkrete Himmelsdarstellung"],
        ["UNESCO", "Weltdokumentenerbe seit 2013"],
        ["Museum", "Landesmuseum für Vorgeschichte Halle"],
      ],
    },
    {
      type: "p",
      text: "„Rund 3600 Jahre“ ist die gängige Orientierung für Schule und Quiz. Absolute Daten hängen an Begleitfunden, Metallanalysen und Kontext. Die Scheibe gehört in die Welt der **Bronzezeit**: Kupfer und Zinn werden zu Bronze legiert, Gold dient als Status- und Bildmaterial, Hortfunde markieren besondere Orte.",
    },
    {
      type: "p",
      text: "Wichtig: Die Himmelsscheibe ist kein „Computer“ und kein modernes Planetarium. Sie ist ein handwerklich gearbeitetes Kult- und Wissensobjekt ihrer Zeit. Genau darin liegt ihre Kraft – Menschen der Bronzezeit beobachteten den Himmel und verdichteten ihn in Metall.",
    },
    {
      type: "p",
      text: "Im Lernspiel schließt sie an den Bauernstart der Jungsteinzeit an und öffnet Folge 2: Bronze, Macht, Symbole – und später die [Kelten in Süddeutschland](/spiel/epoche/epoche-00/artikel/kelten).",
    },
    { type: "h2", id: "bild", text: "Was zeigt die Scheibe?" },
    {
      type: "figure",
      src: "/articles/nebra/disc.jpg",
      alt: "Stilisierte Illustration der Himmelsscheibe mit Sonne, Mond und Sternen",
      width: 1200,
      height: 675,
      caption: "Illustration: Sonne/Vollmond, Sichel und Sterngruppe – stilisiert.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Auf der Scheibe liegen Goldauflagen: eine große runde Scheibe (meist als **Sonne** oder **Vollmond** gedeutet), eine **Mondsichel** und mehrere **Sterne**. Eine Gruppe aus sieben Punkten wird in der Forschung und Vermittlung besonders oft mit den **Plejaden** verbunden – einem Sternhaufen, der auch in anderen Kulturen kalendarisch und mythologisch wichtig war.",
    },
    {
      type: "p",
      text: "Spätere Zustände der Scheibe zeigen zusätzliche Elemente und Veränderungen – darunter goldene Bögen und eine Art „Himmelsschiff“-Deutung in der populären Vermittlung. Für den Schul- und Quizkontext reicht der Kern: **Sonne oder Vollmond, Mondsichel, Sterne (vermutlich Plejaden)**.",
    },
    {
      type: "p",
      text: "Ob die Scheibe vor allem Ritual, Kalenderhilfe, Herrschaftssymbol oder alles zugleich war, bleibt Interpretation. Sicher ist: Wer Gold und Bronze so präzise kombiniert, investiert Wissen, Rohstoffe und Bedeutung. Das ist keine zufällige Verzierung.",
    },
    {
      type: "p",
      text: "Handwerklich verlangt das Objekt Präzision: Bronzeplatte formen, Goldblech zuschneiden, auflöten oder aufbringen, Motive justieren. Jeder Schritt setzt Erfahrung voraus. Die Scheibe ist deshalb auch ein Zeugnis von Spezialisierung – jemandem, der Metall und Bild zusammenbringt.",
    },
    {
      type: "callout",
      text: "„Älteste konkrete Himmelsdarstellung“ heißt: ein Abbild von Gestirnen in einem Objekt – keine moderne Sternkarte im Schulbuch-Sinn.",
    },
    { type: "h2", id: "fund", text: "Fundgeschichte: Raubgrabung und Polizeiaktion" },
    {
      type: "figure",
      src: "/articles/nebra/mittelberg.jpg",
      alt: "Illustration der Fundlandschaft Mittelberg bei Nebra",
      width: 1200,
      height: 675,
      caption: "Illustration: Mittelberg bei Nebra in Sachsen-Anhalt.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Im Sommer **1999** fanden Raubgräber auf dem **Mittelberg** bei Nebra einen Hort: die Himmelsscheibe und Begleitfunde (u. a. Schwerter und Beile der Bronzezeit). Illegal ausgegraben, landete das Ensemble im Schwarzmarkt-Milieu. Der archäologische Kontext – Schichten, Lage, genaue Vergesellschaftung – wurde dadurch beschädigt. Das ist der Preis jeder Raubgrabung.",
    },
    {
      type: "p",
      text: "**2002** gelang die Sicherstellung in einer **Polizeiaktion** (bekannt geworden u. a. über den Basler Kunsthandel / Undercover-Ermittlung). Seither gehört die Scheibe zum öffentlichen Erbe und wird wissenschaftlich und museal betreut. Die Fundgeschichte ist damit auch eine Moralgeschichte: Vorgeschichte braucht Schutz, sonst verlieren wir Wissen, bevor wir es lesen können.",
    },
    {
      type: "p",
      text: "Fürs Quiz: In welchem Bundesland? **Sachsen-Anhalt**. Wie kam sie in staatliche Hände? Durch die **Polizeiaktion 2002**, nicht durch eine Schulgrabung oder einen Museumsankauf im Normalverfahren.",
    },
    {
      type: "p",
      text: "Die Begleitfunde – Waffen und Geräte der Bronzezeit – helfen bei der Einordnung. Ein Hort ist selten ein Zufallshaufen; oft markiert er einen bewussten Akt. Am Mittelberg verbindet sich dieser Akt mit einer landschaftlich markanten Höhe. Genau deshalb ist der Fundort Teil der Geschichte, nicht nur die Scheibe allein.",
    },
    { type: "promo", slot: "mid", index: 2 },
    { type: "h2", id: "bronzezeit", text: "Bronzezeit: Material, Macht, Horizonte" },
    {
      type: "p",
      text: "Die frühe Bronzezeit Mitteleuropas bringt neue Techniken und Netzwerke. Bronze verlangt Kupfer und Zinn – Rohstoffe, die oft über weite Strecken bewegt werden. Gold signalisiert Status. Hortfunde können Opfer, Versteck oder rituelle Deponierung sein. Die Himmelsscheibe sitzt in dieser Welt: wertvoll, symbolisch, an einem markanten Ort hinterlegt.",
    },
    {
      type: "p",
      text: "Menschen der Bronzezeit beobachteten Sonne und Mond für Landwirtschaft, Ritual und Orientierung. Ob die Scheibe ein „Kalendergerät“ war, ist umstritten; dass der Himmel zählte, nicht. Der Mittelberg bietet Sichtbezüge in die Landschaft – ein Grund, warum der Fundort in der Vermittlung so stark betont wird.",
    },
    {
      type: "p",
      text: "Gegenüber der Jungsteinzeit der Bandkeramiker ändert sich der Ton: weniger „erste Felder“, mehr Metall, Herrschaftssymbole und Fernkontakte. Folge 2 des Spiels spannt genau diesen Bogen – von der Himmelsscheibe zu Fürstensitzen und [Kelten](/spiel/epoche/epoche-00/artikel/kelten).",
    },
    {
      type: "p",
      text: "Bronzezeitliche Gesellschaften kannten soziale Unterschiede. Wer Gold trägt oder Hortfunde setzt, signalisiert Macht oder sakrale Autorität – oder beides. Die Himmelsscheibe passt in dieses Bild: zu kostbar für den Alltag jedes Hofes, zu durchdacht für reinen Schmuck ohne Bedeutung.",
    },
    {
      type: "stats",
      items: [
        { value: "~3600 J.", label: "Alter der Scheibe" },
        { value: "1999 / 2002", label: "Fund / Sicherstellung" },
        { value: "2013", label: "UNESCO Memory of the World" },
      ],
    },
    { type: "h2", id: "plejaden", text: "Plejaden und Himmelswissen" },
    {
      type: "p",
      text: "Die **Plejaden** (auch Siebengestirn genannt) sind ein markanter Sternhaufen. In vielen Kulturen spielen sie für Jahreszeiten und Erzählungen eine Rolle. Dass die sieben Goldpunkte der Himmelsscheibe oft als Plejaden gelesen werden, macht das Objekt anschlussfähig: Es verbindet lokale Bronzezeit mit einem fast universalen Himmelsmotiv.",
    },
    {
      type: "p",
      text: "Forschung und Populärwissenschaft gehen hier manchmal weiter als die strengen Belege. Für Deutsche Eroberung gilt die vorsichtige Formulierung aus dem Quiz: Die Sterngruppe wird **vermutlich** als Plejaden gedeutet. Das ist genug für Verständnis – und ehrlich genug für Quellenkritik.",
    },
    {
      type: "p",
      text: "Himmelswissen heißt nicht Astronomie im modernen Sinn. Es heißt Beobachtung, Überlieferung, Ritual. Die Scheibe verdichtet diese Praxis in einem tragbaren, zeigbaren Objekt. Wer sie sieht, sieht, dass Bronzezeit-Menschen den Himmel nicht nur „über sich“ hatten, sondern in Kultur übersetzten.",
    },
    {
      type: "p",
      text: "Für den Unterricht reicht die Brücke: Sterne haben Namen und Geschichten – damals wie heute. Die Plejaden-Deutung macht die Scheibe anschlussfähig an Geografie und Physik, ohne die Archäologie zur Sternwarte zu erklären.",
    },
    { type: "h2", id: "unesco", text: "UNESCO-Weltdokumentenerbe seit 2013" },
    {
      type: "p",
      text: "2013 nahm die UNESCO die Himmelsscheibe in das Programm **Memory of the World** (Weltdokumentenerbe) auf. Damit wird nicht nur „schönes Metall“ geehrt, sondern ein Dokument von herausragendem Wert für das Gedächtnis der Menschheit – vergleichbar mit Schriften und Bildern von globaler Bedeutung.",
    },
    {
      type: "p",
      text: "Der Status verpflichtet zu Schutz, Dokumentation und Vermittlung. Er macht auch sichtbar: Vorgeschichte aus Sachsen-Anhalt gehört zur Weltgeschichte. Für Besucherinnen und Besucher ist das Landesmuseum für Vorgeschichte in Halle der zentrale Ort, die Scheibe und ihren Kontext zu erleben.",
    },
    {
      type: "p",
      text: "Im Quiz ist **2013** die Jahreszahl für das Weltdokumentenerbe – parallel zur Erinnerung, dass die Scheibe selbst rund 3600 Jahre alt ist. Zwei Zeitebenen: Bronzezeit und Gegenwartsschutz.",
    },
    {
      type: "p",
      text: "Weltdokumentenerbe ist nicht dasselbe wie ein klassisches UNESCO-Welterbe einer Kulturlandschaft – es betont das dokumentarische Gedächtnis. Für die Vermittlung heißt das: Die Scheibe zählt als Zeugnis, das bewahrt und zugänglich gemacht werden soll.",
    },
    { type: "h2", id: "museum", text: "Halle, Mittelberg und öffentliche Vermittlung" },
    {
      type: "p",
      text: "Das **Landesmuseum für Vorgeschichte Halle** präsentiert die Himmelsscheibe als Leitobjekt. Ausstellungen erklären Fundgeschichte, Material und Deutungen – inklusive der problematischen Raubgrabung. Am Mittelberg selbst gibt es Vermittlungsangebote zur Landschaft und zum Fundort. Beides zusammen macht aus einem Artefakt eine Erzählung über Ort, Zeit und Verantwortung.",
    },
    {
      type: "p",
      text: "Für Schulen und Lernspiele eignet sich die Scheibe besonders: klare Fakten (Alter, Ort, Motive, UNESCO), starke Bilder, moralischer Nebenstrang (Raubgrabung). Wer Folge 2 spielt, sollte diese Bausteine parat haben.",
    },
    {
      type: "p",
      text: "Museumspädagogik übersetzt Metallanalysen und Fundprotokolle in Anschauung: Modelle, Licht, Vergleiche mit anderen Himmelsbildern. So wird aus einem kleinen Objekt eine große Geschichte – ohne den Anspruch, jede Deutung als Fakt zu verkaufen.",
    },
    {
      type: "p",
      text: "Und weiter im Lexikon? Nach Nebra kommen die Machtzentren der Eisenzeit – Heuneburg, Hochdorf, Oppida. Die Himmelsscheibe bleibt das bronzezeitliche Aushängeschild, bevor Eisen und Kelten die Bühne übernehmen.",
    },
    { type: "h2", id: "deutung", text: "Was wir wissen – und was wir nicht wissen" },
    {
      type: "p",
      text: "Forschung und Museen halten die Himmelsscheibe für echt (Materialanalysen, Fundkontext, Sicherstellung 2002); die Feindatierung bleibt diskutiert – siehe FAQ „Ist die Himmelsscheibe von Nebra echt?“. Sicher oder gut belegt: Material Bronze/Gold, Fundregion Mittelberg/Nebra, Einordnung in die frühe Bronzezeit, Status als herausragende Himmelsdarstellung, UNESCO-Aufnahme 2013.",
    },
    {
      type: "p",
      text: "Offener oder umstrittener: exakte Kalenderfunktion, jede Einzelheit der Motivgeschichte über die Nutzungsphasen, absolute Feinchronologie ohne Spannbreite, mythologische „Gesamtgeschichte“ hinter dem Objekt. Gute Vermittlung hält diese Lücke offen, statt sie mit Spekulation zuzukleben.",
    },
    {
      type: "p",
      text: "Gerade weil die Scheibe berühmt ist, entstehen Mythen um sie. Das Lernspiel hält sich an prüfbare Kernsätze und kennzeichnet Deutung als Deutung. So bleibt Raum für Staunen – ohne die Grenze zur Fantasiegeschichte zu überschreiten.",
    },
    {
      type: "callout",
      text: "Raubgrabungen zerstören Kontext. Auch ein weltberühmtes Objekt verliert Wissen, wenn es illegal aus dem Boden kommt.",
    },
    { type: "h2", id: "kontrast", text: "Von Bauernfeldern zur Bronzehimmelsscheibe" },
    {
      type: "table",
      caption: "Zwei Kapitel der Vorgeschichte",
      headers: ["Thema", "Bandkeramik", "Himmelsscheibe"],
      rows: [
        ["Zeit", "ab ca. 5500 v. Chr.", "ca. 3600 Jahre alt (Bronzezeit)"],
        ["Leittechnik", "Keramik, Ackerbau", "Bronze, Goldauflagen"],
        ["Leitort", "Lösssiedlungen / Langhäuser", "Mittelberg bei Nebra"],
        ["Botschaft", "erste Bauern", "Himmelsbild & Hortfund"],
      ],
    },
    {
      type: "p",
      text: "Zwischen den ersten Bauern und der Himmelsscheibe liegen Jahrtausende. Der Sprung im Lexikon ist didaktisch: erst Sesshaftigkeit und Felder verstehen, dann Metallzeiten und Symbole. Wer [Eiszeitkunst](/spiel/epoche/epoche-00/artikel/eiszeitkunst) und [Neandertaler](/spiel/epoche/epoche-00/artikel/neandertaler) schon gelesen hat, hält den langen Bogen – von Höhlenfiguren über Langhäuser bis zum Bronzehimmel.",
    },
    {
      type: "p",
      text: "Wer nur Folge 2 spielt, braucht dennoch den Rückblick: Ohne sesshafte Ernährungswirtschaft keine dauerhaften Siedlungslandschaften, in denen später Metallzeiten gedeihen. Die Himmelsscheibe steht nicht isoliert – sie steht am Ende eines langen Pfads der Sesshaftigkeit und am Anfang neuer Symbolwelten.",
    },
    { type: "h2", id: "zeitleiste", text: "Zeitleiste" },
    {
      type: "timeline",
      items: [
        { year: "ca. 5500 v. Chr.", text: "Bandkeramiker: Landwirtschaft greift in Mitteleuropa um sich." },
        { year: "frühe Bronzezeit", text: "Himmelsscheibe entsteht; Hort am Mittelberg." },
        { year: "ca. 3600 Jahre vor heute", text: "Orientierungsalter der Scheibe für Schule und Quiz." },
        { year: "1999", text: "Raubgrabung auf dem Mittelberg bei Nebra." },
        { year: "2002", text: "Polizeiaktion: Sicherstellung der Scheibe." },
        { year: "2013", text: "UNESCO-Weltdokumentenerbe (Memory of the World)." },
      ],
    },
    { type: "h2", id: "fazit", text: "Fazit: Ein Himmel aus Bronze und Gold" },
    {
      type: "p",
      text: "Die Himmelsscheibe von Nebra verdichtet Bronzezeit, Himmelsbeobachtung und moderne Verantwortung in einem Objekt. Rund **3600 Jahre** alt, gefunden in **Sachsen-Anhalt**, gerettet **2002**, UNESCO seit **2013** – und im Bildprogramm Sonne oder Vollmond, Sichel und Sterne, vermutlich die Plejaden.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – sie ist die älteste bekannte konkrete Himmelsdarstellung. Zweitens – ihre Fundgeschichte mahnt zum Schutz archäologischer Orte. Drittens – sie öffnet Folge 2: Bronze, Symbolik, Macht. Wer Saison 00 erobert, sollte sie kennen.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? Folge 2 fragt nach Alter, Fundland, Plejaden und der Polizeiaktion – ideal nach diesem Artikel, bevor es zu Heuneburg und Hochdorf weitergeht.",
    },
  ],
  faq: [
    {
      q: "Wie alt ist die Himmelsscheibe von Nebra?",
      a: "Die Himmelsscheibe von Nebra ist rund 3600 Jahre alt und stammt aus der frühen Bronzezeit Mitteleuropas. Absolute Daten hängen an Begleitfunden, Metallanalysen und Fundkontext. Für Schule und Quiz gilt die Orientierung „frühe Bronzezeit, ca. 3600 Jahre“ – Details der Datierung bleiben in der Forschung diskutiert.",
    },
    {
      q: "Wo wurde die Himmelsscheibe gefunden?",
      a: "Sie wurde auf dem Mittelberg bei Nebra in Sachsen-Anhalt gefunden. Der Hort lag auf einem Hügel mit Blick über die Landschaft; dazu gehören Begleitfunde aus Bronze. Der Fundort ist heute ein vermittelter Ort der Vorgeschichte, das Originalobjekt liegt im Museum in Halle.",
    },
    {
      q: "Wer hat die Himmelsscheibe von Nebra gefunden?",
      a: "Raubgräber fanden die Scheibe 1999 auf dem Mittelberg bei Nebra im Hort mit Schwertern und Beilen. Sie gelangte zunächst in den Schwarzmarkt; 2002 stellte eine Polizeiaktion sie sicher, auch über den Basler Kunsthandel. Seither ist sie öffentliches Kulturgut und Leitobjekt der Vermittlung im Landesmuseum für Vorgeschichte Halle.",
    },
    {
      q: "Was zeigt die Scheibe?",
      a: "Goldauflagen zeigen Sonne oder Vollmond, eine Mondsichel und Sterne. Eine Gruppe aus sieben Punkten wird meist als die Plejaden gedeutet. Spätere Zustände der Scheibe tragen zusätzliche Bögen und eine Art Himmelsschiff in der Vermittlung. Für den Kern reicht: Himmelsbild aus Bronze und Gold der frühen Bronzezeit.",
    },
    {
      q: "Warum ist die Himmelsscheibe berühmt?",
      a: "Sie gilt als älteste bekannte konkrete Himmelsdarstellung und verbindet Handwerk, Beobachtung und Symbolik der Bronzezeit. Seit 2013 gehört sie zum UNESCO-Weltdokumentenerbe (Memory of the World). Folge 2 des Spiels nutzt sie als Leitfund nach der Jungsteinzeit. Dazu kommt die moderne Fundgeschichte mit Raubgrabung und Polizeiaktion – ein Lehrstück für Denkmalschutz.",
    },
    {
      q: "Wo kann man die Himmelsscheibe sehen?",
      a: "Das Original liegt im Landesmuseum für Vorgeschichte in Halle an der Saale. Am Mittelberg bei Nebra gibt es Vermittlung zum Fundort und zur Landschaft. Repliken und Ausstellungen erklären das Bildprogramm und die problematische Raubgrabung. Wer die echte Scheibe sehen will, geht nach Halle.",
    },
    {
      q: "Ist die Himmelsscheibe ein Kalender?",
      a: "Die Scheibe bezieht sich auf Himmelskörper wie Sonne, Mond und Sterne. Ob sie ein praktisches Kalendergerät war, bleibt Interpretation – Forschung warnt vor zu einfachen Sternkarten-Vergleichen. Dass der Himmel für Landwirtschaft und Ritual zählte, ist klar. Sicher ist die herausragende symbolische und kulturelle Bedeutung als Himmelsbild der Bronzezeit.",
    },
    {
      q: "Ist die Himmelsscheibe von Nebra echt?",
      a: "Forschung und Museen halten die Himmelsscheibe für echt: Materialanalysen, Begleitfunde und die Sicherstellung 2002 stützen das. Offen bleibt vor allem die Feindatierung; einzelne Stimmen diskutieren jüngere Ansätze. Das Landesmuseum Halle präsentiert sie als Leitobjekt. Für Schule und Quiz gilt der Konsens: bronzezeitliches Originalobjekt – kein Museumsfake.",
    },
    {
      q: "Wie viel ist die Himmelsscheibe von Nebra wert?",
      a: "Einen Marktpreis gibt es nicht: Die Himmelsscheibe ist unverkäufliches Kulturgut und gehört dem Land Sachsen-Anhalt. Ihr „Wert“ liegt in Alter, Einzigartigkeit und UNESCO-Status, nicht in einem Auktionspreis. Auf dem Schwarzmarkt war sie illegal gehandelt worden; bezifferbare Versicherungssummen ohne belastbare Quelle sind hier nicht seriös.",
    },
  ],
  sources: [
    "Landesmuseum für Vorgeschichte Halle: Dauerausstellung und Publikationen zur Himmelsscheibe",
    "Meller, H.: Die Himmelsscheibe von Nebra (Überblicks- und Ausstellungspublikationen)",
    "UNESCO Memory of the World: Aufnahme der Himmelsscheibe von Nebra (2013)",
    "Landesamt für Denkmalpflege und Archäologie Sachsen-Anhalt: Fundort Mittelberg / Nebra",
    "Forschung zu Bronzezeit-Horten und Materialanalysen (Kupfer, Zinn, Gold)",
    "Deutsche Eroberung Lexikon: Anschlussartikel Bandkeramik und Kelten",
  ],
  questions: [
    q("Wie alt ist die Himmelsscheibe von Nebra ungefähr?", ["800 Jahre", "2000 Jahre", "3600 Jahre", "10.000 Jahre"], 2, "Frühe Bronzezeit."),
    q("In welchem Bundesland wurde die Himmelsscheibe gefunden?", ["Bayern", "Sachsen-Anhalt", "Hessen", "Thüringen"], 1, "Mittelberg bei Nebra."),
    q("Wie gelangte die Scheibe in staatliche Hände?", ["Durch eine Schulgrabung", "Durch eine Polizeiaktion 2002", "Durch eine Erbschaft", "Durch einen Kauf in London"], 1, "Raubgrabung 1999, Sicherstellung 2002."),
    q("Welche Sterngruppe zeigt die Scheibe vermutlich?", ["Großer Wagen", "Orion", "Plejaden", "Kreuz des Südens"], 2, "Gruppe aus sieben Goldpunkten."),
    q("Woraus besteht die Himmelsscheibe hauptsächlich?", ["Nur Gold", "Bronze mit Goldauflagen", "Nur Ton", "Eisen"], 1, "Bronzescheibe mit Goldmotiven."),
    q("Seit wann gehört sie zum UNESCO-Weltdokumentenerbe?", ["1999", "2002", "2013", "2017"], 2, "Memory of the World."),
    q("Wo wird die Scheibe vor allem ausgestellt?", ["Neanderthal Museum", "Landesmuseum für Vorgeschichte Halle", "Keltenmuseum Hochdorf", "Saalburg"], 1, "Leitobjekt in Halle."),
    q("Was gilt die Scheibe als?", ["Älteste römische Münze", "Älteste bekannte konkrete Himmelsdarstellung", "Erster Buchdruck", "Erster Limes-Plan"], 1, "Herausragendes Dokument der Bronzezeit."),
  ],
  body: [
    "Die bronzene Scheibe mit Goldauflagen ist rund 3600 Jahre alt. Raubgräber fanden sie 1999 in Sachsen-Anhalt; 2002 wurde sie in einer Polizeiaktion sichergestellt.",
    "Sie zeigt Sonne oder Vollmond, Mondsichel und Sterne, vermutlich die Plejaden. Seit 2013 gehört sie zum UNESCO-Weltdokumentenerbe.",
  ],
};
