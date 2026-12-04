import { q } from "@/data/helpers";

/** SEO long-form article: Juedisches Leben in Koeln 321 (Saison 00 / Folge 5) */
export const ARTICLE_KOELN_321 = {
  id: "koeln-321",
  episode: "e00-5",
  parent: "roemerstaedte",
  title: "321: Jüdisches Leben in Köln",
  headline: "321: Jüdisches Leben in Köln – ältester Beleg nördlich der Alpen",
  summary:
    "Ein Erlass Kaiser Konstantins von 321 erlaubte, Juden in den Stadtrat von Köln zu berufen. Er gilt als ältester schriftlicher Beleg jüdischen Lebens nördlich der Alpen. 2021 wurde „1700 Jahre jüdisches Leben in Deutschland“ begangen.",
  seo: {
    title: "Köln 321: 1700 Jahre jüdisches Leben | Deutsche Eroberung",
    description:
      "Was geschah 321 in Köln? Der Erlass Konstantins, der älteste Beleg jüdischen Lebens nördlich der Alpen, und warum 2021 „1700 Jahre“ gefeiert wurde.",
    image: "/articles/koeln-321/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-04T12:00:00+02:00",
  },
  answer: {
    heading: "Was geschah 321 in Köln?",
    text:
      "321 erlaubte Kaiser Konstantin, Juden in den Stadtrat von Köln zu berufen (Codex Theodosianus 16,8,3) – der älteste schriftliche Beleg jüdischen Lebens nördlich der Alpen. Der Erlass zeigt Präsenz und Teilhabe, erzählt aber nicht die ganze Geschichte; spätantisches Recht bleibt ambivalent. 2021 wurde deshalb „1700 Jahre jüdisches Leben in Deutschland“ begangen.",
  },
  takeaways: [
    "321 n. Chr. erlaubte ein Erlass Kaiser Konstantins, Juden in den Stadtrat von Köln zu berufen.",
    "Der Text gilt als ältester schriftlicher Beleg für jüdisches Leben nördlich der Alpen.",
    "Überliefert ist er im Codex Theodosianus (16,8,3).",
    "2021 wurde bundesweit „1700 Jahre jüdisches Leben in Deutschland“ begangen.",
    "Der Erlass belegt Präsenz und Teilhabe – er erzählt nicht die ganze Geschichte jüdischen Lebens, die weit darüber hinausgeht.",
  ],
  glossary: [
    { term: "Codex Theodosianus 16,8,3", text: "Stelle der spätantiken Rechtssammlung, die den Kölner Erlass von 321 überliefert." },
    { term: "Konstantin", text: "Römischer Kaiser (Konstantin der Große); der Erlass von 321 wird ihm zugeordnet." },
    { term: "Stadtrat / curia", text: "Städtisches Leitungsgremium; der Erlass erlaubt die Berufung von Juden dorthin." },
    { term: "1700 Jahre", text: "Jubiläum 2021: 321 + 1700 = Erinnerungsjahr für jüdisches Leben in Deutschland." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "video",
      src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1673644800913189%2F&show_text=false&width=267&t=0",
      href: "https://www.facebook.com/reel/1673644800913189/",
      width: 267,
      height: 476,
      title: "321: Jüdisches Leben in Köln",
      caption: "90 Sekunden Einstieg: Konstantins Erlass – ältester schriftlicher Beleg nördlich der Alpen.",
      credit: "Facebook Reel · Deutsche Eroberung",
    },
    {
      type: "figure",
      src: "/articles/koeln-321/hero.jpg",
      alt: "Illustration zu Koeln und dem Erlass von 321",
      width: 1200,
      height: 675,
      caption: "Illustration: 321 – ein Rechtsakt wird zum Schlüsseldatum der Erinnerung.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Im Jahr **321** ergeht ein Erlass Kaiser **Konstantins**: Juden dürfen in den **Stadtrat von Köln** berufen werden. Der Text gilt als **ältester schriftlicher Beleg** für jüdisches Leben **nördlich der Alpen**. Er steht nicht am Anfang jüdischer Geschichte überhaupt – aber am Anfang der **schriftlich greifbaren** Spur in dieser Region.",
    },
    {
      type: "p",
      text: "Dieser Artikel vertieft die [Römerstädte](/spiel/epoche/epoche-00/artikel/roemerstaedte) (Folge 5 der [Saison Vorgeschichte & Germanen](/spiel/epoche/epoche-00)). Er erklärt, was der Erlass sagt, wo er überliefert ist, warum 2021 ein Jubiläumsjahr war – und warum Quellenkritik und Respekt hier zusammengehören.",
    },
    {
      type: "p",
      text: "Deutsche Eroberung behandelt das Thema **faktisch und würdigend**: als Teil römischer Stadtgeschichte und als Erinnerungsort jüdischen Lebens in Deutschland – ohne Verkürzung auf ein einziges Datum.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Der Erlass von 321" },
    {
      type: "table",
      caption: "321 auf einen Blick",
      headers: ["Merkmal", "Angabe"],
      rows: [
        ["Jahr", "321 n. Chr."],
        ["Kaiser", "Konstantin (der Große)"],
        ["Ort", "Köln (Colonia)"],
        ["Inhalt", "Juden dürfen in den Stadtrat berufen werden"],
        ["Bedeutung", "Ältester schriftlicher Beleg jüdischen Lebens nördlich der Alpen"],
        ["Überlieferung", "Codex Theodosianus 16,8,3"],
        ["Jubiläum", "2021: „1700 Jahre jüdisches Leben in Deutschland“"],
      ],
    },
    {
      type: "p",
      text: "Der Erlass ist kurz und rechtlich. Er setzt voraus, dass in Köln bereits jüdische Menschen lebten – sonst gäbe es niemanden zu berufen. Gleichzeitig regelt er eine konkrete Frage der Stadtverwaltung, keine Gesamtgeschichte der Gemeinde.",
    },
    {
      type: "p",
      text: "Für Schule und Quiz reichen die Kernfakten: **321**, **Konstantin**, **Köln**, **Stadtrat**, **ältester schriftlicher Beleg nördlich der Alpen**, **2021 / 1700 Jahre**.",
    },
    { type: "h2", id: "was-steht", text: "Was der Erlass erlaubt – und was nicht" },
    {
      type: "p",
      text: "Der Text erlaubt, Juden in die städtische Leitung (**curia** / Stadtrat) zu berufen. Das ist ein Hinweis auf **rechtliche Teilhabe** in der römischen Stadt. Er ist kein Roman über Alltag, Synagoge oder Familien – solche Details liefert diese eine Stelle nicht.",
    },
    {
      type: "p",
      text: "Spätantikes Recht kann diskriminierend und ambivalent sein. Einzelne Erlasse müssen im Kontext der Zeit gelesen werden: Verpflichtungen, Lasten, Statusfragen. Für die Lernspur zählt vor allem: jüdisches Leben ist **belegt**, und zwar in einer römischen Colonia am Rhein.",
    },
    {
      type: "callout",
      text: "Merksatz: 321 belegt Präsenz und mögliche Berufung in den Stadtrat – nicht „die ganze Geschichte“.",
    },
    {
      type: "p",
      text: "Wer den Erlass überinterpretiert („damals war alles friedlich“) oder unterinterpretiert („nur ein Verwaltungsakt ohne Bedeutung“), verfehlt die Mitte. Bedeutung und Grenze der Quelle gehören zusammen.",
    },
    { type: "h2", id: "codex", text: "Überlieferung: Codex Theodosianus 16,8,3" },
    {
      type: "figure",
      src: "/articles/koeln-321/codex.jpg",
      alt: "Illustration einer Rechtsschrift mit Hinweis auf Codex Theodosianus",
      width: 1200,
      height: 675,
      caption: "Illustration: Spätantike Rechtssammlung bewahrt den Kölner Erlass.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der Wortlaut ist über den **Codex Theodosianus** greifbar – eine Sammlung spätrömischer Gesetze. Die Stelle **16,8,3** ist die übliche Zitation für diesen Erlass. Ohne solche Sammlungen wären viele Einzelakte verloren.",
    },
    {
      type: "p",
      text: "Quellenkritik: Wir lesen einen in einer späteren Sammlung bewahrten Text, nicht das Originalpergament aus dem Kölner Rathaus von 321. Trotzdem ist die Überlieferung robust genug, um als Schlüsseldatum zu gelten.",
    },
    {
      type: "p",
      text: "Im Quiz genügt: **Codex Theodosianus 16,8,3** als Fundort der Überlieferung – und Köln als Ort des Bezugs.",
    },
    { type: "h2", id: "kontext", text: "Köln als römische Stadt" },
    {
      type: "p",
      text: "Köln war seit **50 n. Chr.** römische Colonia – siehe den Parent-Artikel [Trier, Köln, Mainz, Augsburg](/spiel/epoche/epoche-00/artikel/roemerstaedte). Im 4. Jahrhundert ist die Stadt fest im Reichsgefüge; Konstantin ist die zentrale Figur der Epoche.",
    },
    {
      type: "p",
      text: "Jüdische Gemeinden existierten im Römischen Reich an vielen Orten. Der Kölner Beleg ist deshalb so wichtig, weil er die **nördlichste frühe Schriftspur** in diesem Raum markiert – ein Anker für Erinnerung und Forschung.",
    },
    {
      type: "p",
      text: "Archäologie und spätere Quellen ergänzen das Bild über Jahrhunderte. 321 ist ein Startpunkt der **Dokumentation**, nicht das Ende der Erzählung.",
    },
    { type: "h2", id: "2021", text: "2021: 1700 Jahre jüdisches Leben" },
    {
      type: "figure",
      src: "/articles/koeln-321/jubilee.jpg",
      alt: "Illustration zum Jubilaeum 1700 Jahre juedisches Leben 2021",
      width: 1200,
      height: 675,
      caption: "Illustration: 2021 – Erinnerungsjahr mit bundesweiten Veranstaltungen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Im Jahr **2021** wurde bundesweit **„1700 Jahre jüdisches Leben in Deutschland“** begangen (321 + 1700). Veranstaltungen, Ausstellungen und Bildungsprojekte machten die lange Kontinuität sichtbar – und erinnerten zugleich an Brüche, Verfolgung und Neuanfänge in späteren Epochen.",
    },
    {
      type: "p",
      text: "Das Jubiläum ist Erinnerungskultur: Es verbindet Antike mit Gegenwart. Für das Lernspiel ist „2021 / 1700 Jahre“ ein prüfbarer Fakt – und ein Hinweis, dass Geschichte Verantwortung einschließt.",
    },
    {
      type: "callout",
      text: "Quiz-Fakt: 321 Erlass; 2021 Jubiläum „1700 Jahre jüdisches Leben in Deutschland“.",
    },
    {
      type: "p",
      text: "Wer nur das Festjahr kennt, ohne den Erlass, fehlt die Quelle. Wer nur die Quelle kennt, ohne das Jubiläum, fehlt die heutige Erinnerung. Folge 5 will beides.",
    },
    { type: "h2", id: "warum", text: "Warum das in Saison 00 steht" },
    {
      type: "p",
      text: "Römische Provinzgeschichte ist nicht nur Legionen und Limes. Sie umfasst Recht, Stadt und Vielfalt der Bevölkerung. Der Erlass von 321 zeigt Köln als lebendige Colonia – und schreibt jüdisches Leben fest in die Frühgeschichte dieses Raums ein.",
    },
    {
      type: "p",
      text: "Gegen Mythen hilft der Beleg doppelt: Er widerlegt die Idee, jüdisches Leben sei „fremd“ oder „spät“ hinzugekommen. Es gehört zur dokumentierten Geschichte Deutschlands von der Spätantike an.",
    },
    {
      type: "p",
      text: "Spätere Folgen der App (Kaiserreich, Weimar, NS-Zeit) werden Verfolgung und Shoah thematisieren. Hier in Saison 00 legen wir den frühen, positiven Dokumentationsanker – klar, knapp, respektvoll.",
    },
    { type: "h2", id: "grenzen", text: "Was wir nicht behaupten" },
    {
      type: "p",
      text: "Wir behaupten nicht, 321 sei der Beginn jüdischen Lebens weltweit oder der einzige Beleg überhaupt. Wir behaupten nicht, der Erlass beschreibe den Alltag vollständig. Wir behaupten: Es ist der **älteste schriftliche Beleg nördlich der Alpen** – und deshalb zentral für Schule, Gedenken und Quiz.",
    },
    {
      type: "p",
      text: "Forschung kann Datierungen und Kontexte weiter schärfen. Die Lernspur bleibt stabil: Konstantin, Köln, 321, Stadtrat, Codex, 2021.",
    },
    { type: "h2", id: "zeitleiste", text: "Zeitleiste" },
    {
      type: "timeline",
      items: [
        { date: "50 n. Chr.", text: "Köln erhält römisches Stadtrecht (Colonia)." },
        { date: "321", text: "Erlass Konstantins: Juden dürfen in den Stadtrat berufen werden." },
        { date: "Codex Theodosianus", text: "Überlieferung der Stelle 16,8,3." },
        { date: "2021", text: "Bundesweites Jubiläum „1700 Jahre jüdisches Leben in Deutschland“." },
      ],
    },
    { type: "h2", id: "fazit", text: "Fazit: Ein Datum, eine Spur, eine Erinnerung" },
    {
      type: "p",
      text: "321 ist ein kurzer Rechtsakt mit langer Wirkung: Er belegt jüdisches Leben in Köln schriftlich und wurde 2021 zum Anlass nationaler Erinnerung. Wer Folge 5 vertieft, sollte Erlass, Codex-Stelle und Jubiläum können – und die Grenzen der Quelle respektieren.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – 321, Konstantin, Stadtrat Köln. Zweitens – ältester schriftlicher Beleg nördlich der Alpen. Drittens – 2021 / 1700 Jahre. Zurück zu den [Römerstädten](/spiel/epoche/epoche-00/artikel/roemerstaedte) oder weiter zur [Völkerwanderung](/spiel/epoche/epoche-00/artikel/voelkerwanderung).",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? „Wissen beweisen“ prüft genau diese Fakten.",
    },
  ],
  faq: [
    {
      q: "Wo ist die älteste jüdische Gemeinde Deutschlands?",
      a: "321 liefert den ältesten schriftlichen Beleg jüdischen Lebens nördlich der Alpen – in Köln. Das ist kein Beweis für „die älteste Gemeinde“ im modernen Sinn, sondern ein Dokumentationsanker: Präsenz und mögliche Berufung in den Stadtrat sind schriftlich gesichert. Kaiser Konstantin erließ die Regelung im Codex Theodosianus.",
    },
    {
      q: "Wo ist der Erlass überliefert?",
      a: "Der Erlass ist im Codex Theodosianus überliefert, Stelle 16,8,3. Die spätantike Rechtssammlung bewahrt den Kölner Text Konstantins. Ohne diese Überlieferung wüssten wir die Regelung von 321 nicht in dieser Form. Für Quiz und Schule reichen Jahr, Ort und Stelle der Sammlung als Merkfakten.",
    },
    {
      q: "Was wurde 2021 gefeiert?",
      a: "2021 wurde bundesweit „1700 Jahre jüdisches Leben in Deutschland“ begangen – gerechnet von 321 an. Viele Städte und Initiativen nutzten das Jubiläum für Erinnerung, Bildung und Begegnung. Es feiert Dokumentation und Kontinuität, nicht einen mythischen Gründungsakt. Der Verein 321–2021 koordinierte Aktivitäten bundesweit.",
    },
    {
      q: "Bedeutet 321 den Beginn allen jüdischen Lebens?",
      a: "Nein. 321 ist der älteste schriftliche Beleg in dieser Region – die Geschichte jüdischen Lebens ist älter und breiter. Der Erlass setzt Präsenz voraus; er erzählt nicht Alltag, Synagoge oder die Jahrhunderte danach. Museen und Archäologie in Köln ergänzen das Bild. Grenzen der Quelle gehören zur Vermittlung.",
    },
    {
      q: "Wie hängt das mit den Römerstädten zusammen?",
      a: "Köln war römische Colonia Claudia Ara Agrippinensium und erhielt 50 n. Chr. Stadtrecht. Der Erlass von 321 gehört zur spätantiken Stadtgeschichte und vertieft den [Römerstädte-Artikel](/spiel/epoche/epoche-00/artikel/roemerstaedte). Jüdisches Leben ist Teil der Provinzstadt am Rhein, nicht ein späteres Anhängsel. Konstantin verband Stadtpolitik und Religionsordnung.",
    },
    {
      q: "Welcher Kaiser erließ die Regelung?",
      a: "Konstantin der Große. Der Erlass von 321 wird ihm zugeordnet und steht im Kontext spätantiker Stadt- und Religionspolitik. Er erlaubte ausdrücklich, Juden in den Stadtrat von Köln zu berufen. Für Quiz und Schule reicht der Name Konstantin plus Jahr 321.",
    },
    {
      q: "War der Erlass von 321 ein Zeichen von Gleichberechtigung?",
      a: "Nein. Der Erlass erlaubte die Berufung in den Stadtrat – oft eine Last mit Pflichten, nicht ein modernes Gleichheitsversprechen. Spätantikes Recht war ambivalent: Teilhabe und Verpflichtung lagen nah beieinander. Er zeigt Präsenz, nicht vollständige Emanzipation. Bedeutung und Grenze der Quelle gehören zusammen.",
    },
    {
      q: "Wo sieht man heute jüdische Geschichte in Köln?",
      a: "In Köln vermitteln Museen und Erinnerungsorte jüdische Geschichte – darunter das Projekt MiQua (LVR-Jüdisches Museum im Archäologischen Quartier) und die mittelalterliche Mikwe. 321 ist der schriftliche Anker; Archäologie und Museen ergänzen das Bild über Jahrhunderte. Das Jubiläum 2021 nutzte diese Orte für Bildung und Begegnung.",
    },
  ],
  sources: [
    "Codex Theodosianus 16,8,3",
    "Verein 321–2021: 1700 Jahre jüdisches Leben in Deutschland",
    "Stadt Köln / Museen und Erinnerungsprojekte zum Jubiläum 2021",
    "MiQua – LVR-Jüdisches Museum im Archäologischen Quartier Köln (Projekt/Vermittlung)",
    "Überblicksdarstellungen zu Juden im Römischen Reich",
    "Deutsche Eroberung Lexikon: Römerstädte",
  ],
  questions: [
    q("Was belegt der Erlass Konstantins von 321?", ["Den Bau des Kölner Doms", "Jüdisches Leben in Köln", "Die Gründung Triers", "Das Ende des Limes"], 1, "Ältester schriftlicher Beleg nördlich der Alpen."),
    q("Welches Jubiläum wurde 2021 deshalb gefeiert?", ["1000 Jahre Köln", "1700 Jahre jüdisches Leben in Deutschland", "2000 Jahre Varusschlacht", "500 Jahre Reformation"], 1, "321 + 1700 = 2021."),
    q("Was erlaubte der Erlass von 321 konkret?", ["Nur Synagogenbau", "Juden in den Stadtrat von Köln zu berufen", "Die Abschaffung der Colonia", "Den Bau der Porta Nigra"], 1, "Rechtliche Teilhabe in der Stadt."),
    q("In welcher Rechtssammlung ist der Erlass überliefert?", ["Corpus Iuris Civilis allein", "Codex Theodosianus 16,8,3", "Magna Carta", "Sachsenspiegel"], 1, "Spätantike Gesetzessammlung."),
    q("Welcher Kaiser wird mit dem Erlass von 321 verbunden?", ["Augustus", "Konstantin", "Karl der Große", "Friedrich II."], 1, "Konstantin der Große."),
    q("Warum gilt 321 als Schlüsseldatum?", ["Erster Krieg am Rhein", "Ältester schriftlicher Beleg jüdischen Lebens nördlich der Alpen", "Ende Westroms", "Gründung Augsburgs"], 1, "Dokumentationsanker für die Region."),
    q("Zu welcher Folge gehört dieser Artikel?", ["Folge 1 Steinzeit", "Folge 5 Römerstädte", "Folge 6 nur Hunnen", "Saison 03"], 1, "Vertiefung zu Köln in der Provinz."),
    q("Setzt der Erlass jüdisches Leben in Köln voraus?", ["Nein, es entstand erst 2021", "Ja – sonst gäbe es niemanden zu berufen", "Nur in Trier", "Nur mythologisch"], 1, "Präsenz vor dem Rechtsakt."),
  ],
  body: [
    "Ein Erlass Kaiser Konstantins aus dem Jahr 321 erlaubte, Juden in den Stadtrat von Köln zu berufen. Er gilt als ältester schriftlicher Beleg für jüdisches Leben nördlich der Alpen.",
    "2021 wurde deshalb bundesweit „1700 Jahre jüdisches Leben in Deutschland“ begangen.",
  ],
};
