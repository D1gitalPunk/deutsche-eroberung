import { q } from "@/data/helpers";

/** SEO long-form article: Varusschlacht (Saison 00 / Folge 4) */
export const ARTICLE_VARUSSCHLACHT = {
  id: "varusschlacht",
  episode: "e00-4",
  parent: null,
  title: "Die Varusschlacht (9 n. Chr.)",
  headline: "Varusschlacht 9 n. Chr.: Arminius, drei Legionen und Kalkriese",
  summary:
    "Im Herbst 9 n. Chr. vernichtet der Cherusker Arminius drei römische Legionen unter Varus. Wahrscheinlicher Ort: Kalkriese. Später wird „Hermann“ zum nationalen Mythos – die Forschung hält dagegen.",
  seo: {
    title: "Varusschlacht 9 n. Chr.: Ort & Folgen | Deutsche Eroberung",
    description:
      "Wo war die Varusschlacht wirklich, wie viele Römer starben und warum verlor Varus? Arminius, drei Legionen, Kalkriese und der Hermann-Mythos.",
    image: "/articles/varusschlacht/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-04T12:00:00+02:00",
  },
  answer: {
    heading: "Wo war die Varusschlacht wirklich?",
    text:
      "Als wahrscheinlicher Ort der Varusschlacht gilt heute Kalkriese bei Osnabrück. Seit den 1980er Jahren fanden Archäologen dort römische Waffen, Münzen und Befestigungsspuren, die zum Hinterhalt von 9 n. Chr. passen. Der Cherusker Arminius zerstörte dabei die Legionen XVII, XVIII und XIX. Die ältere Tradition um Detmold und das Hermannsdenkmal bleibt populär, ist archäologisch aber nicht führend.",
  },
  weiterlesen: [
    { id: "limes", label: "Limes: Roms Grenze zwischen Rhein und Donau" },
  ],
  takeaways: [
    "Im Jahr 9 n. Chr. lockte Arminius den Statthalter Publius Quinctilius Varus in einen Hinterhalt.",
    "Drei Legionen (XVII, XVIII, XIX) wurden vernichtet – eine der schwersten Niederlagen Roms.",
    "Als wahrscheinlicher Ort gilt heute Kalkriese bei Osnabrück (Funde seit den 1980er Jahren).",
    "Arminius war Cherusker und kannte das römische Militär von innen.",
    "Das Hermannsdenkmal (1875) stilisiert die Schlacht zum nationalen Mythos – die Forschung distanziert sich davon.",
  ],
  glossary: [
    { term: "Arminius", text: "Cheruskerfürst (oft „Hermann“ genannt); organisierte den Hinterhalt gegen Varus 9 n. Chr." },
    { term: "Publius Quinctilius Varus", text: "Römischer Statthalter; führte die Legionen in die Katastrophe." },
    { term: "Kalkriese", text: "Fundort bei Osnabrück; gilt heute als wahrscheinlicher Schauplatz der Varusschlacht." },
    { term: "Hermannsdenkmal", text: "Denkmal bei Detmold (1875); nationalistische Stilisierung Arminius’ im Kaiserreich." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "video",
      src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1686021763052232%2F&show_text=false&width=267&t=0",
      href: "https://www.facebook.com/reel/1686021763052232/",
      width: 267,
      height: 476,
      title: "Die Varusschlacht 9 n. Chr.",
      caption: "90 Sekunden Einstieg: Arminius, drei Legionen und Kalkriese – Hinterhalt und Mythos.",
      credit: "Facebook Reel · Deutsche Eroberung",
    },
    {
      type: "figure",
      src: "/articles/varusschlacht/hero.jpg",
      alt: "Illustration eines Hinterhalts im Wald gegen roemische Legionen",
      width: 1200,
      height: 675,
      caption: "Illustration: Enges Gelände, lange Marschkolonne – der Hinterhalt von 9 n. Chr.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Im Herbst **9 n. Chr.** erleidet Rom eine der schwersten Niederlagen seiner Geschichte: Der Cherusker **Arminius** lockt den Statthalter **Publius Quinctilius Varus** in einen Hinterhalt. Die Legionen **XVII, XVIII und XIX** werden vernichtet. Kaiser Augustus soll später gerufen haben: „Quinctilius Varus, gib mir meine Legionen zurück!“ – ob wörtlich so gefallen oder literarisch zugespitzt, der Schock war real.",
    },
    {
      type: "p",
      text: "Dieser Artikel gehört zu Folge 4 der [Saison Vorgeschichte & Germanen](/spiel/epoche/epoche-00). Er baut auf [Germanen](/spiel/epoche/epoche-00/artikel/germanen) und [Kimbern, Teutonen und Caesar](/spiel/epoche/epoche-00/artikel/kimbern-caesar) auf und führt zur Grenzpolitik des [Limes](/spiel/epoche/epoche-00/artikel/limes). Kern für Schule und Quiz: Jahr, Akteure, drei Legionen, Kalkriese, Mythoskritik.",
    },
    {
      type: "p",
      text: "Wir trennen **Ereignis**, **Ortshypothese** und **nationale Erzählung**. Die Schlacht ist historisch; „Hermann der Deutsche“ ist eine spätere Erfindung. Genau diese Trennung macht den Stoff lernbar – und politisch ehrlich.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Varusschlacht" },
    {
      type: "table",
      caption: "Varusschlacht auf einen Blick",
      headers: ["Merkmal", "Angabe"],
      rows: [
        ["Jahr", "9 n. Chr. (Herbst)"],
        ["Römische Seite", "Publius Quinctilius Varus"],
        ["Gegenpartei", "Arminius (Cherusker) und Verbündete"],
        ["Legionen", "XVII, XVIII, XIX"],
        ["Wahrscheinlicher Ort", "Kalkriese bei Osnabrück"],
        ["Folge", "Rückzug römischer Ambitionen östlich des Rheins"],
        ["Mythos", "Hermannsdenkmal 1875 / Nationalerzählung"],
      ],
    },
    {
      type: "p",
      text: "Die Zahlen der Toten und die genaue Marschroute sind unsicher. Sicher genug für den Unterricht: drei Legionen verloren, Varus tot (Selbstmord in der Überlieferung), Rom in Schockstarre. Germanicus führt später Strafexpeditionen – eine dauerhafte Provinz „Germania“ bis zur Elbe entsteht trotzdem nicht.",
    },
    {
      type: "p",
      text: "Politisch markiert 9 n. Chr. eine Zäsur: Der Traum einer schnellen Unterwerfung des rechtsrheinischen Raums platzt. Der Rhein bleibt die praktische Linie – später ergänzt durch den Limes zwischen Rhein und Donau.",
    },
    { type: "h2", id: "arminius", text: "Arminius: Cherusker mit Rom-Kenntnis" },
    {
      type: "p",
      text: "**Arminius** stammte aus dem Stamm der **Cherusker** (Weserraum). Er hatte im römischen Heer gedient, kannte Taktik, Vertrauen und Schwachstellen. Genau das macht den Hinterhalt erklärbar: Er galt als Verbündeter, führte Varus in schwieriges Gelände und schlug zu, als die Kolonne verwundbar war.",
    },
    {
      type: "p",
      text: "Persönliche Motive und Stammespolitik vermischen sich. Quellen sind römisch und oft feindselig oder dramatisch. Sicher ist: Arminius war kein „Barbar ohne Plan“, sondern ein Akteur mit Insiderwissen. Das zerstört das Klischee vom dumpfen Waldkrieger – und macht die Katastrophe für Rom umso bitterer.",
    },
    {
      type: "callout",
      text: "Quiz-Fakt: Arminius = Cherusker; Varus = römischer Statthalter; Jahr = 9 n. Chr.",
    },
    {
      type: "p",
      text: "Nach dem Sieg bleibt Arminius umstritten auch unter germanischen Gruppen. Später stirbt er – laut Überlieferung durch Verwandte. Heldengeschichten glätten das; die Forschung hält die Konflikte fest.",
    },
    { type: "h2", id: "ablauf", text: "Was geschah 9 n. Chr.?" },
    {
      type: "p",
      text: "Im Teutoburger Wald – so die traditionelle Bezeichnung des Ereignisses – zog Varus mit einem großen Heerverband (Legionen plus Hilfstruppen und Tross) durch ein Gebiet, das er für befriedet hielt. Arminius meldete angeblich einen Aufstand und führte die Römer in unwegsames Gelände. Regen, enge Wege, lange Kolonnen: ideale Bedingungen für einen Hinterhalt.",
    },
    {
      type: "p",
      text: "Über Tage hinweg zerfiel die Ordnung. Römische Disziplin brach in Wald und Sumpf. Varus tötete sich nach der Überlieferung selbst. Adler und Feldzeichen gingen verloren – für Rom ein sakraler und moralischer Schlag. Die Nummern XVII, XVIII und XIX wurden nicht wieder vergeben.",
    },
    {
      type: "p",
      text: "Für Spielerinnen und Spieler reicht die Dramaturgie: Vertrauen, Falle, Vernichtung, Schock in Rom. Details der Tagesmärsche können Forscher diskutieren; die politische Folge ist klarer als jeder Pfad auf der Karte.",
    },
    { type: "h2", id: "kalkriese", text: "Kalkriese: der wahrscheinliche Ort" },
    {
      type: "figure",
      src: "/articles/varusschlacht/kalkriese.jpg",
      alt: "Illustration des Fundorts Kalkriese bei Osnabrueck",
      width: 1200,
      height: 675,
      caption: "Illustration: Kalkriese – Archäologie statt nur Sage.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Lange suchte man den Ort im Teutoburger Wald bei Detmold. Seit **1987** liefern Grabungen bei **Kalkriese** (bei Osnabrück) römische Militaria, Wallanlagen und Fundmuster, die zu einem großen Kampfgeschehen passen. Deshalb gilt Kalkriese heute als **wahrscheinlicher** Schauplatz – mit dem üblichen Forscher-Vorbehalt.",
    },
    {
      type: "p",
      text: "[Museum und Park Kalkriese](https://www.kalkriese-varusschlacht.de/) machen den Befund zugänglich: nicht als fertiges Schlachtpanorama, sondern als archäologische Spurensuche. Für den Unterricht ist das Gold wert: Geschichte entsteht aus Funden und Hypothesen, nicht nur aus Denkmälern.",
    },
    {
      type: "p",
      text: "„Teutoburger Wald“ bleibt als traditionelle Bezeichnung in Texten und Populärkultur. Gemeint ist das Ereignis 9 n. Chr. – der genaue Kilometerstein kann sich mit neuen Grabungen verschieben. Quiz-Antwort: **Kalkriese bei Osnabrück**.",
    },
    { type: "h2", id: "folgen", text: "Folgen für Rom und den Rhein" },
    {
      type: "p",
      text: "Rom gibt die Idee einer schnellen Provinz bis zur Elbe auf. Feldzüge unter Germanicus rächen und sichern, ersetzen aber keine dauerhafte Besatzung des gesamten rechtsrheinischen Raums. Der **Rhein** bleibt Bezugslinie; später entsteht der [Obergermanisch-Raetische Limes](/spiel/epoche/epoche-00/artikel/limes).",
    },
    {
      type: "p",
      text: "Für germanische Gruppen ändert sich die Lage regional unterschiedlich: Prestige für Arminius, Konflikte untereinander, weiter Handel und Kontakt mit Rom. „Freiheit Germaniens“ als Nationsmythos ist eine moderne Lesart – antike Akteure kämpften um Macht, Sicherheit und Verbände.",
    },
    {
      type: "p",
      text: "In der Saisonkarte ist die Varusschlacht der dramatische Kern von Folge 4 – vor dem ruhigeren, aber ebenso wichtigen Thema Grenze und Kontrolle (Limes, Kastelle).",
    },
    { type: "h2", id: "mythos", text: "Vom Arminius zum Hermannsdenkmal" },
    {
      type: "figure",
      src: "/articles/varusschlacht/denkmal.jpg",
      alt: "Illustration des Hermannsdenkmals als nationaler Mythos",
      width: 1200,
      height: 675,
      caption: "Illustration: 1875 wird Arminius zu „Hermann“ – Nationsbau, nicht Antike.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Im **19. Jahrhundert** wird Arminius zu **„Hermann dem Cherusker“**. 1875 wird das **Hermannsdenkmal** bei Detmold eingeweiht – Ausdruck des Nationalismus im jungen Kaiserreich. Die Schlacht wird zur Geburtsgeschichte „der Deutschen“ umgedeutet. Die Forschung widerspricht: Antike Stammeskriege sind keine moderne Nationsgründung.",
    },
    {
      type: "p",
      text: "Wer Denkmal und Kalkriese verwechselt, lernt Ideologie statt Geschichte. Deutsche Eroberung behandelt beides: das Ereignis **und** den Mythos. Im Quiz ist klar: Hermannsdenkmal = **1875**, nationale Stilisierung; Schlacht = **9 n. Chr.**",
    },
    {
      type: "callout",
      text: "Merksatz: 9 n. Chr. ist Geschichte. „Hermann = Urdeutscher“ ist Mythos des 19. Jahrhunderts.",
    },
    {
      type: "p",
      text: "Anschluss an den Germanen-Artikel: Dort war „Germanen = Deutsche“ bereits als Konstruktion entlarvt. Die Varusschlacht ist das populärste Beispiel, an dem derselbe Fehler immer wieder auftaucht – und korrigiert werden muss.",
    },
    { type: "h2", id: "quellen", text: "Quellenlage" },
    {
      type: "p",
      text: "Tacitus, Cassius Dio, Velleius Paterculus und andere liefern Fragmente. Sie schreiben aus römischer Sicht, oft Jahrzehnte später. Archäologie in Kalkriese ergänzt Waffen, Münzen, Befestigungen. Zusammen ergibt sich ein belastbares Gerüst – keine Filmszene mit Kamerafahrt.",
    },
    {
      type: "p",
      text: "Gute Fragen bleiben: Wie groß war das Heer genau? Wie viele Tage dauerte der Kampf? Welche Verbündeten standen fest zu Arminius? Unsicherheit gehört zur redlichen Darstellung – und schützt vor Scheingenauigkeit.",
    },
    { type: "h2", id: "zeitleiste", text: "Zeitleiste" },
    {
      type: "timeline",
      items: [
        { date: "vor 9 n. Chr.", text: "Rom versucht Einfluss östlich des Rheins; Arminius dient im römischen Militär." },
        { date: "9 n. Chr.", text: "Hinterhalt: Varus und drei Legionen gehen unter." },
        { date: "14–16 n. Chr.", text: "Germanicus führt Straf- und Sicherungszüge (Orientierung)." },
        { date: "ab 1987", text: "Grabungen bei Kalkriese stützen die Ortshypothese." },
        { date: "1875", text: "Einweihung des Hermannsdenkmals – nationaler Mythos." },
      ],
    },
    { type: "h2", id: "fazit", text: "Fazit: Niederlage, Ort, Mythos" },
    {
      type: "p",
      text: "Die Varusschlacht ist eine reale Katastrophe Roms, ein wahrscheinlicher Fundort in Kalkriese und ein überhöhter Nationsmythos am Hermannsdenkmal. Wer alle drei Ebenen kennt, besteht Folge 4 – und fällt nicht auf „Hermann der Urdeutsche“ herein.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – 9 n. Chr., Arminius, Varus, drei Legionen. Zweitens – Kalkriese als wahrscheinlicher Ort. Drittens – Hermannsdenkmal 1875 ist Ideologie, nicht Antike. Weiter geht’s zum [Limes](/spiel/epoche/epoche-00/artikel/limes).",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? „Wissen beweisen“ prüft Jahr, Akteure, Legionen, Ort und Mythoskritik.",
    },
  ],
  faq: [
    {
      q: "Wann fand die Varusschlacht statt?",
      a: "Die Varusschlacht fand im Herbst des Jahres 9 n. Chr. statt. Der Cherusker Arminius lockte den Statthalter Publius Quinctilius Varus mit drei Legionen in einen Hinterhalt im germanischen Waldgebiet. Das Jahr gilt als eine der schwersten Niederlagen Roms nördlich der Alpen und prägte die Grenzpolitik.",
    },
    {
      q: "Wer war Arminius?",
      a: "Arminius war ein Cherusker, der Erfahrung im römischen Heer gesammelt hatte und das Militär von innen kannte. 9 n. Chr. führte er Verbündete gegen Varus und organisierte den Hinterhalt. Später stilisiert man ihn als „Hermann“ – das ist nationale Nachdeutung, kein antiker Ehrentitel.",
    },
    {
      q: "Wie viele Legionen wurden vernichtet?",
      a: "Drei Legionen gingen unter: die Legionen XVII, XVIII und XIX. Ihre Nummern wurden später nicht wieder vergeben. Zusammen mit Hilfstruppen und Tross war das ein großer Teil der römischen Streitmacht in Germanien – genau deshalb wirkte die Niederlage so schwer.",
    },
    {
      q: "Warum heißt Arminius auch Hermann?",
      a: "„Hermann“ ist die neuzeitliche Eindeutschung von Arminius, populär im 19. Jahrhundert. Das Hermannsdenkmal bei Detmold wurde 1875 eingeweiht und stilisiert den Cherusker zum nationalen Helden. Antike Quellen kennen ihn als Arminius; Hermann ist Mythos, kein römischer Name. „Vater der Deutschen“ ist ebenfalls Nachdeutung.",
    },
    {
      q: "Welche Folge hatte die Schlacht für Rom?",
      a: "Der Plan einer schnellen Provinz weit östlich des Rheins scheiterte. Rom hielt den Rhein als praktische Grenze und baute später den Limes zwischen Rhein und Donau aus. Für die römische Politik in Germanien war 9 n. Chr. ein tiefer Einschnitt.",
    },
    {
      q: "Wie viele Römer starben in der Varusschlacht?",
      a: "Drei Legionen samt Hilfstruppen und Troß gingen weitgehend unter – antike Berichte beschreiben eine Katastrophe mit wenigen Überlebenden. Eine genaue Kopfzahl ist nicht belegt und bleibt Schätzung. Die Legionen XVII, XVIII und XIX wurden nicht wieder aufgestellt; darin liegt die Dimension der Niederlage für Rom.",
    },
    {
      q: "Warum haben die Römer die Varusschlacht verloren?",
      a: "Varus vertraute Arminius, der das römische Heer von innen kannte und zuvor im römischen Militär gedient hatte. Die lange Marschkolonne geriet in engem Gelände – bei Kalkriese zwischen Hügel und Feuchtgebiet – in einen Hinterhalt. Nach antiken Berichten und Forschung wirkten Gelände, Überraschung und Wetter zusammen.",
    },
  ],
  sources: [
    "Museum und Park Kalkriese",
    "Wolters, R.: Die Schlacht im Teutoburger Wald",
    "Tacitus / Cassius Dio / Velleius Paterculus (antike Berichte)",
    "Deutsche Limeskommission (Kontext Grenzpolitik)",
    "Deutsche Eroberung Lexikon: Germanen, Kimbern-Caesar, Limes",
  ],
  questions: [
    q("In welchem Jahr fand die Varusschlacht statt?", ["55 v. Chr.", "9 n. Chr.", "69 n. Chr.", "260 n. Chr."], 1, "Im Herbst 9 n. Chr."),
    q("Welchem Stamm gehörte Arminius an?", ["Chatten", "Cherusker", "Sueben", "Friesen"], 1, "Arminius hatte zuvor im römischen Heer gedient."),
    q("Wie viele Legionen wurden vernichtet?", ["Eine", "Zwei", "Drei", "Fünf"], 2, "Die Legionen XVII, XVIII und XIX."),
    q("Wo vermutet die Forschung heute den Schlachtort?", ["Detmold", "Kalkriese bei Osnabrück", "Xanten", "Haltern"], 1, "Seit 1987 zahlreiche römische Funde."),
    q("Wer war Publius Quinctilius Varus?", ["Ein Cheruskerfürst", "Der römische Statthalter", "Ein keltischer König", "Ein Frankenkönig"], 1, "Er führte die Legionen in den Hinterhalt."),
    q("Wann wurde das Hermannsdenkmal eingeweiht?", ["1648", "1815", "1875", "1933"], 2, "Nationalismus im jungen Kaiserreich."),
    q("Welche Legionen gingen 9 n. Chr. unter?", ["I, II, III", "XVII, XVIII, XIX", "X, XI, XII", "XX, XXI, XXII"], 1, "Die Nummern wurden nicht wieder vergeben."),
    q("Ist Arminius der „Vater der Deutschen“?", ["Ja, seit der Antike", "Nein – nationale Stilisierung späterer Jahrhunderte", "Nur laut Tacitus", "Nur in Kalkriese belegt"], 1, "Mythoskritik gehört zur Vermittlung."),
  ],
  body: [
    "Im Jahr 9 n. Chr. lockte der Cherusker Arminius den römischen Statthalter Publius Quinctilius Varus in einen Hinterhalt. Die Legionen XVII, XVIII und XIX wurden vernichtet.",
    "Als wahrscheinlicher Ort gilt heute Kalkriese bei Osnabrück. Im 19. Jahrhundert wurde „Hermann der Cherusker“ zum nationalen Mythos stilisiert (Hermannsdenkmal, 1875) – eine Deutung, die die Forschung kritisch betrachtet.",
  ],
};
