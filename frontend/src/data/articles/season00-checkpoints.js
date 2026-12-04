import { q } from "@/data/helpers";

const step = (id, title, sections, questions) => ({ id, title, sections, questions });

/** Four lesson steps per Saison-00 article. Questions are the article's existing eight. */
export const SEASON_00_CHECKPOINTS = {
  eiszeitkunst: [
    step("venus", "Venus und die Alb", ["steckbrief", "warum-alb", "venus"], [
      q("Woraus besteht die „Venus vom Hohle Fels“?", ["Bronze", "Ton", "Mammutelfenbein", "Holz"], 2, "Die rund 40.000 Jahre alte Figur ist aus Mammutelfenbein geschnitzt."),
      q("In welcher Region liegen die Höhlen mit der ältesten Eiszeitkunst?", ["Harz", "Schwäbische Alb", "Eifel", "Erzgebirge"], 1, "Seit 2017 UNESCO-Welterbe."),
      q("Wann wurde die Venus vom Hohle Fels entdeckt?", ["1856", "1999", "2008", "2017"], 2, "Grabungsteam um Nicholas Conard."),
    ]),
    step("klang", "Flöten und Figuren", ["floeten", "loewenmensch", "handwerk"], [
      q("Woraus bestehen die ältesten Flöten der Alb oft?", ["Bronze", "Vogelknochen oder Mammutelfenbein", "Glas", "Ton"], 1, "Mit Grifflöchern – Belege für Musikinstrumente."),
      q("Was ist der Löwenmensch?", ["Ein römischer Gott", "Eine Elfenbeinfigur Mensch/Löwe aus dem Hohlenstein-Stadel", "Ein Bandkeramik-Gefäß", "Ein Oppidum"], 1, "Schlüsselstück der schwäbischen Eiszeitkunst."),
    ]),
    step("wer", "Wer die Kunst schuf", ["sapiens", "vergleich"], [
      q("Wer schuf die figurative Eiszeitkunst der Alb?", ["Neandertaler", "Homo sapiens (Aurignacien)", "Bandkeramiker", "Römer"], 1, "Datierung und Kontext sprechen für anatomisch moderne Menschen."),
      q("Zu welcher Kulturstufe gehört die Alb-Kunst grob?", ["Moustérien", "Aurignacien", "Latène", "Völkerwanderung"], 1, "Frühes Jungpaläolithikum / frühe sapiens in Europa."),
    ]),
    step("erbe", "Welterbe", ["unesco", "alltag", "zeitleiste", "fazit"], [
      q("Seit wann sind die Höhlen und Eiszeitkunst UNESCO-Welterbe?", ["1856", "2008", "2013", "2017"], 3, "„Höhlen und Eiszeitkunst der Schwäbischen Alb“."),
    ]),
  ],
  bandkeramik: [
    step("name", "Name und Zeitpunkt", ["steckbrief", "name"], [
      q("Wann erreichte die Landwirtschaft Mitteleuropa ungefähr?", ["um 10.000 v. Chr.", "um 5500 v. Chr.", "um 2000 v. Chr.", "um 500 v. Chr."], 1, "Mit den Bandkeramikern begann die Jungsteinzeit."),
      q("Woher hat die Linearbandkeramik ihren Namen?", ["Von ihren Waffen", "Von verzierten Tongefäßen", "Von Hausformen", "Von Grabhügeln"], 1, "Bandförmige Linienmuster auf Keramik."),
    ]),
    step("haus", "Bauern und Langhäuser", ["neolithikum", "herkunft", "langhaus"], [
      q("Was bedeutet Neolithikum?", ["Eisenzeit", "Jungsteinzeit mit Ackerbau und Sesshaftigkeit", "Nur Eiszeitkunst", "Römische Provinzzeit"], 1, "Übergang zu produzierender Wirtschaft."),
      q("Wie wohnten die ersten Bauern Mitteleuropas typischerweise?", ["In Höhlen", "In Zelten", "In Langhäusern", "In steinernen Burgen"], 2, "Oft 20 bis über 30 Meter lang."),
    ]),
    step("alltag", "Felder und Talheim", ["alltag", "gesellschaft", "talheim"], [
      q("Welche Böden bevorzugten Bandkeramiker oft?", ["Wüstensand", "Lössböden", "Nur Hochgebirge", "Nur Moore"], 1, "Fruchtbar und gut zu bearbeiten."),
      q("Welche Haustiere gehörten typischerweise dazu?", ["Nur Pferde", "Rind, Schaf, Ziege, Schwein", "Nur Hühner", "Keine Haustiere"], 1, "Ergänzt durch Getreideanbau."),
      q("Was zeigt das Massengrab von Talheim?", ["Nur friedlichen Handel", "Gewaltspuren in der Bandkeramikzeit", "Einen römischen Tempel", "Die Varusschlacht"], 1, "Dunkle Seite früher Bauernwelten."),
    ]),
    step("fazit", "Keine eigene Menschenart", ["kontrast", "vermittlung", "zeitleiste", "fazit"], [
      q("Sind Bandkeramiker eine eigene Menschenart?", ["Ja, wie Neandertaler", "Nein – anatomisch moderne Menschen (Homo sapiens)", "Nur in Afrika", "Nur Mythen"], 1, "Unterschied liegt in Wirtschaft und Kultur, nicht in der Art."),
    ]),
  ],
  nebra: [
    step("bild", "Die Scheibe", ["steckbrief", "bild"], [
      q("Wie alt ist die Himmelsscheibe von Nebra ungefähr?", ["800 Jahre", "2000 Jahre", "3600 Jahre", "10.000 Jahre"], 2, "Frühe Bronzezeit."),
      q("Woraus besteht die Himmelsscheibe hauptsächlich?", ["Nur Gold", "Bronze mit Goldauflagen", "Nur Ton", "Eisen"], 1, "Bronzescheibe mit Goldmotiven."),
    ]),
    step("fund", "Fund und Bronzezeit", ["fund", "bronzezeit"], [
      q("In welchem Bundesland wurde die Himmelsscheibe gefunden?", ["Bayern", "Sachsen-Anhalt", "Hessen", "Thüringen"], 1, "Mittelberg bei Nebra."),
      q("Wie gelangte die Scheibe in staatliche Hände?", ["Durch eine Schulgrabung", "Durch eine Polizeiaktion 2002", "Durch eine Erbschaft", "Durch einen Kauf in London"], 1, "Raubgrabung 1999, Sicherstellung 2002."),
    ]),
    step("himmel", "Himmel und Museum", ["plejaden", "unesco", "museum"], [
      q("Welche Sterngruppe zeigt die Scheibe vermutlich?", ["Großer Wagen", "Orion", "Plejaden", "Kreuz des Südens"], 2, "Gruppe aus sieben Goldpunkten."),
      q("Seit wann gehört sie zum UNESCO-Weltdokumentenerbe?", ["1999", "2002", "2013", "2017"], 2, "Memory of the World."),
    ]),
    step("deutung", "Was die Scheibe ist", ["deutung", "kontrast", "zeitleiste", "fazit"], [
      q("Wo wird die Scheibe vor allem ausgestellt?", ["Neanderthal Museum", "Landesmuseum für Vorgeschichte Halle", "Keltenmuseum Hochdorf", "Saalburg"], 1, "Leitobjekt in Halle."),
      q("Was gilt die Scheibe als?", ["Älteste römische Münze", "Älteste bekannte konkrete Himmelsdarstellung", "Erster Buchdruck", "Erster Limes-Plan"], 1, "Herausragendes Dokument der Bronzezeit."),
    ]),
  ],
  kelten: [
    step("eisen", "Eisenzeit", ["steckbrief", "eisenzeit"], [
      q("Welches Metall gab der Eisenzeit vor allem den Namen?", ["Kupfer", "Eisen", "Zinn", "Gold"], 1, "Ab ca. 800 v. Chr. (Hallstattzeit)."),
      q("Waren die Kelten eine einheitliche Nation?", ["Ja, mit einem König für ganz Europa", "Nein – Sammelbegriff für verwandte Gruppen", "Nur in Rom", "Nur Mythen"], 1, "Vielfalt statt Einheitsstaat."),
    ]),
    step("fuersten", "Heuneburg und Hochdorf", ["heuneburg", "hochdorf"], [
      q("Was ist die Heuneburg?", ["Eine Römerstadt", "Ein frühkeltischer Fürstensitz an der Donau", "Eine Stauferburg", "Ein Kloster"], 1, "Im 6. Jh. v. Chr. wichtiges Zentrum nördlich der Alpen."),
      q("Welches ungewöhnliche Möbelstück fand man im Fürstengrab von Hochdorf?", ["Einen Thron aus Gold", "Eine bronzene Liege", "Einen Spiegel aus Glas", "Ein Bett aus Elfenbein"], 1, "Liege auf Rädchen, um 530 v. Chr."),
      q("Wann etwa datiert das Fürstengrab von Hochdorf?", ["um 5500 v. Chr.", "um 530 v. Chr.", "9 n. Chr.", "476 n. Chr."], 1, "Frühkeltische Elite."),
    ]),
    step("oppida", "Oppida", ["oppida", "alltag"], [
      q("Wie nennt man große befestigte Keltensiedlungen?", ["Kastelle", "Pfalzen", "Oppida", "Vici"], 2, "Z. B. Manching in Bayern."),
      q("Welches Oppidum in Bayern ist besonders bekannt?", ["Saalburg", "Manching", "Kalkriese", "Trier"], 1, "Kelten Römer Museum Manching."),
    ]),
    step("mythos", "Klischee und Ausblick", ["mythos", "rom", "museen", "kontrast", "zeitleiste", "fazit"], [
      q("Hörnerhelme als Standard der Kelten – stimmt das?", ["Ja, archäologisch überall belegt", "Nein, vor allem ein modernes Klischee", "Nur bei den Bandkeramikern", "Nur bei Neandertalern"], 1, "Vermittlung korrigiert das Bild."),
    ]),
  ],
  germanen: [
    step("begriff", "Ein römischer Sammelbegriff", ["steckbrief", "begriff"], [
      q("Wer prägte den Begriff „Germanen“ maßgeblich?", ["Die Germanen selbst", "Römische Autoren", "Mönche des Mittelalters", "Humanisten der Renaissance"], 1, "Vor allem Caesar und Tacitus als Sammelbegriff."),
      q("Waren die Germanen eine einheitliche Nation?", ["Ja, mit einem König", "Nein – römischer Sammelbegriff für viele Gruppen", "Nur die Cherusker", "Nur Mythen"], 1, "Lokale Verbände statt Einheitsvolk."),
    ]),
    step("quellen", "Tacitus und Caesar", ["tacitus", "caesar"], [
      q("Wie heißt das Werk des Tacitus über die Germanen?", ["Annales", "Germania", "De bello Gallico", "Historia Francorum"], 1, "Es entstand 98 n. Chr."),
      q("Wann entstand Tacitus’ Germania?", ["55 v. Chr.", "9 n. Chr.", "98 n. Chr.", "476 n. Chr."], 2, "Kurze ethnographische Schrift der frühen Kaiserzeit."),
    ]),
    step("alltag", "Stämme, Höfe, Rhein", ["staemme", "alltag", "kontakt"], [
      q("Welche Lebensweise zeigt die Archäologie vor allem?", ["Nur Nomaden ohne Siedlung", "Bäuerlich mit Langhäusern und Viehzucht", "Nur Großstädte wie Rom", "Nur Klöster"], 1, "Dörfer, Felder, Handwerk – plus Kontakt mit Rom."),
      q("Warum ließ Caesar 55 v. Chr. eine Rheinbrücke bauen?", ["Für den Handel", "Als Machtdemonstration", "Für eine Stadtgründung", "Zur Flucht"], 1, "Kurze Überquerung, dann Abriss."),
      q("Welcher Stamm wird mit Arminius verbunden?", ["Helvetier", "Cherusker", "Ägypter", "Etrusker"], 1, "Cherusker im Weserraum."),
    ]),
    step("mythos", "Germanen sind nicht die Deutschen", ["mythos", "quellenkritik", "zeitleiste", "fazit"], [
      q("Seit wann setzt man Germanen und Deutsche gleich?", ["Seit der Antike", "Seit Karl dem Großen", "Vor allem seit dem 19. Jahrhundert", "Erst seit 1990"], 2, "Nationale Konstruktion, keine antike Gleichung."),
    ]),
  ],
  "kimbern-caesar": [
    step("zuege", "Kimbern und Teutonen", ["steckbrief", "zuege"], [
      q("Welche Gruppen zogen ab 113 v. Chr. durch Europa und besiegten römische Heere?", ["Franken und Sachsen", "Kimbern und Teutonen", "Goten und Vandalen", "Hunnen und Awaren"], 1, "Sie besiegten Rom u. a. bei Noreia und Arausio."),
      q("Sind Kimbern und Teutonen der Ursprung der Deutschen?", ["Ja, seit der Antike belegt", "Nein – nationale Mythen späterer Jahrhunderte", "Nur die Teutonen", "Nur über Tacitus"], 1, "Keine geradlinige Nationsgeschichte."),
    ]),
    step("marius", "Marius", ["marius"], [
      q("Welcher römische Feldherr besiegte Kimbern und Teutonen?", ["Julius Caesar", "Gaius Marius", "Germanicus", "Drusus"], 1, "Marius siegte 102 und 101 v. Chr."),
      q("In welchem Jahr besiegte Marius die Teutonen?", ["113 v. Chr.", "102 v. Chr.", "55 v. Chr.", "9 n. Chr."], 1, "Ein Jahr später folgten die Kimbern (101)."),
    ]),
    step("rhein", "Caesar am Rhein", ["caesar", "bruecke", "warum"], [
      q("In welchem Werk beschreibt Caesar den Rhein als Grenze?", ["De bello Gallico", "Germania", "Res Gestae", "Naturalis historia"], 0, "Caesars Bericht über den Gallischen Krieg."),
      q("Warum ließ Caesar 55 v. Chr. eine Rheinbrücke bauen?", ["Für den Handel", "Als Machtdemonstration", "Für eine Stadtgründung", "Zur Flucht"], 1, "Er überquerte kurz und ließ die Brücke wieder abreißen."),
    ]),
    step("signal", "Brücke und Grenze", ["quellen", "zeitleiste", "fazit"], [
      q("Was geschah mit Caesars Rheinbrücke danach?", ["Sie steht noch heute", "Sie wurde wieder abgerissen", "Sie wurde zum Limes", "Sie wurde in Stein ersetzt"], 1, "Signal statt Dauerbauwerk."),
      q("Welcher Fluss wird bei Caesar zur Linie zwischen Galliern und Germanen?", ["Elbe", "Donau", "Rhein", "Mosel"], 2, "Politisch nützliche Grenze in De bello Gallico."),
    ]),
  ],
  varusschlacht: [
    step("arminius", "Jahr und Cherusker", ["steckbrief", "arminius"], [
      q("In welchem Jahr fand die Varusschlacht statt?", ["55 v. Chr.", "9 n. Chr.", "69 n. Chr.", "260 n. Chr."], 1, "Im Herbst 9 n. Chr."),
      q("Welchem Stamm gehörte Arminius an?", ["Chatten", "Cherusker", "Sueben", "Friesen"], 1, "Arminius hatte zuvor im römischen Heer gedient."),
    ]),
    step("ablauf", "Drei Legionen", ["ablauf"], [
      q("Wie viele Legionen wurden vernichtet?", ["Eine", "Zwei", "Drei", "Fünf"], 2, "Die Legionen XVII, XVIII und XIX."),
      q("Welche Legionen gingen 9 n. Chr. unter?", ["I, II, III", "XVII, XVIII, XIX", "X, XI, XII", "XX, XXI, XXII"], 1, "Die Nummern wurden nicht wieder vergeben."),
    ]),
    step("ort", "Kalkriese und Varus", ["kalkriese", "folgen"], [
      q("Wo vermutet die Forschung heute den Schlachtort?", ["Detmold", "Kalkriese bei Osnabrück", "Xanten", "Haltern"], 1, "Seit 1987 zahlreiche römische Funde."),
      q("Wer war Publius Quinctilius Varus?", ["Ein Cheruskerfürst", "Der römische Statthalter", "Ein keltischer König", "Ein Frankenkönig"], 1, "Er führte die Legionen in den Hinterhalt."),
    ]),
    step("mythos", "Hermann ist kein Vater der Deutschen", ["mythos", "quellen", "zeitleiste", "fazit"], [
      q("Wann wurde das Hermannsdenkmal eingeweiht?", ["1648", "1815", "1875", "1933"], 2, "Nationalismus im jungen Kaiserreich."),
      q("Ist Arminius der „Vater der Deutschen“?", ["Ja, seit der Antike", "Nein – nationale Stilisierung späterer Jahrhunderte", "Nur laut Tacitus", "Nur in Kalkriese belegt"], 1, "Mythoskritik gehört zur Vermittlung."),
    ]),
  ],
  limes: [
    step("grenze", "Eine kontrollierte Grenze", ["steckbrief", "funktion"], [
      q("Wie lang war der Obergermanisch-Raetische Limes?", ["ca. 50 km", "ca. 550 km", "ca. 1500 km", "ca. 5000 km"], 1, "Er verlief zwischen Rhein und Donau."),
      q("Was war der Limes vor allem?", ["Eine undurchdringliche Mauer", "Eine kontrollierte Grenze", "Eine Autobahn", "Ein Klosterwall"], 1, "Handel und Verkehr wurden gesteuert, nicht total gesperrt."),
    ]),
    step("bau", "Kastelle und Saalburg", ["bau", "saalburg"], [
      q("Welches rekonstruierte Kastell liegt im Taunus?", ["Saalburg", "Wartburg", "Marksburg", "Hohenzollern"], 0, "Um 1900 auf Wunsch Wilhelms II. rekonstruiert."),
      q("Etwa wie viele Kastelle gehörten dazu?", ["etwa 12", "etwa 120", "etwa 1200", "keine"], 1, "Orientierungswert für Schule und Quiz."),
    ]),
    step("ende", "Limesfall und Welterbe", ["limesfall", "unesco"], [
      q("Wann gaben die Römer das Gebiet jenseits des Limes auf?", ["um 50 n. Chr.", "um 160 n. Chr.", "um 260 n. Chr.", "um 476 n. Chr."], 2, "Man spricht vom „Limesfall“."),
      q("Seit wann ist der Limes UNESCO-Welterbe?", ["1875", "1955", "2005", "2021"], 2, "Obergermanisch-Raetischer Limes."),
    ]),
    step("alltag", "Rhein, Donau, Besucher", ["alltag", "zeitleiste", "fazit"], [
      q("Zwischen welchen Flüssen verlief der Landlimes?", ["Elbe und Oder", "Rhein und Donau", "Mosel und Main", "Weser und Ems"], 1, "Obergermanisch-Raetischer Limes."),
      q("Welche Anlage ist das bekannteste Limes-Kastell für Besucher?", ["Porta Nigra", "Saalburg", "Hermannsdenkmal", "Kalkriese-Wall allein"], 1, "Taunus, rekonstruiert, Museum."),
    ]),
  ],
  roemerstaedte: [
    step("trier", "Trier", ["steckbrief", "trier"], [
      q("Welche Stadt war im 4. Jahrhundert zeitweise Kaiserresidenz?", ["Köln", "Augsburg", "Trier", "Xanten"], 2, "Konstantin der Große residierte dort."),
      q("Welches berühmte römische Stadttor steht in Trier?", ["Brandenburger Tor", "Porta Nigra", "Holstentor", "Porta Praetoria"], 1, "Das „schwarze Tor“ entstand um 170 n. Chr."),
    ]),
    step("rhein", "Köln und Mainz", ["koeln", "mainz"], [
      q("Wann erhielt Köln römisches Stadtrecht?", ["15 v. Chr.", "50 n. Chr.", "212 n. Chr.", "310 n. Chr."], 1, "Colonia Claudia Ara Agrippinensium."),
      q("Welche heutige Stadt hieß Mogontiacum?", ["Mainz", "Trier", "Bonn", "Regensburg"], 0, "Wichtiger Legionsstandort am Rhein."),
    ]),
    step("donau", "Augsburg und Provinz", ["augsburg", "alltag"], [
      q("Wie hieß Augsburg in römischer Zeit?", ["Augusta Treverorum", "Augusta Vindelicum", "Castra Regina", "Colonia Ulpia"], 1, "Hauptstadt der Provinz Raetien."),
      q("Welches Getränk brachten die Römer verstärkt an Mosel und Rhein?", ["Bier", "Wein", "Kaffee", "Met"], 1, "Römer förderten den Weinbau an der Mosel."),
    ]),
    step("erbe", "Was bleibt", ["erbe", "zeitleiste", "fazit"], [
      q("Wie hieß Trier römisch?", ["Mogontiacum", "Augusta Treverorum", "Aquae Granni", "Colonia Agrippina allein"], 1, "Augusta Treverorum."),
      q("Was verbindet Trier, Köln, Mainz und Augsburg?", ["Nur mittelalterliche Gründungen", "Römische Stadtgeschichte an Rhein/Donau", "Nur keltische Oppida", "Nur hansische Kontore"], 1, "Leitorte von Folge 5."),
    ]),
  ],
  "koeln-321": [
    step("erlass", "Was 321 belegt", ["steckbrief", "was-steht"], [
      q("Was belegt der Erlass Konstantins von 321?", ["Den Bau des Kölner Doms", "Jüdisches Leben in Köln", "Die Gründung Triers", "Das Ende des Limes"], 1, "Ältester schriftlicher Beleg nördlich der Alpen."),
      q("Was erlaubte der Erlass von 321 konkret?", ["Nur Synagogenbau", "Juden in den Stadtrat von Köln zu berufen", "Die Abschaffung der Colonia", "Den Bau der Porta Nigra"], 1, "Rechtliche Teilhabe in der Stadt."),
    ]),
    step("codex", "Codex und Kaiser", ["codex", "kontext"], [
      q("In welcher Rechtssammlung ist der Erlass überliefert?", ["Corpus Iuris Civilis allein", "Codex Theodosianus 16,8,3", "Magna Carta", "Sachsenspiegel"], 1, "Spätantike Gesetzessammlung."),
      q("Welcher Kaiser wird mit dem Erlass von 321 verbunden?", ["Augustus", "Konstantin", "Karl der Große", "Friedrich II."], 1, "Konstantin der Große."),
    ]),
    step("erinnerung", "1700 Jahre", ["2021", "warum"], [
      q("Welches Jubiläum wurde 2021 deshalb gefeiert?", ["1000 Jahre Köln", "1700 Jahre jüdisches Leben in Deutschland", "2000 Jahre Varusschlacht", "500 Jahre Reformation"], 1, "321 + 1700 = 2021."),
      q("Warum gilt 321 als Schlüsseldatum?", ["Erster Krieg am Rhein", "Ältester schriftlicher Beleg jüdischen Lebens nördlich der Alpen", "Ende Westroms", "Gründung Augsburgs"], 1, "Dokumentationsanker für die Region."),
    ]),
    step("grenzen", "Was der Text voraussetzt", ["grenzen", "zeitleiste", "fazit"], [
      q("Zu welcher Folge gehört dieser Artikel?", ["Folge 1 Steinzeit", "Folge 5 Römerstädte", "Folge 6 nur Hunnen", "Saison 03"], 1, "Vertiefung zu Köln in der Provinz."),
      q("Setzt der Erlass jüdisches Leben in Köln voraus?", ["Nein, es entstand erst 2021", "Ja – sonst gäbe es niemanden zu berufen", "Nur in Trier", "Nur mythologisch"], 1, "Präsenz vor dem Rechtsakt."),
    ]),
  ],
  voelkerwanderung: [
    step("hunnen", "Hunnen ab 375", ["steckbrief", "hunnen"], [
      q("Welches Volk löste um 375 große Wanderungen aus?", ["Hunnen", "Franken", "Sachsen", "Wikinger"], 0, "Die Hunnen drangen aus der Steppe nach Westen vor."),
    ]),
    step("adrianopel", "Adrianopel und Rom", ["adrianopel"], [
      q("Wo besiegten die Goten 378 ein römisches Heer?", ["Adrianopel", "Tours", "Ravenna", "Mailand"], 0, "Kaiser Valens fiel in der Schlacht."),
      q("Wann wurde Rom von den Westgoten geplündert?", ["378", "410", "455", "476"], 1, "Unter ihrem König Alarich."),
      q("Wer plünderte 410 Rom?", ["Hunnen unter Attila", "Westgoten unter Alarich", "Vandalen unter Geiserich 410", "Franken"], 1, "Symbolischer Schock für die Zeitgenossen."),
    ]),
    step("ende", "Rhein und 476", ["rhein", "476"], [
      q("Was geschah in der Neujahrsnacht 406/407?", ["Rom fiel", "Vandalen, Sueben und Alanen überquerten den Rhein", "Attila starb", "Chlodwig wurde getauft"], 1, "Wendepunkt für die römische Rheingrenze."),
      q("Wer setzte 476 den letzten weströmischen Kaiser ab?", ["Alarich", "Odoaker", "Attila", "Caesar"], 1, "Romulus Augustulus."),
      q("Welches Jahr gilt traditionell als Ende Westroms?", ["410", "476", "800", "962"], 1, "Absetzung des Romulus Augustulus."),
    ]),
    step("begriff", "Viele Bewegungen, kein Volk", ["begriff", "erbe", "zeitleiste", "fazit"], [
      q("Ist die Völkerwanderung ein einziges Volk auf Wanderschaft?", ["Ja, die Germanen als Nation", "Nein – Sammelbegriff für viele Bewegungen und Kriege", "Nur Hunnen", "Nur Mythos"], 1, "Moderner Begriff, komplexe Realität."),
    ]),
  ],
  burgunder: [
    step("reich", "Reich am Rhein", ["steckbrief", "reich"], [
      q("Wo lag das Burgunderreich der Sage und Tradition vor allem?", ["Am Mittelrhein (Worms)", "Nur in Rom", "Nur in Skandinavien", "Nur in Byzanz"], 0, "Wahrscheinlicher Bezugspunkt Worms."),
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Neandertaler", "Völkerwanderung", "Bandkeramik", "Nebra"], 1, "Vertiefung von Folge 6."),
    ]),
    step("untergang", "436", ["436"], [
      q("Wann wurde das Burgunderreich am Rhein zerschlagen?", ["375", "436", "476", "1200"], 1, "Durch römische Truppen mit hunnischen Hilfskriegern."),
      q("Wer zerschlug das Reich 436 mit?", ["Nur Wikinger", "Römische Truppen mit hunnischen Hilfskriegern", "Nur Franken unter Chlodwig", "Nur die Bandkeramiker"], 1, "Spätantike Machtpolitik."),
    ]),
    step("lied", "Das Nibelungenlied", ["nibelungen"], [
      q("Welche Sage hat ihren historischen Kern im Untergang der Burgunder 436?", ["Artussage", "Nibelungenlied", "Rolandslied", "Beowulf"], 1, "Die Burgunder herrschten wohl um Worms."),
      q("Wann wurde das Nibelungenlied ungefähr aufgeschrieben?", ["436", "800", "um 1200", "1875"], 2, "Jahrhunderte nach dem historischen Kern."),
    ]),
    step("trennen", "Sage und Geschichte", ["trennen", "warum", "zeitleiste", "fazit"], [
      q("Ist das Nibelungenlied eine Augenzeugenchronik von 436?", ["Ja", "Nein – Heldenepik mit historischem Kern", "Nur Inschriften", "Nur römische Annalen"], 1, "Sage und Geschichte trennen."),
      q("Was wandert vom Ereignis in die Literatur?", ["Nur Münzen", "Der Untergang der Burgunder als Kern der Nibelungensage", "Nur der Limesbau", "Nur die Porta Nigra"], 1, "Erinnerung über Jahrhunderte."),
    ]),
  ],
};

export function withCheckpoints(article) {
  const checkpoints = article.checkpoints?.length ? article.checkpoints : SEASON_00_CHECKPOINTS[article.id];
  if (!checkpoints?.length) return article;
  return {
    ...article,
    checkpoints,
    questions: checkpoints.flatMap((item) => item.questions),
  };
}
