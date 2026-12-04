import { q } from "@/data/helpers";

/** SEO long-form article: Limes (Saison 00 / Folge 4) */
export const ARTICLE_LIMES = {
  id: "limes",
  episode: "e00-4",
  parent: null,
  title: "Der Limes",
  headline: "Limes: 550 km Grenze zwischen Rhein und Donau",
  summary:
    "Der Obergermanisch-Raetische Limes war kontrollierte Grenze mit Wachtürmen, Palisaden und Kastellen wie der Saalburg – kein undurchdringlicher Wall. Um 260 n. Chr. Limesfall; seit 2005 UNESCO-Welterbe.",
  seo: {
    title: "Limes: Roms Grenze in Deutschland | Deutsche Eroberung",
    description:
      "Was war der Limes, wie lang war er und warum fiel er um 260 n. Chr.? Wachtürme, Kastelle, Saalburg und wo man den Limes heute noch sieht.",
    image: "/articles/limes/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-04T12:00:00+02:00",
  },
  answer: {
    heading: "Was war der Limes?",
    text:
      "Der Obergermanisch-Raetische Limes war ein römischer Grenzwall von rund 550 Kilometern zwischen Rhein und Donau, mit Wachtürmen, Palisade oder Wall und etwa 120 Kastellen. Er steuerte Verkehr und Kontrolle, statt alles abzuriegeln. Lateinisch heißt „limes“ Grenzweg; um 260 n. Chr. gaben die Römer ihn auf, seit 2005 ist er UNESCO-Welterbe.",
  },
  takeaways: [
    "Der Obergermanisch-Raetische Limes verlief rund 550 Kilometer zwischen Rhein und Donau.",
    "Er bestand aus Wachtürmen, Palisaden/Wall und etwa 120 Kastellen – u. a. der Saalburg im Taunus.",
    "Er war weniger eine undurchdringliche Mauer als eine kontrollierte Grenze für Handel und Verkehr.",
    "Um 260 n. Chr. gaben die Römer das Gebiet jenseits von Rhein und Donau auf („Limesfall“).",
    "Seit 2005 ist der Limes UNESCO-Welterbe.",
  ],
  glossary: [
    { term: "Obergermanisch-Raetischer Limes", text: "Römische Landgrenze zwischen Rhein und Donau; Kernobjekt dieses Artikels." },
    { term: "Kastell", text: "Befestigtes Militärlager; am Limes u. a. die rekonstruierte Saalburg." },
    { term: "Limesfall", text: "Aufgabe der Gebiete jenseits von Rhein und Donau um 260 n. Chr." },
    { term: "Saalburg", text: "Rekonstruiertes Kastell im Taunus; um 1900 auf Wunsch Wilhelms II. wiederaufgebaut." },
  ],
  promo: {
    products: ["chronistin-tee", "banner-poster", "lexikon-tote", "feldzug-cap"],
  },
  blocks: [
    {
      type: "video",
      src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F4537705246470056%2F&show_text=false&width=267&t=0",
      href: "https://www.facebook.com/reel/4537705246470056/",
      width: 267,
      height: 476,
      title: "Der Limes",
      caption: "90 Sekunden Einstieg: 550 km Grenze, Saalburg und UNESCO-Welterbe.",
      credit: "Facebook Reel · Deutsche Eroberung",
    },
    {
      type: "figure",
      src: "/articles/limes/hero.jpg",
      alt: "Illustration eines roemischen Limes mit Wachtturm und Palisade",
      width: 1200,
      height: 675,
      caption: "Illustration: Kontrolle statt undurchdringlicher Mauer – der Limes als Grenzsystem.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach der [Varusschlacht](/spiel/epoche/epoche-00/artikel/varusschlacht) bleibt der Rhein die große Linie römischer Macht. Zwischen **Rhein und Donau** entsteht später eine Landgrenze: der **Obergermanisch-Raetische Limes**. Rund **550 Kilometer** lang, mit Wachtürmen, Palisaden oder Wall und etwa **120 Kastellen** – darunter die bekannte **Saalburg** im Taunus.",
    },
    {
      type: "p",
      text: "Dieser Artikel gehört zu Folge 4 der [Saison Vorgeschichte & Germanen](/spiel/epoche/epoche-00). Er erklärt, was der Limes war (und was nicht), wie Alltag und Handel funktionierten, warum um **260 n. Chr.** der „Limesfall“ kam und warum seit **2005** UNESCO-Welterbe gilt. Für Schule und Quiz: Länge, Funktion, Saalburg, Limesfall, UNESCO-Jahr.",
    },
    {
      type: "p",
      text: "Wichtig gegen Klischees: Der Limes war **keine chinesische Mauer** Mitteleuropas. Er steuerte Übergänge, markierte Reichsgebiet und organisierte Militär – Menschen, Waren und Nachrichten gingen trotzdem hindurch.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Obergermanisch-Raetischer Limes" },
    {
      type: "table",
      caption: "Limes auf einen Blick",
      headers: ["Merkmal", "Angabe"],
      rows: [
        ["Name", "Obergermanisch-Raetischer Limes"],
        ["Länge", "ca. 550 km"],
        ["Verlauf", "zwischen Rhein und Donau"],
        ["Elemente", "Wachtürme, Palisade/Wall, Kastelle"],
        ["Beispielkastell", "Saalburg (Taunus)"],
        ["Limesfall", "um 260 n. Chr."],
        ["UNESCO", "seit 2005"],
      ],
    },
    {
      type: "p",
      text: "„Limes“ meint im Lateinischen ursprünglich einen Weg oder eine Grenzlinie. In der populären Sprache steht der Begriff oft für die gesamte römische Grenze in Germanien. Hier meinen wir den **Landlimes** zwischen den beiden Flüssen – ergänzend zu Rhein- und Donau-Grenzen.",
    },
    {
      type: "p",
      text: "Datierungen und Ausbauphasen ziehen sich über das 1. und 2. Jahrhundert n. Chr. Für den Unterricht reicht: Nach der Zäsur von 9 n. Chr. konsolidiert Rom; der Limes ist das sichtbare Ergebnis einer langfristigen Grenzpolitik, nicht einer einzelnen Bauaktion.",
    },
    { type: "h2", id: "funktion", text: "Warum bauten die Römer den Limes?" },
    {
      type: "p",
      text: "Der Limes war **kontrollierte Grenze**: Wer passierte, konnte beobachtet, besteuert oder abgewiesen werden. Wachtürme sicherten Sichtverbindungen; Kastelle lagerten Truppen; Palisaden und Gräben erschwerten unkontrolliertes Überschreiten. Gleichzeitig blieb der Grenzraum wirtschaftlich lebendig.",
    },
    {
      type: "p",
      text: "Handel mit germanischen Gruppen jenseits der Linie war Alltag – Wein, Metall, Keramik, Rohstoffe, Menschen. Diplomatie, Hilfstruppen und Konflikte existierten nebeneinander. Wer nur „Mauer gegen Barbaren“ denkt, verpasst die Verflechtung, die schon der [Germanen-Artikel](/spiel/epoche/epoche-00/artikel/germanen) betont.",
    },
    {
      type: "callout",
      text: "Merksatz: Der Limes filtert und markiert – er ist kein undurchdringlicher Wall.",
    },
    {
      type: "p",
      text: "Militärisch sicherte er Provinzen und Nachschubwege. Symbolisch zeigte er: Hier beginnt römisches Ordnungsdenken. Beides gehört zur Erklärung – Technik und Politik.",
    },
    { type: "h2", id: "bau", text: "Wachtürme, Palisaden, Kastelle" },
    {
      type: "p",
      text: "Typische Elemente: hölzerne oder steinerne **Wachtürme**, **Palisaden** bzw. später Wall und Graben, und **Kastelle** in Abständen. Die genaue Bauweise variiert je nach Abschnitt und Phase. Manche Strecken wirken heute nur noch als Geländekante oder Museumslandschaft.",
    },
    {
      type: "p",
      text: "Soldaten am Limes kamen aus dem ganzen Reich. Sie bauten, patrouillierten, handelten und lebten oft jahrzehntelang in denselben Garnisonen. Hinter der Grenze entstanden Zivilsiedlungen (vici) – Bäder, Handwerk, Familien. Grenze heißt also auch: Alltag.",
    },
    {
      type: "p",
      text: "Archäologie rekonstruiert Wege, Türme und Fundhorizonte. Ohne Grabungen und Luftbild wären viele Abschnitte unsichtbar. Genau deshalb ist der UNESCO-Status auch ein Schutzauftrag für Bodendenkmale.",
    },
    { type: "h2", id: "saalburg", text: "Die Saalburg im Taunus" },
    {
      type: "figure",
      src: "/articles/limes/saalburg.jpg",
      alt: "Illustration des rekonstruierten Kastells Saalburg",
      width: 1200,
      height: 675,
      caption: "Illustration: Saalburg – das bekannteste Limes-Kastell für Besucherinnen und Besucher.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die **Saalburg** ist das prominenteste Beispiel: ein Kastell im Taunus, das um **1900** auf Wunsch **Wilhelms II.** rekonstruiert wurde. Heute Museum und Lernort – mit dem Hinweis, dass Rekonstruktion Interpretation ist, kein Originalfoto aus dem 2. Jahrhundert.",
    },
    {
      type: "p",
      text: "Für Quiz und Schulausflug bleibt die Saalburg der Merkanker: Kastell am Limes, Taunus, Rekonstruktion. Andere Kastelle und Wachtürme entlang der Strecke ergänzen das Bild, sind aber weniger ikonisch.",
    },
    {
      type: "p",
      text: "Wer vor Ort geht, sieht Mauern, Tore, Innenhöfe – und Museen, die Funde und Alltag erklären. Das verbindet Folge 4 (Grenze) mit Folge 5 (Städte an Rhein und Donau): Militär und Zivilgesellschaft gehören zusammen.",
    },
    { type: "h2", id: "limesfall", text: "Limesfall um 260 n. Chr." },
    {
      type: "p",
      text: "Um **260 n. Chr.** geben die Römer das Gebiet **jenseits von Rhein und Donau** auf – der sogenannte **Limesfall**. Ursachen sind komplex: äußerer Druck, innere Krisen des Reiches im 3. Jahrhundert, militärische Überdehnung. Für das Lernspiel reicht der Orientierungswert und der Begriff.",
    },
    {
      type: "p",
      text: "„Fall“ meint nicht, dass an einem Tag alle Türme umkippen. Es meint den strategischen Rückzug auf die Flussgrenzen und die Aufgabe der Vorfeldkontrolle. Danach bleibt Rom an Rhein und Donau präsent – in Städten und Kastellen diesseits der alten Linie.",
    },
    {
      type: "callout",
      text: "Quiz-Fakt: Limesfall ≈ 260 n. Chr.; Länge ≈ 550 km; UNESCO seit 2005.",
    },
    {
      type: "p",
      text: "Der Limesfall ist eine Zäsur vor der späteren [Völkerwanderung](/spiel/epoche/epoche-00/artikel/voelkerwanderung). Er zeigt: Römische Grenzen sind historisch, nicht ewig – und sie reagieren auf Ressourcen und Politik.",
    },
    { type: "h2", id: "unesco", text: "UNESCO-Welterbe seit 2005" },
    {
      type: "figure",
      src: "/articles/limes/unesco.jpg",
      alt: "Illustration zum UNESCO-Welterbe Limes seit 2005",
      width: 1200,
      height: 675,
      caption: "Illustration: 2005 – der Limes wird Welterbe.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Seit **2005** steht der Obergermanisch-Raetische Limes auf der **UNESCO-Welterbeliste**. Geschützt und vermittelt werden Landschaft, Bodendenkmale und sichtbare Reste – nicht nur ein einzelnes Museum. Die Deutsche Limeskommission und lokale Museen koordinieren Forschung und Besuch.",
    },
    {
      type: "p",
      text: "Welterbe heißt Verantwortung: Landwirtschaft, Bauvorhaben und Tourismus müssen Rücksicht nehmen. Gleichzeitig öffnet der Status Schulen und Reisenden einen klaren Zugang: Hier verlief eine der wichtigsten Grenzen des Römischen Reichs.",
    },
    {
      type: "p",
      text: "Im Lernspiel ist „2005“ eine prüfbare Jahreszahl – und eine Einladung, Grenze als Kulturlandschaft zu denken, nicht nur als Strich auf der Karte.",
    },
    { type: "h2", id: "alltag", text: "Leben an der Grenze" },
    {
      type: "p",
      text: "Soldaten, Händler, Handwerker, Familien: Der Limesraum war bevölkert. Bäder, Tempel, Keramiköfen und Straßen gehören zum Befund. Germanische und römische Welten berührten sich – manchmal feindlich, oft pragmatisch.",
    },
    {
      type: "p",
      text: "Verglichen mit der Dramatik der Varusschlacht wirkt der Limes „ruhiger“. Für Geschichte ist er genauso zentral: Er strukturiert Jahrhunderte römischer Präsenz und erklärt, warum Städte an Rhein und Donau wachsen konnten.",
    },
    {
      type: "p",
      text: "Weiterlesen in Folge 5: [Trier, Köln, Mainz, Augsburg](/spiel/epoche/epoche-00/artikel/roemerstaedte) – das zivile Gesicht derselben Epoche.",
    },
    { type: "h2", id: "zeitleiste", text: "Zeitleiste" },
    {
      type: "timeline",
      items: [
        { date: "nach 9 n. Chr.", text: "Rom konsolidiert am Rhein; langfristige Grenzpolitik statt Elbe-Provinz." },
        { date: "1.–2. Jh.", text: "Ausbau des Obergermanisch-Raetischen Limes (Phasen)." },
        { date: "um 1900", text: "Rekonstruktion der Saalburg unter Wilhelm II." },
        { date: "um 260 n. Chr.", text: "Limesfall – Aufgabe des Vorfelds jenseits von Rhein und Donau." },
        { date: "2005", text: "UNESCO-Welterbe Obergermanisch-Raetischer Limes." },
      ],
    },
    { type: "h2", id: "fazit", text: "Fazit: Kontrollierte Grenze, kein Mythos-Wall" },
    {
      type: "p",
      text: "Der Limes ist 550 km Grenzsystem, Kastelllandschaft und UNESCO-Denkmal – und die nüchterne Antwort auf die Frage, wie Rom nach der Varusschlacht den Norden organisierte: mit Kontrolle, Handel und Militär, nicht mit einer undurchdringlichen Mauer.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – 550 km zwischen Rhein und Donau. Zweitens – Saalburg als Kastell-Beispiel, Limesfall um 260. Drittens – UNESCO seit 2005. Wer Folge 4 abschließt, sollte das können.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? „Wissen beweisen“ prüft Länge, Funktion, Saalburg, Limesfall und UNESCO-Jahr.",
    },
  ],
  faq: [
    {
      q: "Wie lang war der Obergermanisch-Raetische Limes?",
      a: "Der Obergermanisch-Raetische Limes verlief rund 550 Kilometer zwischen Rhein und Donau. Dazu gehörten Wachtürme, Palisaden oder Wall und etwa 120 Kastelle. Lateinisch heißt „limes“ Grenzweg, nicht „undurchdringliche Mauer“. Die Länge macht ihn zu einer der wichtigsten Landgrenzen des Römischen Reichs in Germanien.",
    },
    {
      q: "Was ist die Saalburg?",
      a: "Die Saalburg ist ein rekonstruiertes Kastell im Taunus. Um 1900 ließ Wilhelm II. sie wiederaufbauen; heute ist sie Museum und eines der bekanntesten Limes-Denkmale. Besucher sehen Lagermauern, Tore und den Alltag an der römischen Grenze. Im Quiz ist Saalburg der Standard-Merkort für ein Limes-Kastell.",
    },
    {
      q: "Warum fiel der Limes um 260 n. Chr.?",
      a: "Um 260 n. Chr. gaben die Römer das Gebiet jenseits von Rhein und Donau auf – der sogenannte Limesfall. Forschung nennt die Krise des 3. Jahrhunderts, Alamanneneinfälle und Truppenabzug. Die Grenze zog sich auf die Flüsse zurück. Damit endete die Landgrenze als durchgehend gesicherte Linie in Germanien.",
    },
    {
      q: "Seit wann ist der Limes UNESCO-Welterbe?",
      a: "Seit 2005 steht der Obergermanisch-Raetische Limes auf der UNESCO-Welterbeliste. Geschützt werden Landschaft, Bodendenkmale und sichtbare Reste entlang der Strecke – nicht nur einzelne Kastelle. Die Deutsche Limeskommission und Museen vermitteln Forschung und Besuch. 2005 ist die Quiz-Jahreszahl für das Welterbe.",
    },
    {
      q: "War der Limes nur Militär?",
      a: "Nein. Der Limes steuerte auch Handel und Verkehr; am Grenzraum lebten Soldaten und Zivilisten. Kontrolle, Zölle und Signalwege gehörten dazu – nicht nur Kampf. Germanische Gruppen lebten diesseits und jenseits der Grenze. Deshalb war er eher kontrollierte Grenze als undurchdringliche Mauer.",
    },
    {
      q: "Wie hängt der Limes mit der Varusschlacht zusammen?",
      a: "Nach der Varusschlacht 9 n. Chr. blieb der Rhein zentral für Roms Politik. Der spätere Limes ist die Landgrenze der konsolidierten Grenzpolitik zwischen Rhein und Donau – nicht der Schauplatz von 9 n. Chr., sondern die Antwort darauf. Rom baute den Wall aus, statt Germanien als Provinz weit östlich zu halten.",
    },
    {
      q: "Warum haben die Römer den Limes gebaut?",
      a: "Die Römer bauten den Limes zur Kontrolle, Überwachung und Steuerung von Verkehr zwischen Rhein und Donau. Wachtürme und Kastelle sicherten Signale und Zoll; Handel blieb möglich. Palisaden oder Wälle markierten die Linie auf weiten Strecken. Ziel war Ordnung an der Grenze, nicht ein undurchdringlicher Wall.",
    },
    {
      q: "Wo kann man den Limes heute noch sehen?",
      a: "Am bekanntesten ist die rekonstruierte Saalburg im Taunus. Entlang der UNESCO-Strecke gibt es weitere Kastellreste, rekonstruierte Türme und Museen der Deutschen Limeskommission. Landesämter für Denkmalpflege betreuen Bodendenkmale. Die Grenze ist heute Kulturlandschaft – sichtbar in Teilstücken, nicht als durchgehende Mauer.",
    },
  ],
  sources: [
    "Deutsche Limeskommission",
    "Römerkastell Saalburg",
    "UNESCO: Frontiers of the Roman Empire (Kontext Welterbe)",
    "Landesämter für Denkmalpflege entlang der Limesstrecke",
    "Deutsche Eroberung Lexikon: Varusschlacht und Römerstädte",
  ],
  questions: [
    q("Wie lang war der Obergermanisch-Raetische Limes?", ["ca. 50 km", "ca. 550 km", "ca. 1500 km", "ca. 5000 km"], 1, "Er verlief zwischen Rhein und Donau."),
    q("Welches rekonstruierte Kastell liegt im Taunus?", ["Saalburg", "Wartburg", "Marksburg", "Hohenzollern"], 0, "Um 1900 auf Wunsch Wilhelms II. rekonstruiert."),
    q("Wann gaben die Römer das Gebiet jenseits des Limes auf?", ["um 50 n. Chr.", "um 160 n. Chr.", "um 260 n. Chr.", "um 476 n. Chr."], 2, "Man spricht vom „Limesfall“."),
    q("Seit wann ist der Limes UNESCO-Welterbe?", ["1875", "1955", "2005", "2021"], 2, "Obergermanisch-Raetischer Limes."),
    q("Was war der Limes vor allem?", ["Eine undurchdringliche Mauer", "Eine kontrollierte Grenze", "Eine Autobahn", "Ein Klosterwall"], 1, "Handel und Verkehr wurden gesteuert, nicht total gesperrt."),
    q("Zwischen welchen Flüssen verlief der Landlimes?", ["Elbe und Oder", "Rhein und Donau", "Mosel und Main", "Weser und Ems"], 1, "Obergermanisch-Raetischer Limes."),
    q("Etwa wie viele Kastelle gehörten dazu?", ["etwa 12", "etwa 120", "etwa 1200", "keine"], 1, "Orientierungswert für Schule und Quiz."),
    q("Welche Anlage ist das bekannteste Limes-Kastell für Besucher?", ["Porta Nigra", "Saalburg", "Hermannsdenkmal", "Kalkriese-Wall allein"], 1, "Taunus, rekonstruiert, Museum."),
  ],
  body: [
    "Der Obergermanisch-Raetische Limes verlief rund 550 Kilometer zwischen Rhein und Donau, mit Wachtürmen, Palisaden und etwa 120 Kastellen wie der Saalburg.",
    "Er war weniger eine undurchdringliche Mauer als eine kontrollierte Grenze für Handel und Verkehr. Um 260 n. Chr. gaben die Römer das Gebiet jenseits von Rhein und Donau auf („Limesfall“). Seit 2005 ist der Limes UNESCO-Welterbe.",
  ],
};
