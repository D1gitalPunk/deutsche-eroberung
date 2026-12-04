import { IMG, q, articleQuestsFrom } from "@/data/helpers";
import { withCheckpoints } from "@/data/articles/season11-checkpoints";
import { ARTICLE_EINIGUNGSVERTRAG } from "@/data/articles/einigungsvertrag";
import { ARTICLE_HAUPTSTADTBESCHLUSS } from "@/data/articles/hauptstadtbeschluss";
import { ARTICLE_BERLINER_REPUBLIK } from "@/data/articles/berliner-republik";
import { ARTICLE_REFORMEN_90ER } from "@/data/articles/reformen-90er";
import { ARTICLE_MAASTRICHT_EURO } from "@/data/articles/maastricht-euro";
import { ARTICLE_EU_ERWEITERUNG } from "@/data/articles/eu-erweiterung";
import { ARTICLE_MIGRATION_GESELLSCHAFT } from "@/data/articles/migration-gesellschaft";
import { ARTICLE_ENERGIEWENDE_KLIMA } from "@/data/articles/energiewende-klima";
import { ARTICLE_AUSSENPOLITIK_NACH_1990 } from "@/data/articles/aussenpolitik-nach-1990";

const SEO_ARTICLES = [
  ARTICLE_EINIGUNGSVERTRAG,
  ARTICLE_HAUPTSTADTBESCHLUSS,
  ARTICLE_BERLINER_REPUBLIK,
  ARTICLE_REFORMEN_90ER,
  ARTICLE_MAASTRICHT_EURO,
  ARTICLE_EU_ERWEITERUNG,
  ARTICLE_MIGRATION_GESELLSCHAFT,
  ARTICLE_ENERGIEWENDE_KLIMA,
  ARTICLE_AUSSENPOLITIK_NACH_1990,
].map(withCheckpoints);

const ep = (id, num, title, period, summary) => ({ id, num, title, period, summary });

export const SEASON_11 = {
  id: "epoche-11", num: "11", title: "Bundesrepublik heute", period: "1990 – heute", image: IMG.castle,
  focus: "Einheit, Berliner Republik, EU, Migration, Klima, Außenpolitik",
  overview: "Nach der Wiedervereinigung wuchs das vereinte Deutschland zusammen, verlegte Parlament und Regierung nach Berlin, vertiefte die europäische Integration mit Maastricht und Euro und stellt sich Herausforderungen von Migration über Klimapolitik bis zur internationalen Verantwortung.",
  episodes: [
    ep("e11-1", 1, "Wiedervereinigung vollendet", "1990/91", "Einigungsvertrag, 3. Oktober 1990, Hauptstadtbeschluss Berlin."),
    ep("e11-2", 2, "Berliner Republik", "1991 – 2000er", "Umzug Bonn→Berlin; Reformen der 90er/2000er im Überblick."),
    ep("e11-3", 3, "Europa & Euro", "1992 – 2013", "Maastricht, Euro-Einführung, EU-Erweiterung."),
    ep("e11-4", 4, "Migration & Gesellschaft", "1955 – heute", "Gastarbeiter-Erbe, Asyldebatten, Einwanderungsland."),
    ep("e11-5", 5, "Energie & Klima", "2000 – heute", "Energiewende und Klimapolitik im Überblick."),
    ep("e11-6", 6, "Deutschland in der Welt", "1990 – heute", "Außenpolitik nach 1990; NATO/UN-Einsätze; aktuelle Herausforderungen."),
  ],
  articles: [
    ...SEO_ARTICLES,
  ],
  films: [{ title: "3. Oktober 1990", status: "geplant" }, { title: "Euro-Bargeld 2002", status: "geplant" }],
  quests: [
    ...articleQuestsFrom(SEO_ARTICLES),
    { id: "q11-1", episode: "e11-1", title: "Quest: Wiedervereinigung vollendet", status: "aktiv", questions: [
      q("Wann wurde der Einigungsvertrag unterzeichnet?", ["9. November 1989", "31. August 1990", "3. Oktober 1991", "20. Juni 1991"], 1, "Vertrag BRD–DDR."),
      q("Wann trat die deutsche Einheit in Kraft?", ["9. November 1989", "3. Oktober 1990", "1. Juli 1989", "23. Mai 1949"], 1, "Tag der Deutschen Einheit."),
      q("Wie trat die DDR der Bundesrepublik bei?", ["Nur durch Volksabstimmung ohne Vertrag", "Nach Art. 23 GG a. F.", "Nur durch NATO-Beschluss", "Nur durch UN-Resolution"], 1, "Damalige Beitrittsregelung."),
      q("Wann fiel der Hauptstadtbeschluss?", ["3. Oktober 1990", "20. Juni 1991", "1. Januar 1999", "9. November 1989"], 1, "Bundestagsbeschluss."),
      q("Was beschloss der Bundestag 1991?", ["Nur Bonn als alleinige Hauptstadt ohne Berlin", "Berlin als Sitz von Parlament und Regierung", "Nur den Euro sofort", "Nur den NATO-Austritt"], 1, "Hauptstadtfrage."),
      q("Welchen Status behielt Bonn?", ["Nur Dorf ohne Bund", "Bundesstadt mit bedeutenden Einrichtungen", "Nur DDR-Hauptstadt", "Nur EU-Hauptstadt"], 1, "Aufgaben bleiben in Bonn."),
      q("Welcher Vertrag regelte die äußeren Aspekte der Einheit?", ["Elysée-Vertrag", "Zwei-plus-Vier-Vertrag", "Maastricht-Vertrag", "Versailler Vertrag"], 1, "12. September 1990."),
      q("Was ist der 3. Oktober gesetzlich?", ["Nur ein Gedenktag ohne Feiertag", "Tag der Deutschen Einheit (Feiertag)", "Nur der Mauerfall-Tag", "Nur der Grundgesetz-Tag"], 1, "Gesetzlicher Feiertag."),
    ] },
    { id: "q11-2", episode: "e11-2", title: "Quest: Berliner Republik", status: "aktiv", questions: [
      q("Was meint „Berliner Republik“?", ["Nur die DDR 1949–1990", "Die Bundesrepublik nach 1990 mit Zentrum Berlin", "Nur das Kaiserreich", "Nur die Weimarer Republik"], 1, "Publizistisch-historischer Begriff."),
      q("Wohin zogen Parlament und Teile der Regierung?", ["Nur nach Straßburg", "Von Bonn nach Berlin", "Nur nach Frankfurt", "Nur nach Leipzig"], 1, "Umzug der 1990er."),
      q("Ab wann tagte der Bundestag im Reichstagsgebäude?", ["1991 am Beschlusstag", "1999", "1989", "2002"], 1, "Ende der 1990er."),
      q("Was war die Aufgabe der Treuhandanstalt?", ["Nur den Euro einzuführen", "Privatisierung und Abwicklung volkseigener Betriebe", "Nur den Mauerbau", "Nur die NATO-Erweiterung"], 1, "Wirtschaftsumbau Ost."),
      q("Was meint „Aufbau Ost“?", ["Nur den Einigungsvertrag allein", "Transfers und Aufbauleistungen in den neuen Ländern", "Nur den Anwerbestopp 1973", "Nur Versailles 1919"], 1, "Nach 1990."),
      q("Ab wann gilt die Agenda 2010 als Reformpaket?", ["1990", "2003", "1989", "1871"], 1, "Frühe 2000er."),
      q("Wozu gehören die Hartz-Gesetze?", ["Nur zur Flottenpolitik 1898", "Zu Arbeitsmarkt- und Sozialreformen", "Nur zur Weimarer Verfassung", "Nur zum Zwei-plus-Vier-Vertrag"], 1, "Agenda-2010-Kontext."),
      q("Welchen Status behielt Bonn nach dem Umzug?", ["Keine Bundesrolle mehr", "Bundesstadt", "Nur EU-Hauptstadt", "Nur Landeshauptstadt ohne Bund"], 1, "Wichtige Einrichtungen blieben."),
    ] },
    { id: "q11-3", episode: "e11-3", title: "Quest: Europa & Euro", status: "aktiv", questions: [
      q("Wann wurde der Maastricht-Vertrag unterzeichnet?", ["1989", "1992", "2002", "1999"], 1, "7. Februar 1992."),
      q("Wann trat der Maastricht-Vertrag in Kraft?", ["1990", "1993", "2004", "1871"], 1, "1. November 1993."),
      q("Was gründete der Maastricht-Vertrag namentlich?", ["Nur den Deutschen Bund 1815", "Die Europäische Union", "Nur die Hanse", "Nur den Völkerbund 1919"], 1, "EU."),
      q("Wann wurde der Euro Buchgeld?", ["3. Oktober 1990", "1. Januar 1999", "20. Juni 1991", "9. November 1989"], 1, "Unwiderrufliche Wechselkurse."),
      q("Wann kam das Euro-Bargeld?", ["1992", "1. Januar 2002", "1990", "2011"], 1, "Scheine und Münzen."),
      q("Wann traten zehn Staaten der EU bei?", ["1992", "1. Mai 2004", "3. Oktober 1990", "1. Januar 1999"], 1, "Osterweiterung."),
      q("Welche Staaten traten 2007 bei?", ["Nur Island und Norwegen", "Rumänien und Bulgarien", "Nur Türkei und Ukraine", "Nur DDR und BRD"], 1, "Südosterweiterung."),
      q("Wann trat Kroatien der EU bei?", ["2004", "2013", "1993", "1989"], 1, "Bisher letzter Beitritt in dieser Reihe."),
    ] },
    { id: "q11-4", episode: "e11-4", title: "Quest: Migration & Gesellschaft", status: "aktiv", questions: [
      q("Wann gilt der Anwerbestopp?", ["1990", "1973", "2005", "1993"], 1, "Ende der staatlichen Anwerbung."),
      q("Was waren „Gastarbeiter“?", ["Nur Touristen ohne Arbeit", "Angeworbene Arbeitskräfte", "Nur Soldaten der NATO", "Nur Hansekaufleute"], 1, "Anwerbephase."),
      q("Mit welchem Land gab es u. a. ein Anwerbeabkommen?", ["Nur mit dem Mond", "Mit der Türkei", "Nur mit den USA allein ohne Europa", "Nur mit dem Kaiserreich"], 1, "1960er Jahre."),
      q("Was folgte oft auf die Anwerbung?", ["Sofortige Ausweisung aller", "Familiennachzug und dauerhafter Aufenthalt", "Nur Rückkehr ohne Ausnahme", "Nur der Mauerbau"], 1, "Gesellschaftlicher Wandel."),
      q("Wann war der Asylkompromiss?", ["1871", "1993", "1949", "2011"], 1, "Grundgesetzänderung Art. 16a."),
      q("Wann trat das Zuwanderungsgesetz in Kraft?", ["1990", "2005", "1973", "1989"], 1, "Steuerung und Integration."),
      q("Wie wird Deutschland faktisch oft beschrieben?", ["Nur als Auswanderungsland ohne Zuzug", "Als Einwanderungsland", "Nur als Kolonialreich 1884", "Nur als Stadtstaat"], 1, "Nachhaltige Zuwanderung."),
      q("Wie soll dieses Thema im Lernspiel behandelt werden?", ["Mit Parteipolemik", "Faktisch und sorgfältig", "Nur als Witz", "Nur ohne Daten"], 1, "Lehrbuchton."),
    ] },
    { id: "q11-5", episode: "e11-5", title: "Quest: Energie & Klima", status: "aktiv", questions: [
      q("Wann wurde das EEG beschlossen?", ["1990", "2000", "1871", "1949"], 1, "Erneuerbare-Energien-Gesetz."),
      q("Was fördert das EEG besonders?", ["Nur Kohlebergbau ohne Wandel", "Erneuerbare Energien", "Nur die D-Mark", "Nur den Limes"], 1, "Wind, Sonne u. a."),
      q("Was meint Energiewende grob?", ["Nur Rückkehr zur Dampflok 1871", "Umbau zu erneuerbaren Energien und Effizienz", "Nur den Euro", "Nur den Anwerbestopp"], 1, "Energiepolitik."),
      q("Welche Katastrophe 2011 beschleunigte den Atomausstieg?", ["Nur der Mauerfall", "Fukushima", "Nur Versailles", "Nur 1848"], 1, "Japan 2011."),
      q("Wann gingen die letzten deutschen Kernkraftwerke vom Netz?", ["1990", "2023", "1945", "1973"], 1, "Ende der Kernkraftnutzung."),
      q("Wann wurde das Pariser Klimaabkommen geschlossen?", ["1992", "2015", "2002", "1989"], 1, "Internationale Klimapolitik."),
      q("Welches Ziel gehört zur Klimapolitik?", ["Unbegrenzte Emissionen", "Minderung von Treibhausgasen", "Nur Flottenbau 1898", "Nur Hanseprivilegien"], 1, "Paris und nationale Gesetze."),
      q("Wie soll dieses Thema im Lernspiel behandelt werden?", ["Nur als Parteikampf", "Als faktischer Überblick", "Nur als Werbung", "Nur ohne Jahreszahlen"], 1, "Lehrbuchton."),
    ] },
    { id: "q11-6", episode: "e11-6", title: "Quest: Deutschland in der Welt", status: "aktiv", questions: [
      q("In welchen Bündnissen blieb das vereinte Deutschland?", ["Nur im Warschauer Pakt", "In NATO und EU", "Nur in der Hanse", "Nur im Rheinbund"], 1, "Westbindung fortgesetzt."),
      q("Was meint die Out-of-area-Debatte?", ["Nur Schulferien", "Einsätze außerhalb des klassischen NATO-Gebiets", "Nur den Euro-Bargeld-Tag", "Nur den Anwerbestopp"], 1, "1990er Jahre."),
      q("Wo war die Bundeswehr in den 1990ern u. a. im Einsatz?", ["Nur auf dem Mond", "Auf dem Balkan", "Nur in Versailles 1919", "Nur an der Varusschlacht"], 1, "Internationale Missionen."),
      q("An welcher Afghanistan-Mission beteiligte sich Deutschland?", ["Nur IFOR 1871", "ISAF", "Nur dem Wiener Kongress", "Nur der Luftbrücke 1948 allein"], 1, "Nach 2001."),
      q("Wer mandatiert Auslandseinsätze der Bundeswehr in der Regel mit?", ["Nur ein Kaiser", "Der Bundestag", "Nur die Hanse", "Nur der Reichstag 1871 allein ohne heute"], 1, "Parlamentsarmee."),
      q("Welches Prinzip prägt die deutsche Außenpolitik nach 1990 stark?", ["Isolierung ohne Bündnisse", "Multilaterale Einbindung", "Nur Kolonialpolitik 1884", "Nur Absolutismus"], 1, "UN, NATO, EU."),
      q("Was bezeichnet „Zeitenwende“ ab 2022 grob?", ["Nur den Mauerbau", "Sicherheitspolitische Neuausrichtung", "Nur das EEG 2000 allein", "Nur Maastricht 1992 ohne Kontext"], 1, "Nach dem Angriff auf die Ukraine."),
      q("Wie sollen aktuelle Herausforderungen hier genannt werden?", ["Mit Parteipolemik", "Sachlich und ohne Parteipolemik", "Nur als Witz", "Nur verschwiegen"], 1, "Lehrbuchton."),
    ] },
  ],
};
