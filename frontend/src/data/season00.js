import { IMG, q, articleQuestsFrom } from "@/data/helpers";
import { ARTICLE_NEANDERTALER } from "@/data/articles/neandertaler";
import { ARTICLE_EISZEITKUNST } from "@/data/articles/eiszeitkunst";
import { ARTICLE_BANDKERAMIK } from "@/data/articles/bandkeramik";
import { ARTICLE_NEBRA } from "@/data/articles/nebra";
import { ARTICLE_KELTEN } from "@/data/articles/kelten";
import { ARTICLE_GERMANEN } from "@/data/articles/germanen";
import { ARTICLE_KIMBERN_CAESAR } from "@/data/articles/kimbern-caesar";
import { ARTICLE_VARUSSCHLACHT } from "@/data/articles/varusschlacht";
import { ARTICLE_LIMES } from "@/data/articles/limes";
import { ARTICLE_ROEMERSTAEDTE } from "@/data/articles/roemerstaedte";
import { ARTICLE_KOELN_321 } from "@/data/articles/koeln-321";
import { ARTICLE_VOELKERWANDERUNG } from "@/data/articles/voelkerwanderung";
import { ARTICLE_BURGUNDER } from "@/data/articles/burgunder";

const SEO_ARTICLES = [
  ARTICLE_NEANDERTALER,
  ARTICLE_EISZEITKUNST,
  ARTICLE_BANDKERAMIK,
  ARTICLE_NEBRA,
  ARTICLE_KELTEN,
  ARTICLE_GERMANEN,
  ARTICLE_KIMBERN_CAESAR,
  ARTICLE_VARUSSCHLACHT,
  ARTICLE_LIMES,
  ARTICLE_ROEMERSTAEDTE,
  ARTICLE_KOELN_321,
  ARTICLE_VOELKERWANDERUNG,
  ARTICLE_BURGUNDER,
];

const ep = (id, num, title, period, summary) => ({ id, num, title, period, summary });

export const SEASON_00 = {
  id: "epoche-00", num: "00", title: "Vorgeschichte & Germanen", period: "Vorgeschichte – ca. 500", image: IMG.forest,
  focus: "Steinzeit, Kelten, Germanen, Kontakt mit Rom, Varusschlacht, Völkerwanderung",
  overview: "Lange bevor es ein „Deutschland“ gab, lebten in Mitteleuropa Jäger, Bauern und später keltische und germanische Gruppen. Die Begegnung mit dem Römischen Reich prägte die Region über Jahrhunderte: Handel, Krieg und kultureller Austausch entlang von Rhein, Donau und Limes. Mit der Völkerwanderung zerfielen alte Ordnungen – und neue Reiche entstanden.",
  episodes: [
    ep("e00-1", 1, "Jäger, Sammler, erste Bauern", "ca. 600.000 – 2200 v. Chr.", "Vom Neandertaler bis zu den ersten Dörfern der Bandkeramiker."),
    ep("e00-2", 2, "Bronze, Eisen und Kelten", "ca. 2200 – 50 v. Chr.", "Himmelsscheibe, Fürstengräber und keltische Städte."),
    ep("e00-3", 3, "Die Germanen im Blick Roms", "ca. 120 v. Chr. – 100 n. Chr.", "Kimbern, Caesar am Rhein und Tacitus’ Germania."),
    ep("e00-4", 4, "Varusschlacht & Limes", "9 – 260 n. Chr.", "Die Niederlage im Teutoburger Wald und eine 550 km lange Grenze."),
    ep("e00-5", 5, "Römerstädte an Rhein und Donau", "1. – 4. Jh. n. Chr.", "Trier, Köln, Mainz, Augsburg – Leben in der Provinz."),
    ep("e00-6", 6, "Völkerwanderung & Ende Westroms", "375 – 476 n. Chr.", "Hunnen, Goten, Burgunder und der Fall Roms."),
  ],
  articles: [
    ...SEO_ARTICLES,
  ],
  films: [{ title: "Rom und die Germanen – Leben am Limes", status: "geplant", durationSec: 120, beatSec: 15 }, { title: "Die Himmelsscheibe in 2 Minuten", status: "geplant", durationSec: 120, beatSec: 15 }],
  quests: [
    ...articleQuestsFrom(SEO_ARTICLES),
    { id: "q00-1", episode: "e00-1", title: "Quest: Höhlen & Langhäuser", status: "aktiv", questions: [
      q("Wo wurde der namensgebende Neandertaler gefunden?", ["Bei Heidelberg", "Bei Düsseldorf", "Bei Ulm", "Bei Halle"], 1, "1856 im Neandertal bei Mettmann, nahe Düsseldorf."),
      q("Woraus besteht die „Venus vom Hohle Fels“?", ["Bronze", "Ton", "Mammutelfenbein", "Holz"], 2, "Die rund 40.000 Jahre alte Figur ist aus Mammutelfenbein geschnitzt."),
      q("In welcher Region liegen die Höhlen mit der ältesten Eiszeitkunst?", ["Harz", "Schwäbische Alb", "Eifel", "Erzgebirge"], 1, "Seit 2017 UNESCO-Welterbe."),
      q("Welcher Fund bei Heidelberg gehört zu den ältesten Menschenfunden Europas?", ["Der Unterkiefer von Mauer", "Der Ötzi", "Die Schöninger Speere", "Das Talheimer Grab"], 0, "Rund 600.000 Jahre alt, Typusexemplar des Homo heidelbergensis."),
      q("Was sind die Schöninger Speere?", ["Römische Waffen", "Uralte hölzerne Jagdwaffen", "Keltische Lanzen", "Mittelalterliche Turnierlanzen"], 1, "Sie zählen zu den ältesten vollständig erhaltenen Jagdwaffen der Welt."),
      q("Wann erreichte die Landwirtschaft Mitteleuropa ungefähr?", ["um 10.000 v. Chr.", "um 5500 v. Chr.", "um 2000 v. Chr.", "um 500 v. Chr."], 1, "Mit den Bandkeramikern begann die Jungsteinzeit."),
      q("Woher hat die Linearbandkeramik ihren Namen?", ["Von ihren Waffen", "Von verzierten Tongefäßen", "Von Hausformen", "Von Grabhügeln"], 1, "Die Gefäße tragen bandförmige Linienmuster."),
      q("Wie wohnten die ersten Bauern Mitteleuropas typischerweise?", ["In Höhlen", "In Zelten", "In Langhäusern", "In Pfahlbauten aus Stein"], 2, "Langhäuser bis über 30 m Länge waren typisch."),
    ] },
    { id: "q00-2", episode: "e00-2", title: "Quest: Himmelsscheibe & Keltenfürsten", status: "aktiv", questions: [
      q("Wie alt ist die Himmelsscheibe von Nebra ungefähr?", ["800 Jahre", "2000 Jahre", "3600 Jahre", "10.000 Jahre"], 2, "Sie stammt aus der frühen Bronzezeit."),
      q("In welchem Bundesland wurde die Himmelsscheibe gefunden?", ["Bayern", "Sachsen-Anhalt", "Hessen", "Thüringen"], 1, "Auf dem Mittelberg bei Nebra."),
      q("Wie gelangte die Scheibe in staatliche Hände?", ["Durch eine Schulgrabung", "Durch eine Polizeiaktion 2002", "Durch eine Erbschaft", "Durch einen Kauf in London"], 1, "Raubgräber hatten sie 1999 gefunden; 2002 wurde sie in Basel sichergestellt."),
      q("Welche Sterngruppe zeigt die Scheibe vermutlich?", ["Großer Wagen", "Orion", "Plejaden", "Kreuz des Südens"], 2, "Die Gruppe aus sieben Punkten wird meist als Plejaden gedeutet."),
      q("Was ist die Heuneburg?", ["Eine Römerstadt", "Ein frühkeltischer Fürstensitz an der Donau", "Eine Stauferburg", "Ein Kloster"], 1, "Im 6. Jh. v. Chr. eines der wichtigsten Zentren nördlich der Alpen."),
      q("Welches ungewöhnliche Möbelstück fand man im Fürstengrab von Hochdorf?", ["Einen Thron aus Gold", "Eine bronzene Liege", "Einen Spiegel aus Glas", "Ein Bett aus Elfenbein"], 1, "Der Tote lag auf einer Bronzeliege mit Rädchen."),
      q("Wie nennt man große befestigte Keltensiedlungen?", ["Kastelle", "Pfalzen", "Oppida", "Vici"], 2, "Ein bekanntes Oppidum ist Manching in Bayern."),
      q("Welches Metall gab der Eisenzeit vor allem den Namen?", ["Kupfer", "Eisen", "Zinn", "Gold"], 1, "In Mitteleuropa beginnt sie um 800 v. Chr. (Hallstattzeit)."),
    ] },
    { id: "q00-3", episode: "e00-3", title: "Quest: Germanen & Römer", status: "aktiv", questions: [
      q("Wer prägte den Begriff „Germanen“ maßgeblich?", ["Die Germanen selbst", "Römische Autoren", "Mönche des Mittelalters", "Humanisten der Renaissance"], 1, "Vor allem Caesar und Tacitus verwendeten ihn als Sammelbegriff."),
      q("Wie heißt das Werk des Tacitus über die Germanen?", ["Annales", "Germania", "De bello Gallico", "Historia Francorum"], 1, "Es entstand 98 n. Chr."),
      q("Welche Gruppen zogen ab 113 v. Chr. durch Europa und besiegten römische Heere?", ["Franken und Sachsen", "Kimbern und Teutonen", "Goten und Vandalen", "Hunnen und Awaren"], 1, "Sie besiegten Rom u. a. bei Noreia und Arausio."),
      q("Welcher römische Feldherr besiegte Kimbern und Teutonen?", ["Julius Caesar", "Gaius Marius", "Germanicus", "Drusus"], 1, "Marius siegte 102 und 101 v. Chr."),
      q("In welchem Werk beschreibt Caesar den Rhein als Grenze?", ["De bello Gallico", "Germania", "Res Gestae", "Naturalis historia"], 0, "Caesars Bericht über den Gallischen Krieg."),
      q("Warum ließ Caesar 55 v. Chr. eine Rheinbrücke bauen?", ["Für den Handel", "Als Machtdemonstration", "Für eine Stadtgründung", "Zur Flucht"], 1, "Er überquerte den Rhein kurz und ließ die Brücke wieder abreißen."),
      q("Welcher Stamm gehörte NICHT zu den sogenannten Germanen?", ["Cherusker", "Chatten", "Sueben", "Helvetier"], 3, "Die Helvetier waren ein keltischer Stamm im heutigen Schweizer Mittelland."),
      q("Seit wann setzte man Germanen und Deutsche gleich?", ["Seit der Antike", "Seit Karl dem Großen", "Vor allem seit dem 19. Jahrhundert", "Erst seit 1990"], 2, "Die Gleichsetzung ist eine Konstruktion des Nationalismus."),
    ] },
    { id: "q00-4", episode: "e00-4", title: "Quest: Teutoburger Wald", status: "aktiv", questions: [
      q("In welchem Jahr fand die Varusschlacht statt?", ["55 v. Chr.", "9 n. Chr.", "69 n. Chr.", "260 n. Chr."], 1, "Im Herbst 9 n. Chr."),
      q("Welchem Stamm gehörte Arminius an?", ["Chatten", "Cherusker", "Sueben", "Friesen"], 1, "Arminius hatte zuvor im römischen Heer gedient."),
      q("Wie viele Legionen wurden vernichtet?", ["Eine", "Zwei", "Drei", "Fünf"], 2, "Die Legionen XVII, XVIII und XIX."),
      q("Wo vermutet die Forschung heute den Schlachtort?", ["Detmold", "Kalkriese bei Osnabrück", "Xanten", "Haltern"], 1, "Seit 1987 wurden dort zahlreiche römische Funde gemacht."),
      q("Wann wurde das Hermannsdenkmal eingeweiht?", ["1648", "1815", "1875", "1933"], 2, "Ausdruck des Nationalismus im jungen Kaiserreich."),
      q("Wie lang war der Obergermanisch-Raetische Limes?", ["ca. 50 km", "ca. 550 km", "ca. 1500 km", "ca. 5000 km"], 1, "Er verlief zwischen Rhein und Donau."),
      q("Welches rekonstruierte Kastell liegt im Taunus?", ["Saalburg", "Wartburg", "Marksburg", "Hohenzollern"], 0, "Die Saalburg wurde um 1900 auf Wunsch Wilhelms II. rekonstruiert."),
      q("Wann gaben die Römer das Gebiet jenseits des Limes auf?", ["um 50 n. Chr.", "um 160 n. Chr.", "um 260 n. Chr.", "um 476 n. Chr."], 2, "Man spricht vom „Limesfall“."),
    ] },
    { id: "q00-5", episode: "e00-5", title: "Quest: Leben in der Provinz", status: "aktiv", questions: [
      q("Welche heutige Stadt hieß Mogontiacum?", ["Mainz", "Trier", "Bonn", "Regensburg"], 0, "Ein wichtiger Legionsstandort am Rhein."),
      q("Welche Stadt war im 4. Jahrhundert zeitweise Kaiserresidenz?", ["Köln", "Augsburg", "Trier", "Xanten"], 2, "Konstantin der Große residierte dort."),
      q("Welches berühmte römische Stadttor steht in Trier?", ["Brandenburger Tor", "Porta Nigra", "Holstentor", "Porta Praetoria"], 1, "Das „schwarze Tor“ entstand um 170 n. Chr."),
      q("Wann erhielt Köln römisches Stadtrecht?", ["15 v. Chr.", "50 n. Chr.", "212 n. Chr.", "310 n. Chr."], 1, "Benannt nach Agrippina, der Frau des Kaisers Claudius."),
      q("Was belegt der Erlass Konstantins von 321?", ["Den Bau des Kölner Doms", "Jüdisches Leben in Köln", "Die Gründung Triers", "Das Ende des Limes"], 1, "Ältester Beleg jüdischen Lebens nördlich der Alpen."),
      q("Welches Jubiläum wurde 2021 deshalb gefeiert?", ["1000 Jahre Köln", "1700 Jahre jüdisches Leben in Deutschland", "2000 Jahre Varusschlacht", "500 Jahre Reformation"], 1, "Mit über 1000 Veranstaltungen bundesweit."),
      q("Wie hieß Augsburg in römischer Zeit?", ["Augusta Treverorum", "Augusta Vindelicum", "Castra Regina", "Colonia Ulpia"], 1, "Hauptstadt der Provinz Raetien."),
      q("Welches Getränk brachten die Römer verstärkt an Mosel und Rhein?", ["Bier", "Wein", "Kaffee", "Met"], 1, "Römer förderten den Weinbau an der Mosel."),
    ] },
    { id: "q00-6", episode: "e00-6", title: "Quest: Ende eines Weltreichs", status: "aktiv", questions: [
      q("Welches Volk löste um 375 große Wanderungen aus?", ["Hunnen", "Franken", "Sachsen", "Wikinger"], 0, "Die Hunnen drangen aus der Steppe nach Westen vor."),
      q("Wann wurde Rom von den Westgoten geplündert?", ["378", "410", "455", "476"], 1, "Unter ihrem König Alarich."),
      q("Was geschah in der Neujahrsnacht 406/407?", ["Rom fiel", "Vandalen, Sueben und Alanen überquerten den Rhein", "Attila starb", "Chlodwig wurde getauft"], 1, "Ein Wendepunkt für die römische Rheingrenze."),
      q("Wo besiegten die Goten 378 ein römisches Heer?", ["Adrianopel", "Tours", "Ravenna", "Mailand"], 0, "Kaiser Valens fiel in der Schlacht."),
      q("Welche Sage hat ihren historischen Kern im Untergang der Burgunder 436?", ["Artussage", "Nibelungenlied", "Rolandslied", "Beowulf"], 1, "Die Burgunder herrschten wohl um Worms."),
      q("Wer setzte 476 den letzten weströmischen Kaiser ab?", ["Attila", "Odoaker", "Theoderich", "Alarich"], 1, "Romulus Augustulus wurde abgesetzt."),
      q("Gegen wen kämpfte Attila 451 auf den Katalaunischen Feldern?", ["Gegen Römer und Westgoten", "Gegen Franken allein", "Gegen Byzanz", "Gegen die Vandalen"], 0, "Der römische Feldherr Aetius führte die Koalition."),
      q("Welches Jahr gilt traditionell als Ende des Weströmischen Reiches?", ["410", "455", "476", "511"], 2, "Mit der Absetzung des Romulus Augustulus."),
    ] },
  ],
};
