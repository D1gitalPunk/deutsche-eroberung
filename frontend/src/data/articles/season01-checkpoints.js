import { q } from "@/data/helpers";

const step = (id, title, sections, questions) => ({ id, title, sections, questions });

/** Four lesson steps per Saison-01 long article. Questions reuse the article's existing eight. */
export const SEASON_01_CHECKPOINTS = {
  chlodwig: [
    step("steckbrief", "Steckbrief und Einigung", ["steckbrief", "einigung"], [
      q("Welcher Herrscher einte die Franken und trat zum Christentum über?", ["Pippin der Jüngere", "Chlodwig I.", "Karl Martell", "Ludwig der Fromme"], 1, "Chlodwig I. aus dem Haus der Merowinger ließ sich um 496/498 taufen."),
      q("Wie hieß die Dynastie Chlodwigs?", ["Karolinger", "Merowinger", "Ottonen", "Salier"], 1, "Benannt nach dem sagenhaften Ahnherrn Merowech."),
    ]),
    step("soissons", "Soissons und Taufe", ["soissons", "taufe"], [
      q("Wen besiegte Chlodwig 486/487 bei Soissons?", ["Attila", "Syagrius", "Odoaker", "Theoderich"], 1, "Syagrius war der letzte römische Machthaber in Gallien."),
      q("Welcher Bischof taufte Chlodwig?", ["Bonifatius", "Remigius von Reims", "Gregor von Tours", "Martin von Tours"], 1, "Die Taufe fand in Reims statt."),
    ]),
    step("paris", "Paris und Recht", ["paris", "recht-erbe"], [
      q("Welche Stadt wurde Chlodwigs Hauptsitz?", ["Aachen", "Paris", "Trier", "Köln"], 1, "Chlodwig wurde in Paris begraben."),
      q("Wie heißt das unter Chlodwig aufgezeichnete Volksrecht?", ["Sachsenspiegel", "Lex Salica", "Codex Justinianus", "Goldene Bulle"], 1, "Das Recht der salischen Franken."),
      q("Was geschah nach fränkischem Brauch beim Tod eines Königs?", ["Der älteste Sohn erbte alles", "Das Reich wurde unter den Söhnen geteilt", "Der Papst bestimmte den Nachfolger", "Die Bischöfe wählten einen König"], 1, "Daraus entstanden Teilreiche wie Austrasien und Neustrien."),
    ]),
    step("quellen", "Quellen und Ausblick", ["quellen", "weiter"], [
      q("Wer ist die wichtigste Quelle zu Chlodwigs Leben?", ["Einhard", "Gregor von Tours", "Tacitus", "Widukind von Corvey"], 1, "Seine „Zehn Bücher Geschichten“ entstanden im 6. Jh."),
    ]),
  ],
  "lex-salica": [
    step("steckbrief", "Recht und Teilung", ["steckbrief", "lex"], [
      q("Wie heißt das unter Chlodwig aufgezeichnete Volksrecht?", ["Sachsenspiegel", "Lex Salica", "Goldene Bulle", "Corpus Iuris"], 1, "Recht der salischen Franken."),
      q("Was regelt die Lex Salica vor allem?", ["Steuern auf Wein", "Bußgelder für Vergehen", "Kaiserwahl", "Zunftregeln"], 1, "Kompositionen und Wergeld."),
    ]),
    step("teilung", "Reichsteilung", ["teilung"], [
      q("Was geschah nach fränkischem Brauch beim Tod eines Königs?", ["Nur der Älteste erbte", "Das Reich wurde unter den Söhnen geteilt", "Der Papst erbte", "Losentscheid der Bischöfe"], 1, "Teilung war Brauch, nicht Ausnahme."),
      q("Welches Teilreich lag eher im Osten?", ["Neustrien", "Austrasien", "Nur Italien", "Nur England"], 1, "Austrasien = Osten."),
      q("Welches Teilreich lag um das Pariser Becken?", ["Austrasien", "Neustrien", "Sachsen", "Baiern"], 1, "Neustrien = Westen."),
    ]),
    step("warum", "Warum das zählt", ["warum"], [
      q("Welches dritte Teilreich rivalisierte oft mit?", ["Burgund", "Normandie", "Preußen", "Böhmen"], 0, "Merowingisches Burgund."),
      q("Warum begünstigen Teilungen später die Hausmeier?", ["Weil Könige rivalisieren und schwächer werden", "Weil es keine Kriege gab", "Weil Rom zurückkam", "Weil die Lex Salica verboten war"], 0, "Dauerkrise der Merowingerkönige."),
    ]),
    step("mitnehmen", "Quellen und Mitnehmen", ["quellen", "mitnehmen"], [
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Karl der Große", "Chlodwig I.", "Bonifatius", "Verdun 843"], 1, "Vertiefung von Folge 1."),
    ]),
  ],
  hausmeier: [
    step("steckbrief", "Amt und Aufstieg", ["steckbrief", "amt"], [
      q("Welches Amt nutzten die Karolinger zum Aufstieg?", ["Bischof", "Hausmeier", "Herzog von Bayern", "Kanzler"], 1, "Die Hausmeier leiteten den Königshof."),
      q("Was waren die Hausmeier vor allem?", ["Nur Mönche", "Oberste Verwalter des Königshofes", "Nur Kaufleute", "Nur Schiffsführer"], 1, "maior domus."),
    ]),
    step("martell", "Karl Martell", ["martell"], [
      q("Was bedeutet der Beiname „Martell“?", ["Der Fromme", "Der Hammer", "Der Große", "Der Kahle"], 1, "Abgeleitet vom lateinischen martellus."),
      q("Wer siegte 732 zwischen Tours und Poitiers?", ["Pippin der Jüngere", "Karl Martell", "Bonifatius", "Ludwig der Fromme"], 1, "Hausmeier, noch ohne Königstitel."),
    ]),
    step("732", "Tours und Poitiers", ["732"], [
      q("Welche Schlacht 732 machte Karl Martell berühmt?", ["Tours und Poitiers", "Lechfeld", "Fontenoy", "Riade"], 0, "Er besiegte ein arabisch-berberisches Heer."),
      q("Gegen wen kämpfte Martell 732?", ["Gegen die Sachsen allein", "Gegen ein arabisch-berberisches Heer", "Gegen die Hunnen", "Gegen Byzanz"], 1, "Vorstoß aus al-Andalus."),
      q("Wann fand die Schlacht von Tours/Poitiers statt?", ["714", "732", "751", "800"], 1, "Klassisches Merksjahr der Hausmeier-Zeit."),
    ]),
    step("danach", "Was danach kommt", ["danach"], [
      q("Wer wird nach Martell König der Franken?", ["Sofort Karl der Große", "Pippin der Jüngere (751)", "Chlodwig I.", "Konrad I."], 1, "Dynastiewechsel mit päpstlichem Segen."),
    ]),
  ],
  bonifatius: [
    step("steckbrief", "Mission", ["steckbrief", "mission"], [
      q("Woher stammte Bonifatius?", ["Aus Rom", "Aus dem Angelsaechsischen", "Aus Byzanz", "Aus Skandinavien"], 1, "Angelsächsischer Mönch."),
      q("In welchen Räumen missionierte er vor allem?", ["Nur in Italien", "Hessen und Thueringen", "Nur in Spanien", "Nur in England"], 1, "Kernräume seiner Arbeit."),
    ]),
    step("geismar", "Donareiche", ["geismar"], [
      q("Was ließ Bonifatius 723 bei Geismar fällen?", ["Eine Linde", "Die Donareiche", "Die Irminsul", "Einen Maibaum"], 1, "Ein symbolischer Akt gegen den alten Glauben."),
      q("Was war die Donareiche?", ["Ein roemisches Forum", "Ein dem Gott Donar geweihter Baum bei Geismar", "Eine Sachsenburg", "Ein Karolingerpalast"], 1, "Gefällt 723."),
    ]),
    step("fulda", "Fulda und Tod", ["fulda", "tod"], [
      q("Welches Kloster wurde 744 gegründet und birgt sein Grab?", ["Lorsch", "Fulda", "Reichenau", "St. Gallen"], 1, "Fulda wurde zu einem geistigen Zentrum."),
      q("Wann wurde Bonifatius in Friesland erschlagen?", ["723", "744", "754", "800"], 2, "Auf einer Missionsreise."),
      q("Wo liegt das Grab des Bonifatius?", ["Reims", "Fulda", "Aachen", "Rom"], 1, "Im von ihm geförderten Kloster."),
    ]),
    step("karolinger", "Apostel und Karolinger", ["karolinger"], [
      q("Welchen Beinamen trägt Bonifatius?", ["Apostel der Deutschen", "Hammer Gottes", "Vater Europas", "Loewe von Fulda"], 0, "Er organisierte die Kirche in weiten Teilen Germaniens."),
    ]),
  ],
  pippin: [
    step("steckbrief", "751", ["steckbrief", "751"], [
      q("Wann ließ sich Pippin der Jüngere zum König erheben?", ["714", "732", "751", "768"], 2, "Der letzte Merowinger Childerich III. kam ins Kloster."),
      q("Wen setzte Pippin 751 ab?", ["Karl Martell", "Childerich III.", "Leo III.", "Widukind"], 1, "Letzter Merowingerkönig."),
      q("Wohin kam Childerich III. nach der Absetzung?", ["Nach Byzanz als Kaiser", "Ins Kloster", "Nach England als König", "Nach Rom als Papst"], 1, "Politische Entmachtung ohne Hinrichtung."),
    ]),
    step("salbung", "Salbung", ["salbung"], [
      q("Was legitimierte den Dynastiewechsel besonders?", ["Nur eine Volksabstimmung", "Paepstlicher Segen und Salbung", "Nur byzantinische Kronen", "Nur Runensteine"], 1, "Titel und Macht sollten zusammenfallen."),
    ]),
    step("schenkung", "Pippinsche Schenkung", ["schenkung"], [
      q("Was entstand aus der „Pippinschen Schenkung“?", ["Das Herzogtum Bayern", "Der Kirchenstaat", "Die Mark Brandenburg", "Das Bistum Mainz"], 1, "Pippin übertrug dem Papst Gebiete in Mittelitalien."),
      q("Gegen wen unterstützte Pippin den Papst?", ["Gegen die Langobarden", "Gegen die Bandkeramiker", "Gegen die Ottonen", "Gegen die Hanse"], 0, "Italienpolitik der Karolinger."),
      q("In welchen Jahren liegt die Pippinsche Schenkung?", ["732", "754/756", "800", "843"], 1, "Nach der Königserhebung."),
    ]),
    step("erbe", "Erbe an Karl", ["erbe"], [
      q("Zu welchem Parent-Artikel gehört Pippin?", ["Bonifatius allein", "Hausmeier / Karl Martell", "Verdun 843", "Neandertaler"], 1, "Vertiefung von Folge 2."),
    ]),
  ],
  "karl-feldzuege": [
    step("steckbrief", "König werden", ["steckbrief", "koenig"], [
      q("Wann wurde Karl König der Franken?", ["751", "768", "774", "800"], 1, "Zunächst gemeinsam mit seinem Bruder Karlmann."),
      q("Ab wann regierte Karl allein?", ["768", "771", "774", "800"], 1, "Nach dem Tod Karlmanns."),
    ]),
    step("langobarden", "Italien und Awaren", ["langobarden", "awaren"], [
      q("Welches Reich eroberte Karl 774 in Italien?", ["Ostgoten", "Langobarden", "Byzanz", "Vandalen"], 1, "Nach der Belagerung von Pavia."),
      q("Wie nannte sich Karl nach 774 zusätzlich?", ["Nur Herzog", "Koenig der Langobarden", "Nur Papst", "Nur Konsul"], 1, "Titel nach der Italien-Eroberung."),
      q("Welches Reich im Donauraum zerschlugen die Franken in den 790ern?", ["Das Awarenreich", "Das Bulgarenreich", "Das Grossmaehrische Reich", "Das Ungarnreich"], 0, "Sie erbeuteten den Awarenschatz."),
    ]),
    step("roncesvalles", "Roncesvalles", ["roncesvalles"], [
      q("Welches Epos geht auf die Niederlage 778 bei Roncesvalles zurück?", ["Nibelungenlied", "Rolandslied", "Parzival", "Hildebrandslied"], 1, "Der Markgraf Roland fiel in den Pyrenäen."),
      q("Was passierte 778 in den Pyrenäen?", ["Kaiserkrönung", "Niederlage der Nachhut bei Roncesvalles", "Taufe Widukinds", "Vertrag von Verdun"], 1, "Stoff des Rolandslieds."),
    ]),
    step("sachsen", "Ausblick Sachsen", ["sachsen"], [
      q("Welcher Artikel vertieft die Sachsenkriege?", ["Pippin 751", "Sachsenkriege 772-804", "Lex Salica", "Koeln 321"], 1, "Eigene Vertiefung in Folge 3."),
    ]),
  ],
  sachsenkriege: [
    step("steckbrief", "Irminsul", ["steckbrief", "irminsul"], [
      q("Welches Volk bekämpfte Karl über mehr als 30 Jahre?", ["Sachsen", "Normannen", "Ungarn", "Bretonen"], 0, "Die Sachsenkriege dauerten von 772 bis 804."),
      q("Welches sächsische Heiligtum zerstörten die Franken 772?", ["Die Externsteine", "Die Irminsul", "Den Donnersberg", "Die Donareiche"], 1, "Ihr genauer Standort ist unbekannt."),
      q("Wann begannen die Sachsenkriege?", ["751", "772", "800", "843"], 1, "Mit der Zerstörung der Irminsul."),
    ]),
    step("dauer", "Kriegsschleife und Verden", ["dauer", "verden"], [
      q("Was ist am „Verdener Blutgericht“ 782 umstritten?", ["Ob Karl beteiligt war", "Zahl und Ablauf der Hinrichtungen", "Ob es in Bayern stattfand", "Ob es Sachsen betraf"], 1, "Die Reichsannalen nennen 4500 Opfer."),
      q("Bis wann dauerten die Sachsenkriege ungefähr?", ["785", "800", "804", "843"], 2, "Über 30 Jahre ab 772."),
    ]),
    step("widukind", "Widukind", ["widukind"], [
      q("Welcher Sachsenführer ließ sich 785 taufen?", ["Arminius", "Widukind", "Liudolf", "Hermann Billung"], 1, "Karl selbst soll Taufpate gewesen sein."),
      q("Was war ein Ziel neben der militärischen Unterwerfung?", ["Nur Handel mit Byzanz", "Zwangschristianisierung", "Nur Städtebau in Rom", "Nur Wikingerbuendnisse"], 1, "Taufe und Kultbruch unter Druck."),
    ]),
    step("erbe", "Was bleibt", ["erbe"], [
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Bonifatius allein", "Karls Eroberungen", "Verdun 843", "Lex Salica"], 1, "Vertiefung von Folge 3."),
    ]),
  ],
  "karl-der-grosse": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("In welchem Jahr wurde Karl der Große zum Kaiser gekrönt?", ["768", "774", "800", "814"], 2, "Am 25. Dezember 800 in Rom."),
      q("Wann starb Karl der Große?", ["800", "804", "814", "843"], 2, "Er starb 814 in Aachen."),
    ]),
    step("kroenung", "Kaiserkrönung 800", ["kroenung"], [
      q("Welcher Papst krönte Karl?", ["Gregor I.", "Leo III.", "Hadrian I.", "Johannes XII."], 1, "Leo III. war auf Karls Schutz angewiesen."),
      q("Wo fand die Kaiserkrönung 800 statt?", ["Aachen", "Paderborn", "Peterskirche in Rom", "Reims"], 2, "Papst Leo III. krönte Karl in der Peterskirche."),
      q("Was beanspruchte der Westen mit der Krönung 800 erstmals seit 476?", ["Ein Kaisertum", "Nur den Papsttitel", "Nur Sachsen", "Nur Byzanz"], 0, "Zum Missfallen von Byzanz."),
    ]),
    step("herrschaft", "Missi dominici", ["herrschaft"], [
      q("Wie hießen Karls Kontrolleure im Reich?", ["Hausmeier", "Missi dominici", "Kurfürsten", "Landvögte"], 1, "Die „Königsboten“ reisten meist zu zweit."),
      q("Über wen regierte Karl im Reich vor Ort?", ["Nur über Bischöfe", "Über Grafen", "Nur über Wikinger", "Nur über Ottonen"], 1, "Kontrolle durch missi dominici."),
    ]),
    step("tod", "Tod und Vita", ["tod"], [
      q("Wer schrieb die bekannteste Biografie Karls?", ["Gregor von Tours", "Einhard", "Alkuin", "Widukind von Corvey"], 1, "Einhards „Vita Karoli Magni“ entstand um 830."),
    ]),
  ],
  aachen: [
    step("steckbrief", "Steckbrief Aachen", ["steckbrief"], [
      q("Welche Stadt war die bevorzugte Pfalz Karls?", ["Paderborn", "Aachen", "Worms", "Regensburg"], 1, "In Aachen ließ Karl die Pfalzkapelle errichten."),
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Bonifatius", "Kaiserkrönung 800", "Verdun 843", "Lex Salica"], 1, "Vertiefung von Folge 4."),
    ]),
    step("pfalz", "Pfalz und Kapelle", ["pfalz"], [
      q("Was bildet heute den Kern des Aachener Doms?", ["Nur ein gotischer Chor", "Die Pfalzkapelle", "Nur ein Museum", "Nur ein Badehaus"], 1, "Karolingischer Kernbau."),
      q("Wo starb Karl der Große?", ["Rom", "Paderborn", "Aachen", "Verdun"], 2, "814 in Aachen."),
    ]),
    step("unesco", "UNESCO 1978", ["unesco"], [
      q("Seit wann ist der Aachener Dom UNESCO-Welterbe?", ["1950", "1978", "1990", "2005"], 1, "Als erstes Denkmal in Deutschland."),
      q("Als was gilt der Aachener Dom in der UNESCO-Liste Deutschlands?", ["Letztes Denkmal", "Erstes deutsches Denkmal", "Nur Naturerbe", "Nur Industriestätte"], 1, "Welterbe seit 1978."),
    ]),
    step("kroenungen", "Königskrönungen", ["kroenungen"], [
      q("Bis wann wurden in Aachen deutsche Könige gekrönt?", ["800", "814", "1531", "1806"], 2, "Rund 30 Könige bis 1531."),
      q("Wo wurde Karl 800 zum Kaiser gekrönt?", ["Aachen", "Rom", "Reims", "Trier"], 1, "Peterskirche; Aachen war die Residenz."),
    ]),
  ],
  renaissance: [
    step("steckbrief", "Bildungsreform", ["steckbrief"], [
      q("Wann erging die Admonitio generalis?", ["768", "789", "800", "814"], 1, "Karl forderte Schulen an Klöstern und Bischofssitzen."),
      q("Wer schrieb die bekannteste Biografie Karls?", ["Gregor von Tours", "Einhard", "Alkuin", "Widukind von Corvey"], 1, "Einhards „Vita Karoli Magni“ entstand um 830."),
    ]),
    step("admonitio", "Admonitio 789", ["admonitio"], [
      q("Was forderte die Admonitio generalis vor allem?", ["Nur Kriegsdienst", "Schulen an Klöstern und Bischofssitzen", "Nur Wikingerbündnisse", "Nur Städtebau in Rom"], 1, "Bildungsprogramm von 789."),
      q("Welcher weitere Gelehrte war am Hof Karls?", ["Paulus Diaconus", "Tacitus", "Cicero", "Luther"], 0, "Teil der Hofgelehrten."),
    ]),
    step("gelehrte", "Alkuin", ["gelehrte"], [
      q("Welcher Gelehrte aus England prägte Karls Hof?", ["Beda", "Alkuin von York", "Bonifatius", "Thomas Becket"], 1, "Alkuin leitete die Hofschule."),
      q("Was bewahrten karolingische Abschriften oft?", ["Nur Runen", "Antike Texte", "Nur Zeitungen", "Nur Ottonenurkunden"], 1, "Viele Antiken nur so erhalten."),
    ]),
    step("minuskel", "Minuskel", ["minuskel"], [
      q("Welche Schrift entstand im Zuge der Bildungsreform?", ["Fraktur", "Runenschrift", "Karolingische Minuskel", "Unziale"], 2, "Ein Vorläufer unserer Kleinbuchstaben."),
      q("Wovon ist die karolingische Minuskel ein Vorläufer?", ["Der Hieroglyphen", "Unserer Kleinbuchstaben", "Der Keilschrift", "Der Notenschrift allein"], 1, "Bessere Lesbarkeit."),
    ]),
  ],
  "ludwig-fromme": [
    step("steckbrief", "Nachfolge 814", ["steckbrief"], [
      q("Wer folgte Karl dem Großen 814 als Kaiser?", ["Lothar I.", "Ludwig der Fromme", "Pippin von Italien", "Karl der Kahle"], 1, "Er regierte bis 840."),
      q("Bis wann regierte Ludwig der Fromme?", ["800", "814", "840", "843"], 2, "Nachfolger Karls ab 814."),
    ]),
    step("ordinatio", "Ordinatio 817", ["ordinatio"], [
      q("Was sollte die Ordinatio imperii (817) sichern?", ["Die Reichseinheit", "Die Teilung", "Die Kaiserkrone für Byzanz", "Frieden mit den Sachsen"], 0, "Lothar sollte das Reich als Kaiser führen."),
      q("Welcher Sohn sollte nach der Ordinatio als Kaiser führen?", ["Karl der Kahle", "Lothar I.", "Ludwig der Deutsche", "Heinrich I."], 1, "Ältester Sohn, Reichseinheit."),
      q("In welchem Jahr erging die Ordinatio imperii?", ["800", "814", "817", "843"], 2, "Plan der Reichseinheit."),
    ]),
    step("soehne", "Streit der Söhne", ["soehne"], [
      q("Für wen wollte Ludwig ein zusätzliches Erbe schaffen?", ["Für Karl den Kahlen", "Für Byzanz", "Für Widukind", "Für Konrad I."], 0, "Die älteren Söhne erhoben sich."),
      q("Was taten die älteren Söhne daraufhin?", ["Sie erhoben sich mehrfach gegen den Vater", "Sie zogen nach Byzanz", "Sie wählten Heinrich I.", "Sie gründeten die Hanse"], 0, "Konflikt ums Erbe."),
    ]),
    step("ausblick", "Weg nach Verdun", ["ausblick"], [
      q("Welcher Artikel behandelt die Teilung 843?", ["Lex Salica", "Straßburger Eide und Verdun", "Bonifatius", "Neandertaler"], 1, "Folge 5, zweiter Hauptartikel."),
    ]),
  ],
  verdun: [
    step("steckbrief", "Drei Jahre", ["steckbrief"], [
      q("Was regelte der Vertrag von Verdun 843?", ["Die Kaiserkrönung", "Die Teilung des Frankenreichs", "Frieden mit Byzanz", "Die Christianisierung Sachsens"], 1, "Die Enkel Karls teilten das Reich in drei Teile."),
      q("Welche Region ist nach Lothar benannt?", ["Lausitz", "Lothringen", "Lombardei", "Limburg"], 1, "Lotharii regnum – Lothringen."),
    ]),
    step("fontenoy", "Fontenoy 841", ["fontenoy"], [
      q("Welche Schlacht 841 gilt als besonders blutig?", ["Fontenoy", "Lechfeld", "Poitiers", "Andernach"], 0, "Brüder kämpften gegeneinander."),
      q("Wer erhielt 843 den Westen?", ["Lothar I.", "Ludwig der Deutsche", "Karl der Kahle", "Heinrich I."], 2, "Westfrankenreich."),
    ]),
    step("strassburg", "Straßburger Eide", ["strassburg"], [
      q("In welchen Sprachen sind die Straßburger Eide überliefert?", ["Latein und Griechisch", "Altfranzösisch und Althochdeutsch", "Altsächsisch und Latein", "Gotisch und Fränkisch"], 1, "Frühe Zeugnisse beider Sprachen."),
      q("Wann wurden die Straßburger Eide geschworen?", ["841", "842", "843", "870"], 1, "Bündnis vor Verdun."),
    ]),
    step("verdun-843", "Verdun 843", ["verdun-843"], [
      q("Welcher Enkel Karls erhielt das Ostfrankenreich?", ["Lothar I.", "Karl der Kahle", "Ludwig der Deutsche", "Pippin II."], 2, "Ludwig der Deutsche herrschte bis 876."),
      q("Wer erhielt das Mittelreich und die Kaiserwürde?", ["Lothar I.", "Ludwig der Deutsche", "Karl der Kahle", "Arnulf"], 0, "Nach ihm ist Lothringen benannt."),
    ]),
  ],
  ostfranken: [
    step("steckbrief", "Ostfranken", ["steckbrief"], [
      q("Bis wann herrschte Ludwig der Deutsche?", ["843", "870", "876", "911"], 2, "Ostfranken nach Verdun."),
      q("Welcher Artikel vertieft Normannen und Ungarn?", ["Lex Salica", "Normannen und Ungarn", "Bonifatius", "Nebra"], 1, "Parent-Vertiefung Folge 6."),
    ]),
    step("lothringen", "Meersen und Ribemont", ["lothringen"], [
      q("Durch welche Verträge kam Lothringen weitgehend an den Osten?", ["Verdun und Aachen", "Meersen und Ribemont", "Worms und Speyer", "Prüm und Fulda"], 1, "870 und 880."),
      q("In welchen Jahren liegen Meersen und Ribemont?", ["841 und 842", "870 und 880", "911 und 919", "800 und 814"], 1, "Lothringen an den Osten."),
    ]),
    step("karolinger-ende", "911", ["karolinger-ende"], [
      q("Wer war der letzte ostfränkische Karolinger?", ["Arnulf von Kärnten", "Karl III. der Dicke", "Ludwig das Kind", "Konrad I."], 2, "Er starb 911 mit 18 Jahren."),
      q("Wen wählten die Großen 911 zum König?", ["Heinrich I.", "Konrad I.", "Otto I.", "Arnulf"], 1, "Konrad stammte aus Franken."),
    ]),
    step("ottonen", "Heinrich I.", ["ottonen"], [
      q("Wer wurde 919 erster König aus sächsischem Haus?", ["Otto I.", "Konrad I.", "Heinrich I.", "Liudolf"], 2, "Heinrich I. begründete die Dynastie der Ottonen."),
      q("Was begann 919 mit Heinrich I.?", ["Die Merowinger", "Die Ottonen", "Die Hanse", "Das Byzantinische Reich"], 1, "Sächsisches Königshaus."),
    ]),
  ],
  "normannen-ungarn": [
    step("steckbrief", "Bedrohungen", ["steckbrief"], [
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Bonifatius allein", "Ostfrankenreich", "Lex Salica", "Nebra"], 1, "Vertiefung von Folge 6."),
      q("Was stärkte die Abwehr äußerer Bedrohungen im Ostfrankenreich?", ["Die Städte", "Die regionalen Herzogtümer", "Den Papst", "Die Hanse"], 1, "Sachsen, Bayern, Schwaben, Franken und Lothringen."),
    ]),
    step("normannen", "Wikinger 845", ["normannen"], [
      q("Welche Stadt plünderten Wikinger 845?", ["Köln", "Hamburg", "Lübeck", "Trier"], 1, "Der Erzbischofssitz wurde danach nach Bremen verlegt."),
      q("Wohin wurde der Erzbischofssitz nach der Plünderung Hamburgs verlegt?", ["Köln", "Bremen", "Mainz", "Trier"], 1, "Nach 845."),
      q("Welche Flüsse befuhren normannische Flotten?", ["Nur die Donau", "Rhein und Seine", "Nur die Elbe", "Nur den Po"], 1, "Einfall über die Flüsse."),
    ]),
    step("ungarn", "Ungarn und Pressburg", ["ungarn"], [
      q("Ab wann unternahmen Ungarn Streifzüge ins Frankenreich?", ["um 750", "ab 899", "ab 1050", "ab 1241"], 1, "Die ungarischen Reiterheere waren sehr beweglich."),
      q("Wo unterlag 907 ein bayerisches Heer den Ungarn?", ["Pressburg", "Augsburg", "Wien", "Passau"], 0, "Heute Bratislava."),
    ]),
    step("herzogtuemer", "Herzogtümer", ["herzogtuemer"], [
      q("Wann unterlag das bayerische Heer bei Pressburg?", ["845", "899", "907", "919"], 2, "Ungarnkrieg der Frühzeit."),
    ]),
  ],
};

export function withCheckpoints(article) {
  const checkpoints = article.checkpoints?.length ? article.checkpoints : SEASON_01_CHECKPOINTS[article.id];
  if (!checkpoints?.length) return article;
  return {
    ...article,
    checkpoints,
    questions: checkpoints.flatMap((item) => item.questions),
  };
}
