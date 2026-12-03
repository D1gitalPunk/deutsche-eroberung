import { q } from "@/data/helpers";

/** SEO long-form article: Neandertaler (Saison 00 / Folge 1) */
export const ARTICLE_NEANDERTALER = {
  id: "neandertaler",
  episode: "e00-1",
  parent: null,
  title: "Neandertaler und frühe Menschen",
  headline: "Neandertaler: Wer sie waren, wie sie lebten und warum sie verschwanden",
  summary:
    "Steckbrief, Fundgeschichte, Lebensweise und Aussterben – und warum ein Teil ihrer Gene in uns weiterlebt. Mit Quellen und Quiz-Anschluss an Saison 00.",
  seo: {
    title: "Neandertaler: Steckbrief, Lebensweise & Aussterben | Deutsche Eroberung",
    description:
      "Wer waren die Neandertaler? Steckbrief, Fundort Neandertal 1856, Unterschied zu Homo sapiens, Aussterben und Neandertaler-Gene – quellenbasiert erklärt.",
    image: "/articles/neandertaler/hero.svg",
    published: "2026-12-03",
    updated: "2026-12-03",
  },
  takeaways: [
    "Neandertaler (Homo neanderthalensis) lebten rund 400.000 bis etwa 40.000 Jahre vor heute in Europa und Westasien.",
    "Der namengebende Fund stammt von 1856 aus dem Neandertal bei Mettmann (nahe Düsseldorf).",
    "Sie jagten Großwild, fertigten Steinwerkzeuge (Moustérien) und bestatteten Tote – sie waren keine „primitiven Wilden“.",
    "Ihr Verschwinden war kein plötzliches Aussterben-Ereignis; Klima, Demografie und Kontakt mit Homo sapiens spielen eine Rolle.",
    "Viele Menschen außerhalb Afrikas tragen heute 1–2 % Neandertaler-DNA.",
  ],
  glossary: [
    { term: "Homo neanderthalensis", text: "Wissenschaftlicher Name der Neandertaler – eine eigene Menschenart bzw. Unterart der Gattung Homo." },
    { term: "Moustérien", text: "Steinzeit-Kulturstufe, die eng mit Neandertalern verbunden ist: Abschläge, Schaber, Spitzen aus Feuerstein." },
    { term: "Homo heidelbergensis", text: "Frühe Menschenform; der Unterkiefer von Mauer bei Heidelberg (~600.000 Jahre) gilt als Typusexemplar." },
    { term: "Introgression", text: "Genfluss zwischen Populationen – hier: Vermischung von Neandertalern und anatomisch modernen Menschen." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/neandertaler/hero.svg",
      alt: "Illustration eines Neandertalers in einer steinzeitlichen Landschaft mit Speer",
      width: 1200,
      height: 675,
      caption: "Illustration: Neandertaler als Jäger in einer mitteleuropäischen Eiszeitlandschaft.",
      credit: "Eigenes Spielmaterial · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Im Sommer **1856** stießen Steinbrucharbeiter im Neandertal bei Mettmann auf Knochen in einer kleinen Höhle. Was sie für die Überreste eines „kranken“ Menschen oder gar eines Höhlenbären hielten, wurde bald zum Typusfund einer ganzen Menschenform: dem **Neandertaler**. Seither steht der Name für mehr als ein Skelett – für eine Art, die über hunderttausende Jahre Europa und Teile Westasiens besiedelte, bevor sie vor etwa 40.000 Jahren aus der archäologischen Überlieferung verschwindet.",
    },
    {
      type: "p",
      text: "Lange galt der Neandertaler als grober Vorläufer des modernen Menschen – stoßend, dumpf, zum Aussterben verurteilt. Diese Karikatur hält sich in Comics und Werbeslogans, hat mit der Forschung aber wenig zu tun. Heute zeichnen Archäologie, Anthropologie und Genetik ein anderes Bild: einer anpassungsfähigen Menschenform mit eigenen Werkzeugtraditionen, Jagdstrategien und Sozialverhalten – und mit einem genetischen Erbe, das in vielen von uns weiterlebt.",
    },
    {
      type: "p",
      text: "Dieser Artikel fasst zusammen, was wir heute über Steckbrief, Lebensweise, Fundgeschichte und Aussterben wissen. Er gehört zur [Saison Vorgeschichte & Germanen](/spiel/epoche/epoche-00) und bereitet auf das Level „Jäger, Sammler, erste Bauern“ vor. Wo Zahlen und Deutungen umstritten sind, sagen wir das klar – Geschichte der tiefen Zeit ist selten ein fertiges Puzzle.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Die wichtigsten Fakten" },
    {
      type: "table",
      caption: "Neandertaler auf einen Blick",
      headers: ["Merkmal", "Angabe"],
      rows: [
        ["Wissenschaftlicher Name", "Homo neanderthalensis"],
        ["Zeitraum", "ca. 400.000 – ca. 40.000 Jahre vor heute"],
        ["Verbreitung", "Europa, Naher Osten, Teile Zentralasiens"],
        ["Körperbau", "kräftig, kürzere Gliedmaßen, ausgeprägte Überaugenwülste"],
        ["Gehirnvolumen", "oft vergleichbar oder größer als bei Homo sapiens"],
        ["Kulturtechnik", "Moustérien-Steinwerkzeuge, Speere, Feuer"],
        ["Namengebender Fund", "Neandertal bei Mettmann, 1856"],
      ],
    },
    {
      type: "p",
      text: "Neandertaler waren an kühle Klimaphasen angepasst: breite Nasen, muskulöse Körper und ein Lebensstil, der Jagd und Mobilität verband. Sie waren keine „Vorstufen“ zu uns im Sinne einer geraden Leiter – sondern eine **Schwesterlinie**, die zeitweise parallel zu anatomisch modernen Menschen existierte. Genau diese Parallelität macht die Geschichte spannend: Zwei Menschenformen teilten sich zeitweise denselben Kontinent.",
    },
    {
      type: "p",
      text: "Die Datierungen schwanken je nach Fundort und Methode. „Klassische“ Neandertaler des Jungpleistozäns sind am besten belegt; frühere Populationen mit neandertalerartigen Merkmalen reichen weiter zurück. Für den Schul- und Quizkontext reicht der Rahmen **rund 400.000 bis etwa 40.000 Jahre vor heute** – mit dem Hinweis, dass die Forschung Detailgrenzen weiter verschiebt.",
    },
    { type: "h2", id: "vorlaeufer", text: "Vor dem Neandertaler: Mauer und Schöningen" },
    {
      type: "p",
      text: "Lange bevor der Neandertaler seinen Namen bekam, lebten in Mitteleuropa frühe Menschenformen. Der **Unterkiefer von Mauer** bei Heidelberg – Typusexemplar von Homo heidelbergensis – ist rund **600.000 Jahre** alt und zählt zu den ältesten Menschenfunden Europas. Er zeigt: Die Region war schon im Mittelpleistozän besiedelt. Ob Homo heidelbergensis direkt zu Neandertalern „führt“, ist eine Forschungsfrage – als frühe Station der europäischen Menschheitsgeschichte bleibt Mauer unverzichtbar.",
    },
    {
      type: "p",
      text: "Die **Schöninger Speere** aus Niedersachsen (rund 300.000 Jahre alt) gelten als die ältesten vollständig erhaltenen Jagdwaffen der Welt. Sie belegen planvolle Großwildjagd – ein Können, das später auch Neandertaler auszeichnete. Zwischen diesen frühen Funden und den klassischen Neandertalern liegt eine lange Entwicklung aus Klimawechseln, Wanderungen und kulturellen Innovationen, die Archäologie und Paläogenetik weiterhin erforschen.",
    },
    {
      type: "p",
      text: "Für Spielerinnen und Spieler von Deutsche Eroberung ist der Bogen wichtig: Die Vorgeschichte Mitteleuropas beginnt nicht mit Tacitus und nicht mit Arminius. Sie beginnt mit Knochen, Speeren und Lagerplätzen – und mit Menschen, die hier lebten, lange bevor jemand „Germanen“ oder „Deutsche“ sagte.",
    },
    { type: "h2", id: "fund-1856", text: "Der Fund von 1856: Warum „Neandertaler“?" },
    {
      type: "figure",
      src: "/articles/neandertaler/fund.svg",
      alt: "Illustration des Steinbruchs im Neandertal um 1856",
      width: 1200,
      height: 675,
      caption: "Illustration: Steinbrucharbeiter und der namengebende Fundort im Neandertal.",
      credit: "Eigenes Spielmaterial · stilisiert, keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Das Tal der Düssel bei Mettmann hieß nach dem Kirchenlieddichter Joachim Neander – daher **Neandertal**. Als 1856 in der Kleinen Feldhofer Grotte ein Schädeldach, Teile des Skeletts und weitere Knochen zutage kamen, erkannte der Elberfelder Lehrer Johann Carl Fuhlrott ihre Bedeutung. Der Bonner Anatom Hermann Schaaffhausen beschrieb den Fund; die wissenschaftliche Debatte dauerte Jahrzehnte. Manche hielten den Schädel für krankhaft verändert, andere für den eines „wilden“ Vorfahren. Erst allmählich setzte sich die Idee einer eigenen Menschenform durch.",
    },
    {
      type: "callout",
      text: "Der Originalfund von 1856 lag lange verschollen. Erst 1997/2000 konnten Forscher Fragmente und Sedimente aus dem ehemaligen Steinbruchgelände bergen – heute im LVR-LandesMuseum Bonn und im Neanderthal Museum zu sehen.",
    },
    {
      type: "p",
      text: "Der Name Homo neanderthalensis setzte sich durch, obwohl ähnliche Knochen schon früher (z. B. Engis, Forbes’ Quarry) gefunden worden waren. Der Neandertal-Fund wurde zum Referenzpunkt – und der Ort zu einem Symbol für die Erforschung der menschlichen Evolution. Dass ausgerechnet ein Industrie-Steinbruch den Typus lieferte, erinnert daran: Viele Schlüsselstücke der Vorgeschichte verdanken wir Zufall, Bauarbeiten und aufmerksamen Beobachtern – nicht nur geplanten Grabungen.",
    },
    {
      type: "p",
      text: "Im 19. und frühen 20. Jahrhundert wurde der Neandertaler auch politisch und kulturell aufgeladen: als Kontrastbild zum „Kulturmenschen“, später missbraucht in rassistischen und nationalistischen Erzählungen. Die heutige Forschung distanziert sich klar davon. Wer den Fundort besucht, trifft im Neanderthal Museum auf eine Darstellung, die Wissenschaft, Zweifel und Populärkultur auseinanderhält – genau das braucht auch ein Lernspiel.",
    },
    { type: "h2", id: "lebensweise", text: "Wie lebten die Neandertaler?" },
    {
      type: "stats",
      items: [
        { value: "~40.000 J.", label: "Letzte Spuren in Europa" },
        { value: "Moustérien", label: "Typische Werkzeugkultur" },
        { value: "Europa + Westasien", label: "Verbreitungsgebiet" },
      ],
    },
    {
      type: "p",
      text: "Neandertaler lebten in kleinen Gruppen, nutzten Höhlen und Freilandlager und bewegten sich mit dem Wild und den Jahreszeiten. Feuer, Kleidung aus Fellen und spezialisierte Steinwerkzeuge halfen in kalten Phasen der Eiszeit. Das Bild vom dauerhaft in einer Höhle kauernden Wesen ist falsch: Viele Fundstellen sind nur kurze Stationen auf Wegen durch eine wechselnde Landschaft aus Steppe, Tundra und Wald.",
    },
    { type: "h3", text: "Jagd und Ernährung" },
    {
      type: "p",
      text: "Isotopenanalysen und Knochenfunde zeigen eine proteinreiche Ernährung mit Großsäugern – darunter Wildpferd, Ren, Wisent oder Mammut, je nach Region und Klima. Pflanzen und Meeresressourcen spielten regional ebenfalls eine Rolle; Funde von Muscheln, Fischresten oder gesammelten Pflanzenresten ergänzen das „Fleisch-Narrativ“. Verletzungsspuren an Skeletten deuten auf riskante Jagd aus nächster Nähe hin – Speere und enge Begegnung mit Großwild hinterlassen Spuren am Körper der Jägerinnen und Jäger.",
    },
    {
      type: "p",
      text: "Jagd war nicht nur Nahrungsbeschaffung, sondern Organisation: Wer treibt, wer stellt, wer zerlegt, wer trägt. Solche Arbeitsteilung lässt sich nicht direkt aus jedem Knochen ablesen, aber Lagerplätze mit Zerlegungsspuren und Werkzeugkonzentrationen sprechen für eingespielte Abläufe. In Mitteleuropa gehören Fundkomplexe wie in Schöningen (für frühere Perioden) und spätere Neandertaler-Stationen in diesen größeren Kontext der Großwildjagd.",
    },
    { type: "h3", text: "Werkzeuge und Technik" },
    {
      type: "figure",
      src: "/articles/neandertaler/tools.svg",
      alt: "Illustration stilisierter Moustérien-Steinwerkzeuge",
      width: 1200,
      height: 675,
      caption: "Illustration: Faustkeile, Abschläge und eine Speerspitze im Stil der Moustérien-Technik.",
      credit: "Eigenes Spielmaterial · stilisiert",
    },
    {
      type: "p",
      text: "Das **Moustérien** beschreibt eine Werkzeugtradition mit präparierten Kernen und Abschlägen: Schaber, Spitzen, Klingenfragmente. Holzspeere und – in manchen Fundstellen – Hinweise auf Leim oder Kompositwerkzeuge zeigen technische Kompetenz weit über das Klischee „nur grobe Steine“ hinaus. Rohmaterial wurde oft über Strecken transportiert; das setzt Kenntnis der Landschaft und Planung voraus.",
    },
    {
      type: "p",
      text: "Feuerstellen sind an vielen Orten belegt. Feuer bedeutet Wärme, Schutz, bessere Nahrung und einen sozialen Ort. Ob Neandertaler Feuer „erfunden“ oder vor allem genutzt und weitergegeben haben, ist weniger wichtig als die Tatsache: Sie beherrschten den Umgang damit in einer Umwelt, die ohne Wärme kaum bewohnbar gewesen wäre.",
    },
    { type: "h3", text: "Bestattungen und Sozialverhalten" },
    {
      type: "p",
      text: "An mehreren Fundorten (etwa La Chapelle-aux-Saints, Shanidar, Kebara) sprechen Befunde für gezielte Bestattungen. Pflege von Verletzten und das Überleben mit schweren Behinderungen gelten als Hinweise auf Fürsorge in der Gruppe. Ob Neandertaler symbolische Kunst im gleichen Maße wie spätere Homo sapiens schufen, bleibt umstritten – einzelne Funde von Pigmenten, Adlerkrallen oder möglichen Markierungen nähren die Debatte, ohne sie endgültig zu entscheiden.",
    },
    {
      type: "p",
      text: "In Mitteleuropa führen jüngere Funde der [Eiszeitkunst der Schwäbischen Alb](/spiel/epoche/epoche-00/artikel/eiszeitkunst) vor allem auf anatomisch moderne Menschen zurück – ein wichtiger Kontrast zur Neandertaler-Zeit, der im Lexikon als Vertiefung folgt. Kunst und Symbolik sind kein „Intelligenztest“ zwischen Arten, sondern ein Feld, in dem Überlieferung, Zufall und Deutung stark mitspielen.",
    },
    { type: "h2", id: "vergleich", text: "Neandertaler und Homo sapiens im Vergleich" },
    {
      type: "table",
      caption: "Zwei Menschenformen – Gemeinsamkeiten und Unterschiede",
      headers: ["Aspekt", "Neandertaler", "Homo sapiens (früh)"],
      rows: [
        ["Schädel", "länglich, Überaugenwülste", "höheres Stirnbein, runderes Schädeldach"],
        ["Körper", "stocky, kraftvoll", "schlanker, längere Gliedmaßen"],
        ["Kultur", "Moustérien, Jagd", "vielfältige Industrien, später figurative Kunst"],
        ["Verbreitung", "Europa / Westasien", "zuerst Afrika, dann weltweit"],
        ["Ende", "ca. 40.000 v. h. verschwunden", "einzige überlebende Menschenart"],
      ],
    },
    {
      type: "p",
      text: "Beide Formen konnten feuerstellen, jagen und kommunizieren. Der entscheidende Unterschied liegt weniger in „Dummheit vs. Intelligenz“ als in Demografie, Netzwerken und langfristiger Anpassungsfähigkeit. Als Homo sapiens vor etwa 45.000–40.000 Jahren Europa dauerhaft besiedelte, überlappten sich die Verbreitungsgebiete – und es kam zu Kontakten. In manchen Regionen gab es Jahrhunderte oder Jahrtausende der Nachbarschaft; anderswo endete die Spur der Neandertaler früher.",
    },
    {
      type: "p",
      text: "Körperlich wirken Neandertaler „robuster“: kürzere Unterarme und -beine, breiterer Rumpf, markante Gesichtsmerkmale. Das Gehirnvolumen lag oft im Bereich des modernen Menschen oder darüber – Volumen allein sagt jedoch wenig über Kultur und Verhalten. Entscheidend sind Funde: Werkzeuge, Lager, Verletzungsmuster, DNA. Wer nur den Schädel vergleicht, versteht die Geschichte nicht.",
    },
    { type: "promo", slot: "mid", index: 2 },
    { type: "h2", id: "aussterben", text: "Warum starben die Neandertaler aus?" },
    {
      type: "p",
      text: "Es gibt **kein** einzelnes, allseits akzeptiertes „Aussterben-Ereignis“. Die Forschung diskutiert ein Bündel von Faktoren. Wichtig ist die Haltung dazu: Wer eine einfache Antwort sucht („Die Klügeren haben gewonnen“), wird der Quellenlage nicht gerecht. Realistischer ist ein Prozess über viele Generationen, mit regional unterschiedlichen Verläufen.",
    },
    {
      type: "p",
      text: "**Klima und Umwelt:** Rasche Klimaschwankungen am Ende der letzten Eiszeit veränderten Lebensräume und Beutetiere. Kleine, isolierte Gruppen waren anfällig. Wer auf bestimmte Jagdstrategien und Landschaften spezialisiert war, geriet unter Druck, wenn Steppe zu Wald wurde – oder umgekehrt. Klima allein „tötet“ selten eine Art; es verändert die Spielregeln, unter denen Gruppen bestehen oder scheitern.",
    },
    {
      type: "p",
      text: "**Demografie:** Genetische Studien deuten auf geringe Populationsgrößen und Inzucht hin. Schon kleine Einbrüche konnten lokale Gruppen auslöschen. Wenige Geburten, hohe Risiken bei der Jagd, isolierte Täler: Unter solchen Bedingungen reicht Pech über zwei Generationen, um eine Linie zu beenden. Gleichzeitig erklären kleine Populationen, warum Neandertaler genetisch oft „eng“ wirken – weniger Vielfalt als in großen, vernetzten sapiens-Gruppen.",
    },
    {
      type: "p",
      text: "**Kontakt mit Homo sapiens:** Konkurrenz um Ressourcen, mögliche Krankheitserreger und kulturelle Vorteile größerer, besser vernetzter sapiens-Gruppen können eine Rolle gespielt haben. Gleichzeitig belegt die DNA **Vermischung** – Neandertaler gingen nicht nur „unter“, Teile von ihnen gingen in uns auf. Assimilation, Verdrängung und Vermischung sind keine Gegensätze, sondern können parallel laufen.",
    },
    {
      type: "callout",
      text: "„Aussterben“ heißt hier: keine eigenständige Neandertaler-Population mehr. Genetisch leben sie in vielen heutigen Menschen weiter.",
    },
    { type: "h2", id: "gene", text: "Was von ihnen bleibt: unsere Gene" },
    {
      type: "p",
      text: "Seit der Entschlüsselung des Neandertaler-Genoms (Max-Planck-Institut für evolutionäre Anthropologie, Leipzig) wissen wir: Menschen mit Wurzeln außerhalb Afrikas tragen typischerweise etwa **1–2 %** Neandertaler-DNA. Manche Varianten beeinflussen Immunsystem, Haut oder Stoffwechsel – mit Vor- und Nachteilen. Die Zahlen sind Durchschnitte; Individuen und Regionen unterscheiden sich. Menschen mit ausschließlich tiefer afrikanischer Herkunft tragen in der Regel wenig bis keine klassische Neandertaler-DNA – ein Hinweis auf die Ausbreitungsgeschichte von Homo sapiens.",
    },
    {
      type: "p",
      text: "Das verschiebt das Bild vom „gescheiterten Vetter“ zum **Teil unserer Geschichte**. Neandertaler sind nicht nur ein Kapitel der Vorgeschichte Deutschlands – sie sind, genetisch, ein Kapitel von uns. Wer im Quiz nach dem Fundort von 1856 gefragt wird, lernt einen Ortsnamen; wer die Gene versteht, lernt, warum Vorgeschichte kein abgeschlossenes Museum ist, sondern in Körpern weitergeht.",
    },
    {
      type: "p",
      text: "Paläogenetik ändert auch den Ton der Erzählung: Statt nur Knochen zu vermessen, können Forscherinnen und Forscher Verwandtschaft, Wanderungen und Vermischung rekonstruieren. Neue Funde und bessere Sequenzierung werden Details verschieben – der Grundsatz bleibt: Kontakt gab es, und er hat Spuren hinterlassen.",
    },
    { type: "h2", id: "museen", text: "Wo man Neandertaler heute erleben kann" },
    {
      type: "p",
      text: "Wer Funde und Rekonstruktionen sehen will, findet starke Anlaufstellen in Deutschland: das **Neanderthal Museum** in Mettmann am Fundort, das **LVR-LandesMuseum Bonn** mit Originalfunden, sowie Spezialmuseen und Parks zu Eiszeit und Altsteinzeit. In Niedersachsen erzählt Schöningen die Geschichte der frühen Jagdwaffen – ein Vorspiel zur Neandertaler-Welt. Solche Orte verbinden Landschaft, Original und Vermittlung – besser als jedes Klischeebild.",
    },
    {
      type: "p",
      text: "Und im Spiel? Nach dem Lesen lohnt der Blick auf die [ersten Bauern der Bandkeramik](/spiel/epoche/epoche-00/artikel/bandkeramik) – der nächste große Umbruch, wenn Jagen und Sammeln dem Ackerbau weichen. Die Neandertaler-Geschichte endet, bevor die Jungsteinzeit beginnt; wer den Bogen hält, versteht, wie tief die Zeit der Saison 00 greift.",
    },
    { type: "h2", id: "zeitleiste", text: "Zeitleiste" },
    {
      type: "timeline",
      items: [
        { year: "ca. 600.000 v. h.", text: "Unterkiefer von Mauer (Homo heidelbergensis) – frühe Menschen in Mitteleuropa." },
        { year: "ca. 300.000 v. h.", text: "Schöninger Speere – älteste erhaltene Jagdwaffen." },
        { year: "ca. 400.000–40.000 v. h.", text: "Neandertaler in Europa und Westasien." },
        { year: "1856", text: "Namengebender Fund im Neandertal bei Mettmann." },
        { year: "ca. 40.000 v. h.", text: "Letzte Neandertaler-Spuren; Homo sapiens dominiert Europa." },
        { year: "2010 ff.", text: "Neandertaler-Genom sequenziert – Genfluss in heutige Menschen nachgewiesen." },
      ],
    },
    { type: "h2", id: "fazit", text: "Fazit: Mehr als ein Schädel aus dem Steinbruch" },
    {
      type: "p",
      text: "Der Neandertaler begann als Kuriosität eines Steinbruchs und wurde zu einer der bestuntersuchten Menschenformen der Wissenschaft. Kräftig, anpassungsfähig, technisch versiert – und genetisch mit uns verbunden. Wer Saison 00 erobern will, braucht genau dieses Bild: nicht den Mythos vom „Rohling“, sondern die quellenbasierte Geschichte einer Art, die Mitteleuropa geprägt hat, lange bevor es „Deutschland“ gab.",
    },
    {
      type: "p",
      text: "Drei Dinge lohnen sich zum Mitnehmen: Erstens – Neandertaler waren Menschen mit eigener Kulturtechnik, nicht eine misslungene Vorstufe. Zweitens – ihr Ende war ein Prozess aus Klima, Demografie und Kontakt, keine Ein-Satz-Erklärung. Drittens – ein Teil von ihnen bleibt in Genen und in der Erinnerungskultur der Fundorte. So wird aus einem Schädeldach von 1856 eine Geschichte, die bis in die Gegenwart reicht.",
    },
    {
      type: "p",
      text: "Bereit, das Wissen zu prüfen? Im Level-Quiz zu Folge 1 geht es um Fundorte, Venus vom Hohle Fels, Schöningen und die Bandkeramiker – optional nach dem Lesen der Vertiefungsartikel.",
    },
  ],
  faq: [
    {
      q: "Wann lebten die Neandertaler?",
      a: "Großer Rahmen: etwa 400.000 bis rund 40.000 Jahre vor heute. Regional und methodisch gibt es Spannbreiten; entscheidend ist: Sie verschwinden aus der Überlieferung, während Homo sapiens Europa dauerhaft besiedelt.",
    },
    {
      q: "Wo wurde der Neandertaler gefunden?",
      a: "Der namengebende Fund stammt von **1856** aus dem **Neandertal** bei Mettmann (nahe Düsseldorf). Vergleichbare Funde gibt es in ganz Europa und im Nahen Osten.",
    },
    {
      q: "Was ist der Unterschied zwischen Neandertaler und Homo sapiens?",
      a: "Unterschiede liegen vor allem in Schädel- und Körperbau sowie in demografischen und kulturellen Mustern. Beide jagten, nutzten Feuer und Werkzeuge; Homo sapiens setzte sich langfristig durch, mischte sich aber genetisch mit Neandertalern.",
    },
    {
      q: "Warum sind die Neandertaler ausgestorben?",
      a: "Wahrscheinlich ein Zusammenspiel aus Klima, kleinen Populationsgrößen und Konkurrenz bzw. Kontakt mit Homo sapiens. Es war kein einzelnes „Katastrophenjahr“.",
    },
    {
      q: "Haben Menschen heute noch Neandertaler-Gene?",
      a: "Ja. Außerhalb Afrikas typischerweise etwa **1–2 %** Neandertaler-DNA – Nachweis durch Genomstudien des Max-Planck-Instituts und Folgestudien.",
    },
    {
      q: "Waren Neandertaler dumm?",
      a: "Nein. Gehirnvolumen, Werkzeuge, Jagd und Bestattungen sprechen gegen das alte Klischee. „Anders“ heißt nicht „weniger intelligent“.",
    },
    {
      q: "Was sind die Schöninger Speere?",
      a: "Hölzerne Jagdwaffen aus Niedersachsen, rund 300.000 Jahre alt – die ältesten vollständig erhaltenen Speere der Welt. Sie gehören in die Vorgeschichte der Neandertaler-Zeit in Mitteleuropa.",
    },
  ],
  sources: [
    "Neanderthal Museum Mettmann: Dauerausstellung und Fundgeschichte",
    "LVR-LandesMuseum Bonn: Originalfunde aus dem Neandertal",
    "Max-Planck-Institut für evolutionäre Anthropologie: Neandertaler-Genom (Green et al., Science 2010; Folgearbeiten)",
    "Schöningen-Forschung / Niedersächsisches Landesamt für Denkmalpflege: Speere und Jagdlager",
    "Stringer, C.: The Origin of Our Species (dt. Ausgaben / Überblicksliteratur)",
    "Roebroeks, W. / Soressi, M.: Forschungsüberblicke zu Neandertaler-Verhalten und Demografie",
  ],
  questions: [
    q("Wo wurde der namensgebende Neandertaler gefunden?", ["Bei Heidelberg", "Bei Düsseldorf", "Bei Ulm", "Bei Halle"], 1, "1856 im Neandertal bei Mettmann, nahe Düsseldorf."),
    q("Wann lebten Neandertaler ungefähr?", ["nur vor 10.000 Jahren", "ca. 400.000–40.000 Jahre vor heute", "erst ab Christi Geburt", "nur in der Jungsteinzeit"], 1, "Großer Rahmen der klassischen Neandertaler-Zeit."),
    q("Welcher Fund bei Heidelberg gehört zu den ältesten Menschenfunden Europas?", ["Der Unterkiefer von Mauer", "Der Ötzi", "Die Venus vom Hohle Fels", "Das Talheimer Grab"], 0, "Typusexemplar von Homo heidelbergensis, rund 600.000 Jahre alt."),
    q("Was sind die Schöninger Speere?", ["Römische Waffen", "Uralte hölzerne Jagdwaffen", "Keltische Lanzen", "Mittelalterliche Turnierlanzen"], 1, "Älteste vollständig erhaltene Jagdwaffen der Welt."),
    q("Welche Werkzeugkultur wird eng mit Neandertalern verbunden?", ["Linearbandkeramik", "Moustérien", "Latène", "Hallstatt"], 1, "Abschläge, Schaber und Spitzen aus Feuerstein."),
    q("Wie viel Neandertaler-DNA tragen viele Menschen außerhalb Afrikas typischerweise?", ["keine", "etwa 1–2 %", "etwa 50 %", "über 90 %"], 1, "Nachgewiesen durch Genomstudien."),
    q("Waren Neandertaler „dumme Vorstufen“ des modernen Menschen?", ["Ja, das ist Konsens", "Nein – sie hatten eigene Kulturtechnik und komplexes Verhalten", "Nur in Asien", "Nur vor 1856"], 1, "Das alte Klischee hält der Forschung nicht stand."),
    q("Was bedeutet Introgression hier?", ["Genfluss / Vermischung zwischen Populationen", "Eine Grabungsart", "Ein Steinwerkzeug", "Ein Klimazeitalter"], 0, "Hier: Vermischung von Neandertalern und Homo sapiens."),
  ],
  // Fallback for admin editor / legacy renderers
  body: [
    "Der Unterkiefer von Mauer bei Heidelberg (Homo heidelbergensis) ist rund 600.000 Jahre alt und gehört zu den ältesten Menschenfunden Europas. Die Schöninger Speere aus Niedersachsen zählen zu den ältesten vollständig erhaltenen Jagdwaffen der Welt.",
    "1856 entdeckten Arbeiter im Neandertal bei Düsseldorf Knochen, die dem Neandertaler seinen Namen gaben. Er lebte über 200.000 Jahre in Europa, bevor er vor etwa 40.000 Jahren verschwand. Viele Menschen tragen heute 1–2 % Neandertaler-DNA.",
  ],
};
