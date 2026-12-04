import { q } from "@/data/helpers";

/** SEO long-form article: Eiszeitkunst der Schwäbischen Alb (Saison 00 / Folge 1) */
export const ARTICLE_EISZEITKUNST = {
  id: "eiszeitkunst",
  episode: "e00-1",
  parent: "neandertaler",
  title: "Eiszeitkunst der Schwäbischen Alb",
  headline: "Eiszeitkunst der Schwäbischen Alb: Venus, Flöten und die ältesten Kunstwerke",
  summary:
    "Hohle Fels, Löwenmensch, Mammut und die ältesten Flöten der Welt – warum die Höhlen der Schwäbischen Alb UNESCO-Welterbe sind und was sie über frühe Menschen verraten.",
  seo: {
    title: "Venus vom Hohle Fels & Eiszeitkunst | Deutsche Eroberung",
    description:
      "Venus vom Hohle Fels, Löwenmensch und die ältesten Flöten: Was die Eiszeitkunst der Schwäbischen Alb zeigt, wie alt sie ist und wo man sie sieht.",
    image: "/articles/eiszeitkunst/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-04T12:00:00+02:00",
  },
  answer: {
    heading: "Was ist die Eiszeitkunst der Schwäbischen Alb?",
    text:
      "In Höhlen von Ach- und Lonetal schnitzten Homo sapiens vor rund 40.000 Jahren Figuren aus Mammutelfenbein und bauten Flöten – darunter einige der ältesten bekannten figurativen Schnitzereien und Musikinstrumente. Dazu gehören die Venus vom Hohle Fels (2008) und der Löwenmensch. Seit 2017 sind die Höhlen und Eiszeitkunst der Schwäbischen Alb UNESCO-Welterbe.",
  },
  takeaways: [
    "In Höhlen der Schwäbischen Alb entstanden vor rund 40.000 Jahren Figuren und Flöten – darunter älteste bekannte figurative Schnitzereien und Musikinstrumente in Europa.",
    "Die Venus vom Hohle Fels (2008 entdeckt) gilt als älteste bekannte Menschendarstellung.",
    "Die Funde stammen von anatomisch modernen Menschen (Homo sapiens), nicht von Neandertalern.",
    "Seit 2017 sind die Höhlen und Eiszeitkunst der Schwäbischen Alb UNESCO-Welterbe.",
    "Musikinstrumente aus Vogelknochen und Mammutelfenbein zeigen: Kunst und Klang gehörten schon zur frühesten Kultur.",
  ],
  glossary: [
    { term: "Aurignacien", text: "Kulturstufe des Jungpaläolithikums in Europa; eng mit frühen Homo sapiens und der Eiszeitkunst verbunden." },
    { term: "Hohle Fels", text: "Höhle bei Schelklingen (Alb-Donau-Kreis); Fundort der Venus und mehrerer Flöten." },
    { term: "Löwenmensch", text: "Elfenbeinfigur aus dem Hohlenstein-Stadel (Lonetal): Mensch-Tier-Wesen, rund 40.000 Jahre alt." },
    { term: "UNESCO-Welterbe", text: "Seit 2017 schützen und würdigen die Vereinten Nationen die Höhlen und Eiszeitkunst der Schwäbischen Alb." },
  ],
  promo: {
    products: ["banner-poster", "lexikon-tote", "chronistin-tee", "feldzug-cap"],
  },
  blocks: [
    {
      type: "video",
      src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1845642400101833%2F&show_text=false&width=267&t=0",
      href: "https://www.facebook.com/reel/1845642400101833/",
      width: 267,
      height: 476,
      title: "Die älteste Kunst der Menschheit",
      caption: "90 Sekunden Einstieg: Venus, Flöten und die Eiszeitkunst der Schwäbischen Alb.",
      credit: "Facebook Reel · Deutsche Eroberung",
    },
    {
      type: "figure",
      src: "/articles/eiszeitkunst/hero.jpg",
      alt: "Höhle der Schwäbischen Alb in der Eiszeit: Mensch schnitzt Elfenbein, Mammut im Tal",
      width: 1200,
      height: 675,
      caption: "Schwäbische Alb in der Eiszeit: Höhlen als Werkstatt – und Schauplatz der ältesten Kunst Europas.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Vor rund **40.000 Jahren** schnitzten Menschen in den Höhlen der **Schwäbischen Alb** Figuren aus Mammutelfenbein und bohrten Löcher in Vogelknochen – so entstanden Flöten. Was sie damit ausdrückten, wissen wir nicht sicher. Dass sie Kunst und Musik machten, wissen wir sehr wohl: Die Funde gehören zu den **ältesten bekannten figurativen Schnitzereien und Musikinstrumenten** – ein herausragender Beitrag Mitteleuropas, ohne ältere Höhlenmalerei anderswo auszuschließen.",
    },
    {
      type: "p",
      text: "Das ist keine Randnotiz der Vorgeschichte. Es verschiebt das Bild vom „primitiven Eiszeitmenschen“ hin zu Gruppen, die symbolisch dachten, handwerklich extrem präzise arbeiteten und offenbar Rituale, Geschichten oder Status in Objekten verdichteten. Seit **2017** sind die Höhlen und die Eiszeitkunst der Schwäbischen Alb **UNESCO-Welterbe** – und damit Teil der offiziellen Weltgeschichte, nicht nur einer regionalen Kuriosität.",
    },
    {
      type: "p",
      text: "Dieser Artikel ordnet die wichtigsten Funde ein – Venus vom Hohle Fels, Flöten, Löwenmensch, Vogelherd – und erklärt, warum sie zu Homo sapiens gehören, nicht zu den [Neandertalern](/spiel/epoche/epoche-00/artikel/neandertaler). Er gehört zur [Saison Vorgeschichte & Germanen](/spiel/epoche/epoche-00) und bereitet auf das Level „Jäger, Sammler, erste Bauern“ vor. Wo Interpretation beginnt und Fakten enden, sagen wir das klar.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Eiszeitkunst auf einen Blick" },
    {
      type: "table",
      caption: "Die Schwäbische Alb als Kunstlandschaft",
      headers: ["Merkmal", "Angabe"],
      rows: [
        ["Zeitraum", "ca. 43.000–35.000 Jahre vor heute (Aurignacien)"],
        ["Region", "Schwäbische Alb / Ach- und Lonetal (Baden-Württemberg)"],
        ["Menschenform", "Homo sapiens (anatomisch modern)"],
        ["Materialien", "Mammutelfenbein, Vogelknochen, Stein"],
        ["Berühmte Funde", "Venus vom Hohle Fels, Flöten, Löwenmensch, Tierfiguren"],
        ["UNESCO", "Welterbe seit 2017"],
        ["Leitfundorte", "Hohle Fels, Vogelherd, Geißenklösterle, Hohlenstein-Stadel"],
      ],
    },
    {
      type: "p",
      text: "Die Datierungen stammen vor allem aus Radiokarbon und Schichtabfolgen in den Höhlen. „Rund 40.000 Jahre“ ist die gängige Orientierung für Schule und Quiz; in der Forschung gibt es Spannbreiten je nach Probe und Kalibration. Entscheidend bleibt: Diese Kunst entsteht **nach** der Ankunft anatomisch moderner Menschen in Mitteleuropa – und zeitlich nahe dem Ende der Neandertaler in der Region.",
    },
    {
      type: "p",
      text: "„Aurignacien“ ist der Fachbegriff für diese Kulturstufe des frühen Jungpaläolithikums. Er beschreibt Werkzeuge, Schmuck und eben auch figurative Kunst und Musikinstrumente. Für das Lernspiel reicht die Faustregel: Aurignacien = frühe Homo sapiens in Europa mit den ältesten bekannten Figuren und Flöten – und die Schwäbische Alb ist einer der dichtesten Schauplätze dafür weltweit.",
    },
    { type: "h2", id: "warum-alb", text: "Warum gerade die Schwäbische Alb?" },
    {
      type: "p",
      text: "Die Alb ist Karstlandschaft: Kalkstein, Höhlen, trockene Täler. Höhlen boten Schutz, stabile Temperaturen und – für die Archäologie – Schichten, in denen Knochen, Asche und Schnitzereien über Jahrtausende liegen blieben. Achtal und Lonetal bilden dabei eine besonders dichte Fundlandschaft. Was woanders verwittert oder überbaut wurde, blieb hier oft erhalten.",
    },
    {
      type: "p",
      text: "Die Landschaft der letzten Eiszeit war offen und steppenähnlich, mit Mammut, Ren, Pferd und Höhlenlöwe. Menschen nutzten die Täler als Routen und die Höhlen als Lager, Werkstatt und vielleicht als Orte mit besonderer Bedeutung. Die Kunstobjekte sind winzig im Vergleich zu den Höhlenmalereien Südfrankreichs oder Spaniens – aber sie sind mobil, tragbar und oft außergewöhnlich fein gearbeitet.",
    },
    {
      type: "p",
      text: "Hinzu kommt Forschungsgeschichte: Seit dem 19. und vor allem dem 20. Jahrhundert graben Teams systematisch. Entdeckungen wie die Venus vom Hohle Fels (2008) oder die Neubewertung des Löwenmenschen zeigen, dass die Region immer wieder Überraschungen liefert – nicht weil „alles schon gefunden“ wäre, sondern weil Methode, Datierung und Aufmerksamkeit wachsen. Die Alb ist also kein abgeschlossenes Kapitel, sondern ein laufendes Labor der Vorgeschichte.",
    },
    { type: "h2", id: "venus", text: "Venus vom Hohle Fels: Wie alt ist sie und was zeigt sie?" },
    {
      type: "figure",
      src: "/articles/eiszeitkunst/venus.jpg",
      alt: "Rekonstruktion der Venus vom Hohle Fels aus Mammutelfenbein mit Ringkopf",
      width: 1200,
      height: 675,
      caption: "Venus vom Hohle Fels: winzige Elfenbeinfigur mit Ringkopf – älteste bekannte Menschendarstellung.",
      credit: "Illustration · Deutsche Eroberung · nach Fund 2008, Hohle Fels",
    },
    {
      type: "p",
      text: "Die **Venus vom Hohle Fels** ist rund **40.000 Jahre** alt und gilt als **älteste bekannte Menschendarstellung**. 2008 entdeckte das Team um Nicholas Conard in der Höhle **Hohle Fels** bei Schelklingen die nur wenige Zentimeter große Frauenfigur aus Mammutelfenbein. Sie betont Brust, Bauch und Hüften stark; der Kopf ist als Ring gearbeitet – vermutlich zum Tragen als Anhänger.",
    },
    {
      type: "p",
      text: "Die Figur lag in Schichten, die dem frühen Aurignacien zugeordnet werden. Das macht sie nicht nur ikonisch, sondern chronologisch brisant: Sie rückt figurative Kunst tief an den Beginn der sapiens-Besiedlung Mitteleuropas. Frühere Debatten, ob „echte“ Kunst erst viel später komme, verlieren damit an Boden – zumindest für die Alb.",
    },
    {
      type: "p",
      text: "Was sie „bedeutete“, bleibt Interpretation: Fruchtbarkeit, Status, Mythos, Talisman – all das wird diskutiert, nichts davon ist inschriftlich belegt. Sicher ist das Handwerk: Elfenbein zu schnitzen, zu glätten und zu durchbohren verlangt Zeit, Übung und Planung. Die Figur ist kein Zufallsprodukt einer Langeweile am Lagerfeuer, sondern Ergebnis einer Tradition – und sie steht nicht allein, sondern in einer Familie von Objekten aus denselben Tälern.",
    },
    {
      type: "callout",
      text: "„Venus“ ist ein moderner Sammelbegriff für stilisierte Frauenfiguren der Eiszeit – kein antiker Name und keine Aussage über Göttinnen im heutigen Sinn.",
    },
    { type: "h2", id: "floeten", text: "Die ältesten Flöten der Welt" },
    {
      type: "figure",
      src: "/articles/eiszeitkunst/flute.jpg",
      alt: "Eiszeitflöte aus Vogelknochen mit Grifflöchern neben Feuersteinwerkzeugen",
      width: 1200,
      height: 675,
      caption: "Knochenflöte mit Grifflöchern – nach Aurignacien-Funden aus Hohle Fels und Geißenklösterle.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "In Hohle Fels, Geißenklösterle und weiteren Fundstellen kamen **Flöten** aus Schwanen- oder Geierknochen und aus Mammutelfenbein zutage. Sie besitzen Grifflöcher und sind so gebaut, dass Töne entstehen können. Damit gehören sie zu den ältesten Musikinstrumenten der Welt – und zu den stärksten Belegen dafür, dass frühe Homo sapiens nicht nur „überlebten“, sondern Kultur im engen Sinn pflegten.",
    },
    {
      type: "p",
      text: "Eine Flöte aus Knochen herzustellen ist anspruchsvoll: Knochen wählen, säubern, Löcher setzen, Kanten glätten, Länge und Tonhöhe austarieren. Elfenbein-Flöten sind noch heikler, weil das Material hart und kostbar ist. Experimentelle Archäologie zeigt: Solche Instrumente können melodische Intervalle erzeugen. Ob sie zu Ritual, Unterhaltung, Signal oder Tanz gehörten, bleibt offen.",
    },
    {
      type: "p",
      text: "Für den Geschichtsunterricht reicht die klare Pointe: **Kunst und Klang** sind auf der Alb so alt wie die ersten modernen Menschen dort. Wer nur Speerspitzen und Feuerstellen im Kopf hat, unterschätzt die Eiszeit. Musik lässt sich nicht ausgraben wie eine Speerspitze – was bleibt, ist das Instrument. Genau deshalb wiegen die Flöten so schwer in der Argumentation um „moderne“ Kultur.",
    },
    { type: "promo", slot: "mid", index: 2 },
    { type: "h2", id: "loewenmensch", text: "Löwenmensch und Tierfiguren" },
    {
      type: "figure",
      src: "/articles/eiszeitkunst/loewenmensch.jpg",
      alt: "Rekonstruktion des Löwenmenschen aus Mammutelfenbein – Mensch-Löwe-Hybridfigur",
      width: 1200,
      height: 675,
      caption: "Löwenmensch vom Hohlenstein-Stadel: Elfenbeinfigur mit Löwenkopf und menschlichem Körper.",
      credit: "Illustration · Deutsche Eroberung · nach Fund Lonetal",
    },
    {
      type: "p",
      text: "Im **Hohlenstein-Stadel** im Lonetal fand man den **Löwenmenschen** – eine Figur, die menschliche und tierische Züge verbindet (Löwe/Mensch). Sie ist aus Mammutelfenbein und gehört in denselben Zeithorizont wie die Venus. Hybridwesen deuten auf Vorstellungswelten hin, in denen Menschen und Tiere in Mythen oder Ritualen verschmelzen können. Das ist keine „naive Naturbeobachtung“, sondern symbolisches Denken.",
    },
    {
      type: "p",
      text: "Die Figur wurde über Jahrzehnte aus Hunderten Fragmenten rekonstruiert. Das zeigt auch die Forschungsarbeit hinter dem Schaustück: Eiszeitkunst ist oft Puzzlearbeit – Schichten, Bruchstücke, Geduld. Der Löwenmensch ist heute eines der bekanntesten Stücke der deutschen Vorgeschichte und ein Gegenpol zur winzigen Venus: größer, hybrider, dramatischer.",
    },
    {
      type: "p",
      text: "Am **Vogelherd** und anderswo kamen kleine **Tierfiguren** zutage: Mammut, Pferd, Höhlenlöwe, Wildschwein. Manche sind nur fingerlang, aber fein ausgearbeitet. Zusammen mit der Venus und dem Löwenmenschen bilden sie ein Ensemble: Körper, Tiere, Mischwesen – eine Bildsprache der Eiszeit, lange bevor es Malerei in dem Maße gibt, das man aus frankokantabrischen Höhlen kennt. Die Alb erzählt Kunstgeschichte vor allem als **Skulptur und Klang**, nicht als Wandbild.",
    },
    {
      type: "stats",
      items: [
        { value: "~40.000 J.", label: "Alter der Schlüsselfunde" },
        { value: "2017", label: "UNESCO-Welterbe" },
        { value: "Elfenbein", label: "Wichtigstes Material" },
      ],
    },
    { type: "h2", id: "handwerk", text: "Material, Handwerk und Zeitaufwand" },
    {
      type: "p",
      text: "Mammutelfenbein war kein Allerweltsstoff. Es setzt Jagd oder zumindest Zugang zu Kadavern und Stoßzähnen voraus, dazu Wissen um Trocknen, Spalten und Schnitzen. Jeder Schnitt ist irreversibel; Fehler kosten Material und Stunden. Wer solche Objekte herstellt, arbeitet in einer Tradition – Lehrlinge, Vorbilder, wiederholte Motive.",
    },
    {
      type: "p",
      text: "Vogelknochen für Flöten verlangen ebenfalls Auswahl: Wandstärke, Länge, Stabilität. Steinwerkzeuge müssen scharf und kontrolliert geführt werden. Die Eiszeitkunst der Alb ist deshalb auch eine Geschichte der **Technik**: nicht Maschinen, sondern Präzision mit der Hand. Das verbindet sie mit späteren Epochen – vom Bronzeguss bis zur Buchmalerei – und macht sie im Lernspiel anschlussfähig.",
    },
    {
      type: "p",
      text: "Gleichzeitig war der Alltag mobil. Kleine Figuren und Flöten passen in Beutel und an Schnüre. Das unterscheidet sie von fest installierter Höhlenmalerei: Sie können wandern, getauscht, verschenkt oder als Besitz markiert werden. Ob das so geschah, wissen wir nicht – aber die Form legt Mobilität nahe.",
    },
    { type: "h2", id: "sapiens", text: "Homo sapiens – nicht Neandertaler" },
    {
      type: "p",
      text: "Ein häufiger Irrtum: Weil Neandertaler in Europa lebten, müsse die Eiszeitkunst „von ihnen“ stammen. Die Datierung und der kulturelle Kontext sprechen klar für **anatomisch moderne Menschen**. Neandertaler hatten eigene Werkzeuge und komplexes Verhalten – aber die figurative Kunst und die Flöten der Alb gehören in die Welt der frühen sapiens-Gruppen des Aurignacien.",
    },
    {
      type: "p",
      text: "Das heißt nicht, Neandertaler seien „kunstlos“ gewesen. Die Forschung diskutiert Schmuck, Pigmente und symbolisches Verhalten auch bei ihnen. Für die konkreten Meisterwerke der Schwäbischen Alb – Venus, Löwenmensch, Aurignacien-Flöten – gilt jedoch die klare Zuordnung zu Homo sapiens. Wer das im Quiz verwechselt, verwechselt zwei Kapitel der Vorgeschichte.",
    },
    {
      type: "p",
      text: "Deshalb steht dieser Artikel im Lexikon als Vertiefung unter dem [Neandertaler-Beitrag](/spiel/epoche/epoche-00/artikel/neandertaler): erst die Schwesterlinie verstehen, dann den Kontrast. Zeitlich überlappen sich die Endphase der Neandertaler und die Ankunft der sapiens-Gruppen – kulturell sind die Leitfunde der Alb dem sapiens-Kapitel zugeordnet.",
    },
    {
      type: "table",
      caption: "Zwei Kapitel der Vorgeschichte – klar getrennt",
      headers: ["Thema", "Neandertaler", "Eiszeitkunst (Alb)"],
      rows: [
        ["Menschenform", "Homo neanderthalensis", "Homo sapiens"],
        ["Zeitlicher Fokus", "bis ca. 40.000 v. h.", "ca. 43.000–35.000 v. h."],
        ["Leitfunde", "Knochen, Moustérien-Werkzeuge", "Figuren, Flöten"],
        ["Botschaft", "Anpassung, Jagd, Gene in uns", "Kunst, Musik, Symbolik"],
      ],
    },
    { type: "h2", id: "vergleich", text: "Alb-Skulptur und Höhlenmalerei anderswo" },
    {
      type: "p",
      text: "Wenn Menschen „Eiszeitkunst“ hören, denken viele zuerst an Lascaux oder Altamira – große Wandbilder von Tieren. Die Schwäbische Alb erzählt eine andere Geschichte: kleine, dreidimensionale Objekte und Instrumente. Beides ist Kunst der tiefen Zeit, aber mit anderer Technik und anderer Präsenz im Raum.",
    },
    {
      type: "p",
      text: "Der Vergleich hilft gegen falsche Ranglisten. Es geht nicht darum, ob die Alb „besser“ oder „früher als alles“ ist in jedem Detail – Datierungen und Funddichte ändern sich mit neuen Grabungen. Es geht darum, dass Mitteleuropa einen eigenen, herausragenden Beitrag hat: Elfenbeinfiguren und Flöten von Weltrang, eingebettet in eine dichte Höhlenlandschaft.",
    },
    { type: "h2", id: "unesco", text: "UNESCO-Welterbe seit 2017" },
    {
      type: "p",
      text: "2017 nahm die UNESCO die **„Höhlen und Eiszeitkunst der Schwäbischen Alb“** in die Welterbeliste auf. Geschützt und gewürdigt werden nicht nur einzelne Objekte in Museen, sondern die Verbindung von Landschaft, Fundstellen und herausragender kultureller Bedeutung. Das Welterbe macht sichtbar: Globale Menschheitsgeschichte hat einen Schauplatz in Baden-Württemberg.",
    },
    {
      type: "p",
      text: "Für Besucherinnen und Besucher heißt das: Museen wie das Urgeschichtliche Museum Blaubeuren (mit Bezug zum Hohle Fels), das Museum Ulm oder Ausstellungen zu Vogelherd und Lonetal übersetzen Forschung in Anschauung. Originalfiguren sind empfindlich; oft sieht man hochwertige Repliken und die Fundorte in der Landschaft. UNESCO-Status verpflichtet auch zu Schutz, Vermittlung und nachhaltigem Tourismus.",
    },
    {
      type: "p",
      text: "Im Lernspiel ist der UNESCO-Hinweis eine Quiz-fähige Jahreszahl – und zugleich eine Einladung, Vorgeschichte nicht nur als abstrakte Jahrmillionen zu denken, sondern als Orte, die man heute besuchen und schützen kann.",
    },
    { type: "h2", id: "alltag", text: "Was die Kunst über den Alltag verrät" },
    {
      type: "p",
      text: "Kunst braucht Überschuss: Zeit, Material, Können. Wer Mammutelfenbein schnitzt, muss Jagd oder Austausch organisieren. Wer Flöten baut, investiert Stunden, die nicht direkt Kalorien bringen. Das spricht für soziale Netze, Lernen über Generationen und vielleicht für Spezialisierung – jemanden, der „gut schnitzt“ oder „gut spielt“.",
    },
    {
      type: "p",
      text: "Gleichzeitig war das Leben hart: Kälte, Hunger, Risiken. Die Eiszeitkunst widerspricht dem nicht; sie ergänzt es. Menschen unter Druck können trotzdem singen, schnitzen, erzählen. Genau diese Spannung macht die Funde so stark für den Geschichtsunterricht – und für ein Lernspiel, das Vorgeschichte nicht auf „nur Speere“ reduziert.",
    },
    {
      type: "p",
      text: "Was wir nicht wissen, gehört dazu: Namen, Sprachen, konkrete Rituale, Geschlechterrollen hinter den Figuren. Archäologie liefert Objekte und Kontexte, keine Tagebücher. Gute Vermittlung hält diese Lücke offen, statt sie mit Fantasie zuzukleben – und bleibt trotzdem faszinierend, weil das Vorhandene schon genug erzählt.",
    },
    {
      type: "callout",
      text: "Nach der Eiszeitkunst folgt auf der Alb und in Mitteleuropa viel später der große Umbruch zum Ackerbau – im Lexikon: [Bandkeramiker](/spiel/epoche/epoche-00/artikel/bandkeramik).",
    },
    { type: "h2", id: "zeitleiste", text: "Zeitleiste" },
    {
      type: "timeline",
      items: [
        { year: "ca. 43.000–40.000 v. h.", text: "Aurignacien in Mitteleuropa; frühe sapiens-Gruppen auf der Alb." },
        { year: "ca. 40.000 v. h.", text: "Figuren und Flöten in Hohle Fels, Vogelherd, Geißenklösterle, Hohlenstein-Stadel." },
        { year: "1861 ff.", text: "Frühe Grabungen und Fundmeldungen in der Region; Forschung wächst über Jahrzehnte." },
        { year: "2008", text: "Entdeckung der Venus vom Hohle Fels." },
        { year: "2017", text: "UNESCO-Welterbe „Höhlen und Eiszeitkunst der Schwäbischen Alb“." },
      ],
    },
    { type: "h2", id: "fazit", text: "Fazit: Die Alb als frühe Kulturlandschaft" },
    {
      type: "p",
      text: "Die Eiszeitkunst der Schwäbischen Alb ist der Beweis, dass Mitteleuropa nicht erst mit Kelten, Römern oder mittelalterlichen Burgen „Kultur“ bekommt. Schon vor 40.000 Jahren gab es hier Menschen, die Figuren schnitzten, Flöten bauten und Vorstellungen in Elfenbein bannten. Venus, Löwenmensch und die Instrumente sind keine Kuriositäten – sie sind Startpunkte der erzählbaren Menschheitsgeschichte in Deutschland.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – die Kunst gehört zu Homo sapiens, nicht zu Neandertalern. Zweitens – Musik und figurative Darstellung sind hier so alt wie die Besiedlung durch moderne Menschen. Drittens – UNESCO-Welterbe heißt: Diese Funde zählen weltweit. Wer Saison 00 erobert, sollte sie kennen.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? Folge 1 fragt unter anderem nach der Venus vom Hohle Fels und der Region der ältesten Eiszeitkunst – optional nach dem Lesen dieses Artikels und des [Neandertaler-Beitrags](/spiel/epoche/epoche-00/artikel/neandertaler).",
    },
  ],
  faq: [
    {
      q: "Was ist die Venus vom Hohle Fels?",
      a: "Die Venus vom Hohle Fels ist eine kleine Frauenfigur aus Mammutelfenbein, 2008 im Hohle Fels bei Schelklingen entdeckt. Das Team um Nicholas Conard fand sie in früh-aurignacien Schichten. Sie ist rund 40.000 Jahre alt und gilt als älteste bekannte Menschendarstellung. Brust, Bauch und Hüften sind stark betont; der Kopf ist als Ring gearbeitet – vermutlich zum Tragen.",
    },
    {
      q: "Wer hat die Eiszeitkunst geschaffen?",
      a: "Anatomisch moderne Menschen (Homo sapiens) des Aurignacien – nicht Neandertaler. Datierung und Fundkontext sprechen für frühe sapiens-Gruppen auf der Schwäbischen Alb. Die Kunst entsteht nach der Ankunft moderner Menschen in Mitteleuropa, nahe dem Ende der Neandertaler in der Region. Der Kontrast zum [Neandertaler-Artikel](/spiel/epoche/epoche-00/artikel/neandertaler) gehört zur Vermittlung.",
    },
    {
      q: "Warum sind die Funde UNESCO-Welterbe?",
      a: "Weil die Höhlen und Objekte von außergewöhnlichem universellem Wert für die Menschheitsgeschichte sind. Die UNESCO nahm die „Höhlen und Eiszeitkunst der Schwäbischen Alb“ 2017 auf. Geschützt werden Landschaft, Fundstellen und die Verbindung von Kunst und Ort – nicht nur Museenstücke. Die Alb ist einer der dichtesten Schauplätze früher figurativer Kunst weltweit.",
    },
    {
      q: "Gab es schon Musik in der Eiszeit?",
      a: "Ja. Flöten aus Vogelknochen und Elfenbein mit Grifflöchern belegen Musikinstrumente vor rund 40.000 Jahren – unter anderem aus Hohle Fels und Geißenklösterle. Sie gehören zu den ältesten bekannten Instrumenten und zeigen, dass Klang zur Kultur der Alb-Sapiens gehörte. Experimentelle Archäologie erzeugt daraus melodische Intervalle.",
    },
    {
      q: "Wo kann man die Venus vom Hohle Fels und den Löwenmenschen sehen?",
      a: "Die Venus vom Hohle Fels wird vor allem im Urgeschichtlichen Museum Blaubeuren vermittelt; der Löwenmensch gehört zum Museum Ulm und Lonetal-Kontext. Am Vogelherd und anderswo werden kleine Tierfiguren gezeigt. Originale sind empfindlich; oft sieht man hochwertige Repliken und Ausstellungen zu den Fundorten in Ach- und Lonetal.",
    },
    {
      q: "Was ist der Löwenmensch?",
      a: "Der Löwenmensch ist eine Elfenbeinfigur aus dem Hohlenstein-Stadel im Lonetal. Er verbindet menschliche und löwenartige Züge und ist rund 40.000 Jahre alt. Über Jahrzehnte rekonstruierten Forscher die Figur aus Hunderten Fragmenten. Zusammen mit der Venus gehört er zu den Schlüsselstücken der schwäbischen Eiszeitkunst.",
    },
    {
      q: "Welche Höhlen gehören zum UNESCO-Welterbe?",
      a: "Zum Welterbe „Höhlen und Eiszeitkunst der Schwäbischen Alb“ gehören sechs Höhlen: im Achtal Hohle Fels, Geißenklösterle und Sirgenstein; im Lonetal Vogelherd, Hohlenstein-Stadel und Bockstein. Karsthöhlen bewahrten Schichten mit Schnitzereien und Instrumenten. Die Liste folgt der UNESCO-Aufnahme von 2017 und verbindet Landschaft mit Kulturgut.",
    },
  ],
  sources: [
    "UNESCO: Caves and Ice Age Art in the Swabian Jura (Welterbe seit 2017)",
    "Universität Tübingen / Nicholas J. Conard: Grabungen Hohle Fels und Publikationen zur Venus",
    "Urgeschichtliches Museum Blaubeuren",
    "Museum Ulm / Funde Lonetal und Vogelherd",
    "Conard, N.: Die Eiszeitkunst der Schwäbischen Alb (Überblicksdarstellungen)",
    "Landesamt für Denkmalpflege Baden-Württemberg: Fundstellen Ach- und Lonetal",
  ],
  questions: [
    q("Woraus besteht die „Venus vom Hohle Fels“?", ["Bronze", "Ton", "Mammutelfenbein", "Holz"], 2, "Die rund 40.000 Jahre alte Figur ist aus Mammutelfenbein geschnitzt."),
    q("In welcher Region liegen die Höhlen mit der ältesten Eiszeitkunst?", ["Harz", "Schwäbische Alb", "Eifel", "Erzgebirge"], 1, "Seit 2017 UNESCO-Welterbe."),
    q("Wer schuf die figurative Eiszeitkunst der Alb?", ["Neandertaler", "Homo sapiens (Aurignacien)", "Bandkeramiker", "Römer"], 1, "Datierung und Kontext sprechen für anatomisch moderne Menschen."),
    q("Wann wurde die Venus vom Hohle Fels entdeckt?", ["1856", "1999", "2008", "2017"], 2, "Grabungsteam um Nicholas Conard."),
    q("Woraus bestehen die ältesten Flöten der Alb oft?", ["Bronze", "Vogelknochen oder Mammutelfenbein", "Glas", "Ton"], 1, "Mit Grifflöchern – Belege für Musikinstrumente."),
    q("Was ist der Löwenmensch?", ["Ein römischer Gott", "Eine Elfenbeinfigur Mensch/Löwe aus dem Hohlenstein-Stadel", "Ein Bandkeramik-Gefäß", "Ein Oppidum"], 1, "Schlüsselstück der schwäbischen Eiszeitkunst."),
    q("Seit wann sind die Höhlen und Eiszeitkunst UNESCO-Welterbe?", ["1856", "2008", "2013", "2017"], 3, "„Höhlen und Eiszeitkunst der Schwäbischen Alb“."),
    q("Zu welcher Kulturstufe gehört die Alb-Kunst grob?", ["Moustérien", "Aurignacien", "Latène", "Völkerwanderung"], 1, "Frühes Jungpaläolithikum / frühe sapiens in Europa."),
  ],
  body: [
    "In Höhlen wie dem Hohle Fels fanden Archäologen Figuren und Flöten aus Mammutelfenbein und Vogelknochen, rund 40.000 Jahre alt. Die „Venus vom Hohle Fels“ (2008 entdeckt) gilt als älteste bekannte Menschendarstellung.",
    "Seit 2017 sind die Höhlen UNESCO-Welterbe. Die Kunst stammt von anatomisch modernen Menschen – ein Kontrast zur Neandertaler-Zeit.",
  ],
};
