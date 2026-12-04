import { q } from "@/data/helpers";

/** SEO long-form article: Roemerstaedte (Saison 00 / Folge 5) */
export const ARTICLE_ROEMERSTAEDTE = {
  id: "roemerstaedte",
  episode: "e00-5",
  parent: null,
  title: "Trier, Köln, Mainz, Augsburg",
  headline: "Römerstädte: Trier, Köln, Mainz und Augsburg",
  summary:
    "Viele der ältesten Städte Deutschlands gehen auf römische Gründungen zurück – Augusta Treverorum, die Colonia in Köln (50 n. Chr.), Mogontiacum und Augusta Vindelicum. Trier wurde im 4. Jahrhundert Kaiserresidenz.",
  seo: {
    title: "Römerstädte: Trier, Köln, Mainz, Augsburg | Deutsche Eroberung",
    description:
      "Römische Städte in Deutschland: Trier (Augusta Treverorum, Porta Nigra), Köln 50 n. Chr., Mainz (Mogontiacum), Augsburg (Augusta Vindelicum) – Leben in der Provinz erklärt.",
    image: "/articles/roemerstaedte/hero.svg",
    published: "2026-12-03",
    updated: "2026-12-04T07:12:00+02:00",
  },
  takeaways: [
    "Viele deutsche Städte gehen auf römische Gründungen zurück – darunter Trier, Köln, Mainz und Augsburg.",
    "Köln (Colonia Claudia Ara Agrippinensium) erhielt 50 n. Chr. römisches Stadtrecht.",
    "Trier (Augusta Treverorum) war im 4. Jahrhundert zeitweise Kaiserresidenz; Porta Nigra und Kaiserthermen zeugen davon.",
    "Mainz hieß Mogontiacum und war wichtiger Legionsstandort am Rhein.",
    "Augsburg (Augusta Vindelicum) war Hauptstadt der Provinz Raetien.",
  ],
  glossary: [
    { term: "Augusta Treverorum", text: "Römischer Name Triers; im 4. Jh. zeitweise Kaiserresidenz." },
    { term: "Mogontiacum", text: "Römischer Name von Mainz; Legionsstandort am Rhein." },
    { term: "Augusta Vindelicum", text: "Römischer Name Augsburgs; Hauptstadt der Provinz Raetien." },
    { term: "Porta Nigra", text: "Das „schwarze Tor“ in Trier; römisches Stadttor, um 170 n. Chr." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "video",
      src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1469705075351459%2F&show_text=false&width=267&t=0",
      href: "https://www.facebook.com/reel/1469705075351459/",
      width: 267,
      height: 476,
      title: "Römerstädte am Rhein und an der Donau",
      caption: "90 Sekunden Einstieg: Trier, Köln, Mainz und Augsburg – römische Gründungen.",
      credit: "Facebook Reel · Deutsche Eroberung",
    },
    {
      type: "figure",
      src: "/articles/roemerstaedte/hero.svg",
      alt: "Illustration einer roemischen Stadt am Rhein",
      width: 1200,
      height: 675,
      caption: "Illustration: Fora, Tore, Thermen – römisches Stadtleben an Rhein und Donau.",
      credit: "Eigenes Spielmaterial · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach Grenze und Militär kommt das zivile Gesicht Roms: **Städte**. Viele der ältesten Städte im heutigen Deutschland gehen auf römische Gründungen zurück – **Trier**, **Köln**, **Mainz**, **Augsburg**. Sie liegen an Rhein und Donau, verbinden Legionen mit Handel, Badkultur mit Verwaltung und prägen bis heute Straßenzüge und Museen.",
    },
    {
      type: "p",
      text: "Dieser Artikel gehört zu Folge 5 der [Saison Vorgeschichte & Germanen](/spiel/epoche/epoche-00). Er baut auf [Limes](/spiel/epoche/epoche-00/artikel/limes) und [Varusschlacht](/spiel/epoche/epoche-00/artikel/varusschlacht) auf und führt zur Vertiefung [321: Jüdisches Leben in Köln](/spiel/epoche/epoche-00/artikel/koeln-321). Kern für Quiz: römische Namen, Köln 50 n. Chr., Trier als Residenz, Porta Nigra, Augsburg = Augusta Vindelicum.",
    },
    {
      type: "p",
      text: "„Römerstadt“ heißt nicht Disneyland Antike. Es heißt: Forum, Thermen, Tempel, Straßenraster, Stadtrecht – und Menschen aus dem ganzen Reich. Provinzleben war bunt, hierarchisch und eng mit dem Militär verknüpft.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Vier Römerstädte" },
    {
      type: "table",
      caption: "Trier, Köln, Mainz, Augsburg",
      headers: ["Heute", "Römischer Name", "Merkpunkt"],
      rows: [
        ["Trier", "Augusta Treverorum", "Kaiserresidenz im 4. Jh.; Porta Nigra"],
        ["Köln", "Colonia Claudia Ara Agrippinensium", "Stadtrecht 50 n. Chr."],
        ["Mainz", "Mogontiacum", "Legionsstandort am Rhein"],
        ["Augsburg", "Augusta Vindelicum", "Hauptstadt Raetiens"],
      ],
    },
    {
      type: "p",
      text: "Die Liste ist eine Lernhilfe, keine vollständige Stadtkarte der Germania. Xanten, Bonn, Regensburg und andere gehören ebenfalls zur römischen Stadtgeschichte – für Folge 5 reichen die vier Leitorte.",
    },
    {
      type: "p",
      text: "Gemeinsam zeigen sie: Rom bleibt nicht nur Kastell und Limes. Es gründet urbane Zentren, die Jahrhunderte überdauern und später mittelalterliche und moderne Städte tragen.",
    },
    { type: "h2", id: "trier", text: "Trier: Augusta Treverorum" },
    {
      type: "figure",
      src: "/articles/roemerstaedte/trier.svg",
      alt: "Illustration der Porta Nigra in Trier",
      width: 1200,
      height: 675,
      caption: "Illustration: Porta Nigra – Wahrzeichen römischer Stadtbaukunst in Trier.",
      credit: "Eigenes Spielmaterial · stilisiert",
    },
    {
      type: "p",
      text: "**Trier** – **Augusta Treverorum** – zählt zu den ältesten Städten Deutschlands. Im **4. Jahrhundert** war sie zeitweise **Kaiserresidenz**, unter anderem verbunden mit **Konstantin dem Großen**. Monumente wie **Porta Nigra**, Kaiserthermen und Konstantinbasilika machen die Residenzstadt bis heute erlebbar.",
    },
    {
      type: "p",
      text: "Die Porta Nigra („schwarzes Tor“) entstand um **170 n. Chr.** als Stadttor. Später wurde sie kirchlich umgenutzt und so vor dem Abriss bewahrt – ein klassisches Beispiel dafür, wie Weiterverwendung Denkmale rettet.",
    },
    {
      type: "callout",
      text: "Quiz-Fakt: Trier = Augusta Treverorum; Porta Nigra; Kaiserresidenz im 4. Jh.",
    },
    {
      type: "p",
      text: "Für den Geschichtsunterricht ist Trier der Beleg: Provinzstädte konnten politische Zentren des gesamten Westreichs sein – nicht nur „Vororte Roms“.",
    },
    { type: "h2", id: "koeln", text: "Köln: Colonia und Stadtrecht 50 n. Chr." },
    {
      type: "p",
      text: "**Köln** geht auf die **Colonia Claudia Ara Agrippinensium** zurück und erhielt **50 n. Chr.** römisches **Stadtrecht** – benannt im Zusammenhang mit Agrippina, der Frau des Kaisers Claudius. Damit wird Köln zum festen Merkdatum der Folge.",
    },
    {
      type: "p",
      text: "Als Colonia war Köln privilegierte Stadtgemeinschaft mit römischem Recht und Selbstverwaltung. Am Rhein lag sie strategisch und wirtschaftlich günstig: Handel, Militär, Verwaltung. Museen und Stadtarchäologie zeigen Straßen, Häuser und Alltagsfunde.",
    },
    {
      type: "p",
      text: "Vertiefung: Der Erlass Konstantins von **321** belegt jüdisches Leben in Köln – ältester schriftlicher Beleg nördlich der Alpen. Details im Artikel [321: Jüdisches Leben in Köln](/spiel/epoche/epoche-00/artikel/koeln-321).",
    },
    { type: "h2", id: "mainz", text: "Mainz: Mogontiacum" },
    {
      type: "p",
      text: "**Mainz** hieß **Mogontiacum** und war ein wichtiger **Legionsstandort** am Rhein. Hier trafen Fluss, Straße und Militär zusammen. Die Stadt sicherte die Rheingrenze und versorgte Truppen – typisch für römische „Militärstädte“, die zugleich zivile Zentren wurden.",
    },
    {
      type: "p",
      text: "Archäologie und Museen (u. a. zum römischen Mainz) zeigen, wie eng Kastell und Stadt verknüpft waren. Fürs Quiz reicht: Mainz = Mogontiacum = Legionsstandort.",
    },
    {
      type: "p",
      text: "Zusammen mit Köln und Trier bildet Mainz die rheinische Achse römischer Urbanität – komplementär zum [Limes](/spiel/epoche/epoche-00/artikel/limes) im Hinterland.",
    },
    { type: "h2", id: "augsburg", text: "Augsburg: Augusta Vindelicum" },
    {
      type: "figure",
      src: "/articles/roemerstaedte/cities.svg",
      alt: "Illustration der vier Roemerstaedte Trier Koeln Mainz Augsburg",
      width: 1200,
      height: 675,
      caption: "Illustration: Vier Leitorte – Rhein und Raetien.",
      credit: "Eigenes Spielmaterial · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Augsburg** – **Augusta Vindelicum** – war Hauptstadt der Provinz **Raetien** an der Donau-Seite des Reichs. Der Name erinnert an Augustus; die Lage an wichtigen Routen machte die Stadt zum Verwaltungs- und Handelszentrum.",
    },
    {
      type: "p",
      text: "Damit spannt Folge 5 den Bogen: nicht nur Rhein, auch Donau/Raetien. Wer Augsburg mit Augusta Treverorum verwechselt, verliert Quizpunkte – deshalb die Tabelle auswendig lernen.",
    },
    {
      type: "p",
      text: "Raetien verbindet die Stadtgeschichte mit dem süddeutschen Raum, in dem zuvor schon [Kelten](/spiel/epoche/epoche-00/artikel/kelten) Zentren hatten. Römische Städte setzen auf anderen Grundlagen fort – mit Forum und Recht statt Fürstengrab allein.",
    },
    { type: "h2", id: "alltag", text: "Leben in der Provinz" },
    {
      type: "p",
      text: "In Römerstädten gab es Thermen, Theater, Tempel, Märkte und Mietwohnungen. Weinbau an Mosel und Rhein wurde gefördert. Latein, Recht und Münzen strukturierten den Alltag – neben lokalen Sprachen und Kulten.",
    },
    {
      type: "p",
      text: "Gesellschaftlich herrschte Hierarchie: Bürger, Freigelassene, Sklaven, Soldaten, Händler. Gleichzeitig war die Provinz ein Migrationsraum: Menschen aus dem Mittelmeergebiet, dem Rheinland und darüber hinaus. „Römisch“ war oft mehr Status und Kulturtechnik als Geburtsort.",
    },
    {
      type: "callout",
      text: "Merksatz: Römerstädte = Recht, Thermen, Handel, Militär – und lange Kontinuität bis heute.",
    },
    {
      type: "p",
      text: "Für Deutsche Eroberung zählt die Pointe: Die „ältesten Städte“ sind oft römische Gründungen. Das relativiert nationale Ursprungsmythen und zeigt Kontinuität über Epochen hinweg.",
    },
    { type: "h2", id: "erbe", text: "Was davon bleibt" },
    {
      type: "p",
      text: "Porta Nigra, Straßenführungen, Ortsnamen, Museen, Weinlagen: Das römische Erbe ist materiell und symbolisch. Mittelalterliche und moderne Städte bauen darauf – manchmal sichtbar, oft unter dem Pflaster.",
    },
    {
      type: "p",
      text: "UNESCO und Denkmalschutz (etwa in Trier) halten Monumente zugänglich. Stadtarchäologie korrigiert Mythen: Jede Baustelle kann Schichten freilegen. Geschichte bleibt Arbeit vor Ort.",
    },
    {
      type: "p",
      text: "Nächster Schritt in der Saison: Krise und Wandel in Folge 6 – [Völkerwanderung](/spiel/epoche/epoche-00/artikel/voelkerwanderung). Zuvor lohnt die Köln-321-Vertiefung.",
    },
    { type: "h2", id: "zeitleiste", text: "Zeitleiste" },
    {
      type: "timeline",
      items: [
        { date: "frühe Kaiserzeit", text: "Gründung und Ausbau römischer Städte an Rhein und Donau." },
        { date: "50 n. Chr.", text: "Köln erhält römisches Stadtrecht." },
        { date: "um 170 n. Chr.", text: "Porta Nigra in Trier entsteht." },
        { date: "4. Jh.", text: "Trier zeitweise Kaiserresidenz (u. a. Konstantin)." },
        { date: "321", text: "Erlass zu jüdischem Leben in Köln (Vertiefungsartikel)." },
      ],
    },
    { type: "h2", id: "fazit", text: "Fazit: Provinzstädte mit Langzeitwirkung" },
    {
      type: "p",
      text: "Trier, Köln, Mainz und Augsburg sind keine Fußnoten am Limes – sie sind das urbane Rückgrat römischer Präsenz. Wer ihre Namen und Merkdaten kann, versteht Folge 5 und sieht, warum deutsche Stadtgeschichte ohne Rom unvollständig bleibt.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – vier Leitorte mit römischen Namen. Zweitens – Köln 50 n. Chr., Trier Residenz/Porta Nigra. Drittens – Augsburg = Augusta Vindelicum, Mainz = Mogontiacum. Dann: Wissen beweisen.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? Die Fragen prüfen genau diese Stadtfakten – optional vor dem Sprung zu Köln 321 und zur Völkerwanderung.",
    },
  ],
  faq: [
    {
      q: "Welche Städte gehen auf römische Gründungen zurück?",
      a: "Unter anderem Trier, Köln, Mainz und Augsburg – Leitorte von Folge 5.",
    },
    {
      q: "Wie hieß Trier in römischer Zeit?",
      a: "Augusta Treverorum. Im 4. Jahrhundert war die Stadt zeitweise Kaiserresidenz.",
    },
    {
      q: "Wann erhielt Köln Stadtrecht?",
      a: "50 n. Chr. als Colonia Claudia Ara Agrippinensium.",
    },
    {
      q: "Was ist die Porta Nigra?",
      a: "Das römische „schwarze Tor“ in Trier, entstanden um 170 n. Chr.",
    },
    {
      q: "Wie hieß Mainz römisch?",
      a: "Mogontiacum – wichtiger Legionsstandort am Rhein.",
    },
    {
      q: "Wie hieß Augsburg römisch?",
      a: "Augusta Vindelicum, Hauptstadt der Provinz Raetien.",
    },
    {
      q: "Was kommt nach diesem Artikel?",
      a: "Vertiefung Köln 321 (jüdisches Leben) und danach Folge 6 zur Völkerwanderung.",
    },
  ],
  sources: [
    "Rheinisches Landesmuseum Trier",
    "Römisch-Germanisches Museum Köln",
    "Landesmuseen / Stadtarchäologie Mainz und Augsburg",
    "Überblicksforschung zu römischen Städten an Rhein und Donau",
    "Deutsche Eroberung Lexikon: Limes und Köln 321",
  ],
  questions: [
    q("Welche heutige Stadt hieß Mogontiacum?", ["Mainz", "Trier", "Bonn", "Regensburg"], 0, "Wichtiger Legionsstandort am Rhein."),
    q("Welche Stadt war im 4. Jahrhundert zeitweise Kaiserresidenz?", ["Köln", "Augsburg", "Trier", "Xanten"], 2, "Konstantin der Große residierte dort."),
    q("Welches berühmte römische Stadttor steht in Trier?", ["Brandenburger Tor", "Porta Nigra", "Holstentor", "Porta Praetoria"], 1, "Das „schwarze Tor“ entstand um 170 n. Chr."),
    q("Wann erhielt Köln römisches Stadtrecht?", ["15 v. Chr.", "50 n. Chr.", "212 n. Chr.", "310 n. Chr."], 1, "Colonia Claudia Ara Agrippinensium."),
    q("Wie hieß Augsburg in römischer Zeit?", ["Augusta Treverorum", "Augusta Vindelicum", "Castra Regina", "Colonia Ulpia"], 1, "Hauptstadt der Provinz Raetien."),
    q("Wie hieß Trier römisch?", ["Mogontiacum", "Augusta Treverorum", "Aquae Granni", "Colonia Agrippina allein"], 1, "Augusta Treverorum."),
    q("Welches Getränk brachten die Römer verstärkt an Mosel und Rhein?", ["Bier", "Wein", "Kaffee", "Met"], 1, "Römer förderten den Weinbau an der Mosel."),
    q("Was verbindet Trier, Köln, Mainz und Augsburg?", ["Nur mittelalterliche Gründungen", "Römische Stadtgeschichte an Rhein/Donau", "Nur keltische Oppida", "Nur hansische Kontore"], 1, "Leitorte von Folge 5."),
  ],
  body: [
    "Viele deutsche Städte gehen auf römische Gründungen zurück: Augusta Treverorum (Trier), Mogontiacum (Mainz), Augusta Vindelicum (Augsburg) und die Colonia Claudia Ara Agrippinensium (Köln), die 50 n. Chr. Stadtrecht erhielt.",
    "Trier war im 4. Jahrhundert zeitweise Kaiserresidenz, u. a. Konstantins des Großen. Porta Nigra, Kaiserthermen und Konstantinbasilika zeugen davon.",
  ],
};
