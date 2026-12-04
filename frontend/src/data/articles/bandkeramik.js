import { q } from "@/data/helpers";

/** SEO long-form article: Bandkeramiker / erste Bauern (Saison 00 / Folge 1) */
export const ARTICLE_BANDKERAMIK = {
  id: "bandkeramik",
  episode: "e00-1",
  parent: null,
  title: "Die ersten Bauern: Bandkeramiker",
  headline: "Bandkeramiker: Die ersten Bauern Mitteleuropas",
  summary:
    "Um 5500 v. Chr. kommen Ackerbau, Viehzucht und Langhäuser nach Mitteleuropa. Was die Linearbandkeramik war, wie sie lebte – und warum Funde wie Talheim auch Gewalt zeigen.",
  seo: {
    title: "Bandkeramiker: die ersten Bauern | Deutsche Eroberung",
    description:
      "Wer waren die Bandkeramiker? Erste Bauern ab ca. 5500 v. Chr., Langhäuser, Lössböden, Talheim – und was die Neolithische Revolution veränderte.",
    image: "/articles/bandkeramik/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-04T12:00:00+02:00",
  },
  answer: {
    heading: "Wer waren die Bandkeramiker?",
    text:
      "Die Bandkeramiker (Linearbandkeramik) waren die ersten bäuerlichen Gemeinschaften Mitteleuropas, etwa 5500–4900 v. Chr. Ihr Name kommt von bandförmigen Linien auf Tongefäßen; sie lebten in Langhäusern auf Lössböden, bauten Emmer und Einkorn an und hielten Rind, Schaf, Ziege und Schwein. Die Kultur breitete sich aus dem Karpatenbecken aus und markiert den Start der Jungsteinzeit in der Region.",
  },
  takeaways: [
    "Um 5500 v. Chr. erreichten Ackerbau und Viehzucht Mitteleuropa – der Beginn der Jungsteinzeit (Neolithikum) in der Region.",
    "Die Linearbandkeramik (LBK) ist nach bandförmigen Linienmustern auf Tongefäßen benannt.",
    "Typisch waren große Langhäuser und Siedlungen auf fruchtbaren Lössböden.",
    "Getreide (u. a. Emmer, Einkorn) und Haustiere (Rind, Schaf, Ziege, Schwein) prägten den Alltag.",
    "Funde wie das Massengrab von Talheim zeigen: Das Zusammenleben war nicht immer friedlich.",
  ],
  glossary: [
    { term: "Linearbandkeramik (LBK)", text: "Frühneolithische Kultur Mitteleuropas; benannt nach bandförmigen Verzierungen auf Keramik." },
    { term: "Neolithikum", text: "Jungsteinzeit: Übergang zu Ackerbau, Viehzucht, Sesshaftigkeit und Keramik." },
    { term: "Langhaus", text: "Längliches Pfostenhaus, oft 20 bis über 30 Meter – typische Wohn- und Wirtschaftsform der LBK." },
    { term: "Talheim", text: "Fundort eines Massengrabs der Bandkeramikzeit in Baden-Württemberg; Beleg für Gewalt." },
  ],
  promo: {
    products: ["lexikon-tote", "banner-poster", "chronistin-tee", "feldzug-cap"],
  },
  blocks: [
    {
      type: "video",
      src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1721748999572336%2F&show_text=false&width=267&t=0",
      href: "https://www.facebook.com/reel/1721748999572336/",
      width: 267,
      height: 476,
      title: "Die ersten Bauern Mitteleuropas",
      caption: "90 Sekunden Einstieg: Linearbandkeramik, Langhäuser und der Start der Jungsteinzeit.",
      credit: "Facebook Reel · Deutsche Eroberung",
    },
    {
      type: "figure",
      src: "/articles/bandkeramik/hero.jpg",
      alt: "Bandkeramik-Siedlung mit Langhäusern, Feldern und Vieh auf Lösshügeln",
      width: 1200,
      height: 675,
      caption: "Frühe bäuerliche Siedlung der Linearbandkeramik: Langhäuser, Felder und Vieh auf fruchtbarem Löss.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Vor rund **7500 Jahren** – um **5500 v. Chr.** – verändert sich Mitteleuropa grundlegend. Menschen, die zuvor vor allem jagten und sammelten, werden sesshaft, säen Getreide, halten Tiere und bauen große Holzhäuser. Die Archäologie nennt diese Kultur **Linearbandkeramik** – kurz **LBK** oder im Alltag oft **Bandkeramiker**. Mit ihnen beginnt in der Region die **Jungsteinzeit**.",
    },
    {
      type: "p",
      text: "Das ist kein kleiner Technik-Update. Es ist ein Umbau des Alltags: Vorräte statt nur Beute, Dörfer statt nur Lager, Keramik statt nur Stein und Knochen. Wer Saison 00 spielt, braucht diesen Bruch: Nach [Neandertalern](/spiel/epoche/epoche-00/artikel/neandertaler) und [Eiszeitkunst](/spiel/epoche/epoche-00/artikel/eiszeitkunst) folgt der Schritt zu den ersten Bauern – und damit zu einem Lebensstil, der bis heute die Landschaft prägt.",
    },
    {
      type: "p",
      text: "Dieser Artikel erklärt Steckbrief, Herkunft, Langhäuser, Keramik, Alltag und dunkle Funde wie Talheim. Er gehört zur [Saison Vorgeschichte & Germanen](/spiel/epoche/epoche-00) und bereitet auf das Level „Jäger, Sammler, erste Bauern“ vor. Wo Forschung streitet, markieren wir das klar.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Bandkeramiker auf einen Blick" },
    {
      type: "table",
      caption: "Linearbandkeramik – die wichtigsten Eckdaten",
      headers: ["Merkmal", "Angabe"],
      rows: [
        ["Zeitraum", "ca. 5500–4900 v. Chr. (frühneolithisch)"],
        ["Region", "Mitteleuropa: u. a. Donau, Rhein, Elbe, fruchtbare Lössgebiete"],
        ["Name", "Nach bandförmigen Linien auf Tongefäßen"],
        ["Wirtschaft", "Ackerbau, Viehzucht, ergänzend Jagd/Sammeln"],
        ["Wohnform", "Langhäuser in Siedlungen"],
        ["Leitfunde", "Keramik, Pfostenlöcher, Getreide, Haustierknochen"],
        ["Dunkle Seite", "u. a. Massengrab von Talheim"],
      ],
    },
    {
      type: "p",
      text: "„Um 5500 v. Chr.“ ist die gängige Orientierung für Schule und Quiz. Regional und methodisch gibt es Spannbreiten: Die LBK entsteht nicht an einem Tag überall gleichzeitig, sondern breitet sich aus und verändert sich über Jahrhunderte. Spätere neolithische Kulturen lösen sie ab – der Bauernstart bleibt ihr Kapitel.",
    },
    {
      type: "p",
      text: "Wichtig: Bandkeramiker sind **Homo sapiens**, anatomisch moderne Menschen – keine eigene „Menschenart“. Der Unterschied zur Eiszeit liegt nicht im Körperbau, sondern in Wirtschaft, Technik und Sesshaftigkeit. Wer „Steinzeit“ nur mit Speeren verknüpft, verpasst genau diesen Umschwung.",
    },
    {
      type: "p",
      text: "Die LBK ist zudem keine einheitliche „Nation“. Sie ist eine archäologische Kultur: ähnliche Keramik, ähnliche Häuser, ähnliche Wirtschaft – verteilt über weite Räume. Lokale Unterschiede bleiben. Fürs Lernspiel genügt das Muster; für die Forschung ist die Vielfalt das Spannende.",
    },
    { type: "h2", id: "name", text: "Warum „Linearbandkeramik“?" },
    {
      type: "figure",
      src: "/articles/bandkeramik/pottery.jpg",
      alt: "Linearbandkeramik-Tongefäß mit bandförmigen Linienmustern und Spiralmotiven",
      width: 1200,
      height: 675,
      caption: "Tongefäß mit bandförmigen Linien – das namensgebende Merkmal der Linearbandkeramik.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der Name kommt von der **Keramik**: Gefäße mit eingeritzten oder eingedrückten **bandförmigen Linienmustern**. Archäologinnen und Archäologen können solche Scherben datieren und Kulturgruppen zuordnen. Für Laien wirkt das technisch – für die Forschung ist es ein Schlüssel: Keramik zerbricht oft, bleibt aber in Schichten erhalten und erzählt von Stil, Handel und Zeitstellung.",
    },
    {
      type: "p",
      text: "Im Quiz reicht die klare Antwort: Die Linearbandkeramik heißt so **wegen der verzierten Tongefäße**, nicht wegen Waffen, Grabhügeln oder Hausformen. Die Häuser sind ebenso typisch – aber der Fachname hängt an der Keramik.",
    },
    {
      type: "callout",
      text: "„Bandkeramik“ und „Linearbandkeramik“ meinen im Schul- und Spielkontext meist dieselbe frühneolithische Kultur Mitteleuropas (LBK).",
    },
    { type: "h2", id: "neolithikum", text: "Neolithische Revolution: Was die Jungsteinzeit veränderte" },
    {
      type: "p",
      text: "Das **Neolithikum** (Jungsteinzeit) steht für einen Bündel von Veränderungen: Pflanzenanbau, Tierhaltung, sesshafte Siedlungen, oft Keramik und neue Steinwerkzeuge (geschliffene Beile). In der Forschung spricht man vom **neolithischen Paket** – nicht jede Region übernimmt alles gleichzeitig, aber die Richtung ist klar: vom Jagen und Sammeln zum Produzieren von Nahrung.",
    },
    {
      type: "p",
      text: "Dieser Umbau hat Folgen für Landschaft und Gesellschaft. Wälder werden gerodet oder genutzt, Felder brauchen Planung, Vieh braucht Schutz. Vorräte können Reichtum und Konflikt erzeugen. Dörfer binden Menschen an Orte – und machen sie angreifbarer. Genau deshalb gehören friedliche Alltagsszenen und Gewaltfunde zur gleichen Geschichte.",
    },
    {
      type: "p",
      text: "Gegenüber der [Eiszeitkunst der Schwäbischen Alb](/spiel/epoche/epoche-00/artikel/eiszeitkunst) liegt hier ein anderer Fokus: nicht figurative Elfenbeinkunst der Jägerzeit, sondern Keramik, Häuser und Felder. Beide Kapitel gehören zur Vorgeschichte – aber sie erzählen unterschiedliche Lebensweisen.",
    },
    { type: "h2", id: "herkunft", text: "Woher kamen die ersten Bauern?" },
    {
      type: "p",
      text: "Ackerbau und Viehzucht entstehen früher im Vorderen Orient und Südosteuropa. Nach Mitteleuropa gelangen sie im 6. Jahrtausend v. Chr. – verbunden mit Gruppen, die archäologisch zur LBK gehören. Die Forschung diskutiert, wie stark **Migration** (Menschen ziehen ein) und wie stark **Übernahme** (Jäger-Sammler übernehmen Praktiken) wirken. Viele Befunde sprechen für eine deutliche Rolle von Zuwanderung entlang von Donau und anderen Routen – ergänzt durch Kontakte vor Ort.",
    },
    {
      type: "p",
      text: "Für den Geschichtsunterricht reicht die Pointe: Die Landwirtschaft „erfindet“ Mitteleuropa nicht isoliert neu. Sie kommt als Idee und Praxis aus dem Süden und Südosten und prägt dann die Region nachhaltig. Genetische und archäologische Studien der letzten Jahre machen das Bild feiner – ohne den Kern zu streichen.",
    },
    {
      type: "p",
      text: "Entlang von Flusstälern und Lössgürteln entstehen Siedlungsketten. Das erleichtert Austausch von Saatgut, Tieren und Wissen – und erklärt, warum die LBK so weit greift. Wer Felder braucht, sucht ähnliche Böden; wer Handel treibt, nutzt bekannte Routen. So wird aus einer Innovation ein Netz.",
    },
    { type: "promo", slot: "mid", index: 2 },
    { type: "h2", id: "langhaus", text: "Langhäuser: Wohnen und Wirtschaft unter einem Dach" },
    {
      type: "figure",
      src: "/articles/bandkeramik/longhouse.jpg",
      alt: "Holzpfoosten-Langhaus der Bandkeramik mit Strohdach und kleinem Garten",
      width: 1200,
      height: 675,
      caption: "Langhaus mit Pfostenreihen und Strohdach – oft 20 bis über 30 Meter lang.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Das **Langhaus** ist das Wahrzeichen der Bandkeramik-Siedlung. Pfostenreihen tragen Dach und Wände; die Grundrisse sind lang und schmal. Viele Häuser messen **20 bis über 30 Meter**. Darin konnte Wohnen, Vorrat und Arbeit kombiniert sein – je nach Rekonstruktion und Fundlage.",
    },
    {
      type: "p",
      text: "Archäologisch sieht man oft nur **Pfostenlöcher** und Gruben. Daraus rechnen Teams Größen, Ausrichtung und Siedlungspläne. Manche Siedlungen wirken geplant, mit parallelen Häusern; andere wachsen unregelmäßiger. Klar ist: Wer ein Langhaus baut, investiert Holz, Zeit und Kooperation. Das ist Architektur einer sesshaften Gesellschaft.",
    },
    {
      type: "p",
      text: "Im Quiz: Die ersten Bauern Mitteleuropas wohnten typischerweise **in Langhäusern** – nicht in Höhlen, nicht in Zelten als Dauerform und nicht in steinernen Pfahlbauten als Standardbild der LBK.",
    },
    {
      type: "stats",
      items: [
        { value: "~5500 v. Chr.", label: "Start der Landwirtschaft" },
        { value: "20–30+ m", label: "Typische Langhauslänge" },
        { value: "Löss", label: "Bevorzugter Boden" },
      ],
    },
    { type: "h2", id: "alltag", text: "Felder, Tiere, Löss: der Alltag" },
    {
      type: "figure",
      src: "/articles/bandkeramik/fields.jpg",
      alt: "Lössfelder mit jungem Getreide, Holzwirtschaftsgeräten und Rindern vor Langhäusern",
      width: 1200,
      height: 675,
      caption: "Alltag auf dem Löss: Felder, Rinder und Langhäuser – Ackerbau und Viehzucht als neues Fundament.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Bandkeramiker bevorzugten **fruchtbare Lössböden** – feine, nährstoffreiche Böden, die sich gut bearbeiten lassen. Getreidearten wie **Emmer** und **Einkorn** (früher Weizenformen) und Gerste spielen eine Rolle; dazu Hülsenfrüchte. Die Haustiere umfassen vor allem **Rind**, dazu Schaf, Ziege und Schwein. Jagd und Sammeln verschwinden nicht völlig, treten aber zurück.",
    },
    {
      type: "p",
      text: "Steinbeile, Mahlsteine, Knochenwerkzeuge und Keramik formen das Inventar. Feuerstellen und Abfallgruben erzählen vom Kochen und vom Haushalt. Der Alltag war körperlich: Roden, Säen, Ernten, Mahlen, Melken, Holz schlagen. Wer „idyllisches Dorf“ erwartet, unterschätzt den Aufwand – und die Abhängigkeit vom Wetter.",
    },
    {
      type: "p",
      text: "Gleichzeitig entsteht etwas Neues: **Vorrat**. Getreide lässt sich lagern, Tiere lassen sich halten. Das ermöglicht dichtere Siedlungen und spezialisierte Tätigkeiten – und Konflikte um Land, Herden und Ernte. Die Jungsteinzeit ist Fortschritt und Risiko zugleich.",
    },
    {
      type: "p",
      text: "Kinder wachsen in Dörfern auf, in denen Jahreszeiten den Rhythmus setzen: Aussaat, Ernte, Stallarbeit, Holzversorgung. Keramik muss gebrannt, Beile geschliffen, Häuser ausgebessert werden. Das ist Alltagswissen über Generationen – eine andere Schule als die der mobil jagenden Gruppen der tiefen Steinzeit.",
    },
    { type: "h2", id: "gesellschaft", text: "Siedlung, Familie, Austausch" },
    {
      type: "p",
      text: "Siedlungen der LBK waren oft kleinere Weiler mit mehreren Langhäusern – keine Großstädte. Dennoch reichen sie aus, um Nachbarschaft, Heirat und Hilfe bei der Ernte zu organisieren. Archäologische Muster von Hausgrundrissen und Gräbern deuten auf soziale Ordnung hin, ohne dass wir „Könige“ oder Staaten hineinlesen dürften.",
    },
    {
      type: "p",
      text: "Austausch zeigt sich in Rohstoffen und Stilen. Silex (Feuerstein), Steinbeile und Keramikformen wandern über Distanzen. Das heißt nicht, dass jede Scherbe „Handel“ im modernen Sinn ist – aber Isolation war selten total. Frühe Bauernwelten waren vernetzt genug, um Ideen und Güter zu bewegen.",
    },
    { type: "h2", id: "talheim", text: "Talheim und die dunkle Seite" },
    {
      type: "p",
      text: "Das **Massengrab von Talheim** (Baden-Württemberg) gehört zu den bekanntesten düsteren Befunden der Bandkeramikzeit. Dort fanden sich die Überreste zahlreicher Menschen – darunter Hinweise auf Gewalteinwirkung. Die Deutung geht in Richtung eines gewaltsamen Ereignisses, oft als Überfall oder Massaker diskutiert. Details und genaue Szenarien bleiben Gegenstand der Forschung; die Botschaft für Schule und Spiel ist klar: Frühe Bauernwelten waren **nicht automatisch friedlich**.",
    },
    {
      type: "p",
      text: "Weitere Fundstellen (etwa Debatten um Orte wie Herxheim) zeigen, dass Gewalt, Ritual und Ausnahmeereignisse in der Forschung kontrovers diskutiert werden. Man darf daraus kein Zerrbild machen – die meisten Tage waren vermutlich Arbeit, Familie, Feld. Aber die Idealisierung einer „harmonischen Urgesellschaft“ hält den Quellen nicht stand.",
    },
    {
      type: "p",
      text: "Für das Quiz und den Unterricht reicht eine ehrliche Formel: Sesshaftigkeit schafft Vorräte – und Vorräte können Begehrlichkeiten wecken. Ob Überfall, Fehde oder Ritual: Die Knochen von Talheim erinnern daran, dass frühe Geschichte auch Leid kennt. Das macht die Bandkeramik nicht „böse“, sondern menschlich komplex.",
    },
    {
      type: "callout",
      text: "Talheim ist ein Schlüsselbeispiel dafür, dass archäologische Siedlungsidylle und reale Konflikte zusammengehören können.",
    },
    { type: "h2", id: "kontrast", text: "Von Jägern zu Bauern – der Kontrast in Saison 00" },
    {
      type: "table",
      caption: "Zwei Lebensweisen der Vorgeschichte",
      headers: ["Thema", "Jäger/Sammler & Eiszeit", "Bandkeramiker"],
      rows: [
        ["Zeitlicher Fokus", "u. a. Altsteinzeit / Eiszeitkunst", "ab ca. 5500 v. Chr."],
        ["Nahrung", "Jagd, Sammeln", "Ackerbau, Viehzucht"],
        ["Wohnen", "Lager, Höhlen, mobil", "Langhäuser, sesshaft"],
        ["Leitobjekte", "Figuren, Flöten, Speere", "Keramik, Beile, Mahlsteine"],
        ["Landschaft", "offene Eiszeitsteppe / Wald", "Felder auf Löss"],
      ],
    },
    {
      type: "p",
      text: "Zwischen der letzten Eiszeitkunst und dem Start der LBK liegen viele Jahrtausende mit mesolithischen Jäger-Sammler-Gruppen. Der Artikel springt bewusst zum Quiz-relevanten Umbruch: **Wann kommt die Landwirtschaft?** Antwort: ungefähr **um 5500 v. Chr.** mit den Bandkeramikern. Später folgt in der Eisenzeit der Blick auf die [Kelten in Süddeutschland](/spiel/epoche/epoche-00/artikel/kelten).",
    },
    {
      type: "p",
      text: "Wer den Bogen halten will: [Neandertaler](/spiel/epoche/epoche-00/artikel/neandertaler) erklären die tiefe Zeit der Menschenformen; [Eiszeitkunst](/spiel/epoche/epoche-00/artikel/eiszeitkunst) zeigt frühe Kultur der sapiens-Jäger; Bandkeramik zeigt den Bauernstart. Danach öffnet Folge 2 die Bronzezeit – etwa mit der [Himmelsscheibe von Nebra](/spiel/epoche/epoche-00/artikel/nebra).",
    },
    { type: "h2", id: "vermittlung", text: "Wo man Bandkeramik heute sieht" },
    {
      type: "p",
      text: "Museen und Freilichtanlagen in Deutschland und Nachbarländern zeigen Keramik, Rekonstruktionen von Langhäusern und Siedlungsbefunde. Landesämter für Denkmalpflege publizieren Grabungen; Archive und Dauerausstellungen machen Scherben und Pfostenpläne anschaulich. Originale sind oft unspektakulär klein – die Geschichte steckt in der Menge und im Kontext.",
    },
    {
      type: "p",
      text: "Für das Lernspiel zählt: Die Bandkeramik ist quizfähig (Jahreszahl, Name der Keramik, Langhaus, Talheim) und erzählfähig (großer Umbruch der Lebensweise). Beides zusammen macht aus „Steinzeit“ mehr als nur Speere und Höhlen.",
    },
    {
      type: "p",
      text: "Wer vor Ort geht, sieht oft Scherben, Rekonstruktionszeichnungen und Modellhäuser. Die Imagination muss mitarbeiten – und genau das trainiert historisches Denken: aus Spuren ein plausibles Bild bauen, ohne Fantasie mit Beleg zu verwechseln.",
    },
    { type: "h2", id: "zeitleiste", text: "Zeitleiste" },
    {
      type: "timeline",
      items: [
        { year: "ca. 40.000 v. h.", text: "Eiszeitkunst der Schwäbischen Alb – Jägerzeit der frühen sapiens." },
        { year: "Mesolithikum", text: "Nach der Eiszeit: Jäger-Sammler-Gruppen in Mitteleuropa." },
        { year: "ca. 5500 v. Chr.", text: "Beginn der Linearbandkeramik: Ackerbau und Viehzucht greifen um sich." },
        { year: "ca. 5500–4900 v. Chr.", text: "Langhäuser, Keramik, Lösssiedlungen – Blüte und Wandel der LBK." },
        { year: "Talheim (LBK-Zeit)", text: "Massengrab mit Gewaltspuren – dunkle Seite früher Bauernwelten." },
        { year: "Bronzezeit", text: "Später u. a. Himmelsscheibe von Nebra – neues Kapitel in Folge 2." },
      ],
    },
    { type: "h2", id: "fazit", text: "Fazit: Der Bauernstart als Wendepunkt" },
    {
      type: "p",
      text: "Die Bandkeramiker markieren den Moment, in dem Mitteleuropa bäuerlich wird: Felder statt nur Wildnispfade, Langhäuser statt nur Lagerfeuer, Keramik statt nur Steinschlag. Um **5500 v. Chr.** beginnt eine Lebensweise, die Siedlung, Vorrat und Landschaft dauerhaft verändert – mit Chancen und Konflikten.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – der Name kommt von den **Linien auf den Gefäßen**. Zweitens – gewohnt wurde in **Langhäusern** auf guten Böden. Drittens – Funde wie **Talheim** erinnern daran, dass frühe Dörfer keine Märchenkulisse waren. Wer Folge 1 erobert, sollte diesen Umbruch können.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? Folge 1 fragt nach dem Start der Landwirtschaft, dem Namen der Linearbandkeramik und dem Wohnen in Langhäusern – ideal nach diesem Artikel und den Beiträgen zu Neandertalern und Eiszeitkunst.",
    },
  ],
  faq: [
    {
      q: "Wann lebten die Bandkeramiker?",
      a: "Die Bandkeramiker lebten etwa von 5500 bis 4900 v. Chr. Mit ihnen beginnt in Mitteleuropa die Jungsteinzeit im engen Sinn: Ackerbau, Viehzucht und Sesshaftigkeit. Die Kultur breitet sich entlang von Donau und Lössgürteln aus; spätere neolithische Formen lösen sie ab. Regional gibt es Spannbreiten; die Orientierungswerte reichen für Schule und Quiz.",
    },
    {
      q: "Woher hat die Linearbandkeramik ihren Namen?",
      a: "Der Name kommt von den bandförmigen Linienmustern auf Tongefäßen – nicht von Waffen oder Grabhügeln. Archäologinnen datieren und zuordnen Kulturen oft über solche Scherben. Die Verzierungen sind das Erkennungszeichen der Kultur und der Grund, warum man von Linearbandkeramik oder Bandkeramikern spricht. Typische Langhäuser sind bildlich wichtig, heißen die Kultur aber nicht so.",
    },
    {
      q: "Wie wohnten die ersten Bauern?",
      a: "Typischerweise in großen Langhäusern aus Holz, oft 20 bis über 30 Meter lang. Pfostenlöcher und Gruben sind heute oft die einzigen Befunde. Unter einem Dach lagen Wohnen und Wirtschaft. Die Häuser standen in Siedlungen auf fruchtbaren Lössböden und prägten das Dorfbild der Linearbandkeramik.",
    },
    {
      q: "Was geschah beim Massaker von Talheim?",
      a: "In Talheim (Baden-Württemberg) fand man ein bandkeramikzeitliches Massengrab mit vielen menschlichen Überresten und Gewaltspuren. Der Fund zeigt Konflikte unter frühen Bauern – das Zusammenleben war nicht immer friedlich. Sesshaftigkeit und Vorräte konnten Begehrlichkeiten wecken. Er gehört zu den dunkelsten Kapiteln der LBK.",
    },
    {
      q: "Was bauten und hielten Bandkeramiker?",
      a: "Sie bauten Getreide an, darunter Emmer und Einkorn, und hielten Haustiere wie Rind, Schaf, Ziege und Schwein. Dazu kamen Steinbeile, Mahlsteine und Keramik im Alltag. Ergänzend blieben Jagd und Sammeln. Felder und Herden erklärten, warum Langhäuser und Lössböden so wichtig wurden.",
    },
    {
      q: "Sind Bandkeramiker mit Neandertalern verwandt?",
      a: "Nein als eigene Art: Bandkeramiker sind anatomisch moderne Menschen (Homo sapiens). Neandertaler sind eine frühere Menschenform; zeitlich liegen Jahrtausende dazwischen. Dazwischen liegen mesolithische Jäger-Sammler und die Eiszeitkunst der sapiens. Der Unterschied liegt in Zeitstellung, Wirtschaft und Kultur – nicht in einer gemeinsamen Art. Mehr dazu im [Neandertaler-Artikel](/spiel/epoche/epoche-00/artikel/neandertaler).",
    },
  ],
  sources: [
    "Landesamt für Denkmalpflege und Archäologie Sachsen-Anhalt / Überblicke zur Linearbandkeramik",
    "Landesamt für Denkmalpflege Baden-Württemberg: Fundstelle Talheim",
    "Lüning, J.: Forschungsüberblicke zur Bandkeramik und zum frühen Neolithikum",
    "Bickle, P. / Whittle, A.: The First Farmers of Central Europe (Überblicksforschung)",
    "Archäologische Museen und Freilichtmuseen mit LBK-Rekonstruktionen (u. a. regional in DE/AT/CZ)",
    "Deutsche Eroberung Lexikon: Anschlussartikel Neandertaler und Eiszeitkunst",
  ],
  questions: [
    q("Wann erreichte die Landwirtschaft Mitteleuropa ungefähr?", ["um 10.000 v. Chr.", "um 5500 v. Chr.", "um 2000 v. Chr.", "um 500 v. Chr."], 1, "Mit den Bandkeramikern begann die Jungsteinzeit."),
    q("Woher hat die Linearbandkeramik ihren Namen?", ["Von ihren Waffen", "Von verzierten Tongefäßen", "Von Hausformen", "Von Grabhügeln"], 1, "Bandförmige Linienmuster auf Keramik."),
    q("Wie wohnten die ersten Bauern Mitteleuropas typischerweise?", ["In Höhlen", "In Zelten", "In Langhäusern", "In steinernen Burgen"], 2, "Oft 20 bis über 30 Meter lang."),
    q("Welche Böden bevorzugten Bandkeramiker oft?", ["Wüstensand", "Lössböden", "Nur Hochgebirge", "Nur Moore"], 1, "Fruchtbar und gut zu bearbeiten."),
    q("Was zeigt das Massengrab von Talheim?", ["Nur friedlichen Handel", "Gewaltspuren in der Bandkeramikzeit", "Einen römischen Tempel", "Die Varusschlacht"], 1, "Dunkle Seite früher Bauernwelten."),
    q("Welche Haustiere gehörten typischerweise dazu?", ["Nur Pferde", "Rind, Schaf, Ziege, Schwein", "Nur Hühner", "Keine Haustiere"], 1, "Ergänzt durch Getreideanbau."),
    q("Was bedeutet Neolithikum?", ["Eisenzeit", "Jungsteinzeit mit Ackerbau und Sesshaftigkeit", "Nur Eiszeitkunst", "Römische Provinzzeit"], 1, "Übergang zu produzierender Wirtschaft."),
    q("Sind Bandkeramiker eine eigene Menschenart?", ["Ja, wie Neandertaler", "Nein – anatomisch moderne Menschen (Homo sapiens)", "Nur in Afrika", "Nur Mythen"], 1, "Unterschied liegt in Wirtschaft und Kultur, nicht in der Art."),
  ],
  body: [
    "Um 5500 v. Chr. erreichten Ackerbau und Viehzucht Mitteleuropa. Die Menschen der Linearbandkeramik – benannt nach ihren verzierten Gefäßen – lebten in großen Langhäusern.",
    "Funde wie das Massengrab von Talheim zeigen, dass das Zusammenleben nicht immer friedlich war.",
  ],
};
