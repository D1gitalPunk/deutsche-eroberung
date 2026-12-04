import { q } from "@/data/helpers";

const step = (id, title, sections, questions) => ({ id, title, sections, questions });

/** Four lesson steps per Saison-11 long article. Questions reuse the article's existing eight. */
export const SEASON_11_CHECKPOINTS = {
  einigungsvertrag: [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann wurde der Einigungsvertrag unterzeichnet?", ["9. November 1989", "31. August 1990", "3. Oktober 1991", "20. Juni 1991"], 1, "Vertrag BRD–DDR."),
      q("Wer unterzeichnete den Einigungsvertrag?", ["Nur die Vier Mächte allein", "Bundesrepublik und DDR", "Nur die EG-Kommission", "Nur der Bundestag ohne DDR"], 1, "Zwei deutsche Staaten."),
    ]),
    step("vertrag", "Inhalt und Beitritt", ["vertrag"], [
      q("Wie trat die DDR der Bundesrepublik bei?", ["Nur durch Volksabstimmung ohne Vertrag", "Nach Art. 23 GG a. F.", "Nur durch NATO-Beschluss", "Nur durch UN-Resolution"], 1, "Damalige Beitrittsregelung."),
      q("Was galt nach dem Beitritt auf dem Gebiet der früheren DDR?", ["Nur DDR-Verfassung weiter", "Das Grundgesetz", "Nur Besatzungsrecht 1945", "Nur das Kaiserreich-Recht"], 1, "Verfassungsordnung der Bundesrepublik."),
    ]),
    step("einheit", "3. Oktober 1990", ["einheit"], [
      q("Wann trat die deutsche Einheit in Kraft?", ["9. November 1989", "3. Oktober 1990", "1. Juli 1989", "23. Mai 1949"], 1, "Tag der Deutschen Einheit."),
      q("Was ist der 3. Oktober gesetzlich?", ["Nur ein Gedenktag ohne Feiertag", "Tag der Deutschen Einheit (Feiertag)", "Nur der Mauerfall-Tag", "Nur der Grundgesetz-Tag"], 1, "Gesetzlicher Feiertag."),
      q("Welcher Vertrag regelte die äußeren Aspekte der Einheit?", ["Elysée-Vertrag", "Zwei-plus-Vier-Vertrag", "Maastricht-Vertrag", "Versailler Vertrag"], 1, "12. September 1990."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wozu gehört der Einigungsvertrag in dieser Saison?", ["Nur Weimar 1919", "Folge 1: Wiedervereinigung vollendet", "Nur Kaiserreich 1871", "Nur Hanse"], 1, "Einstieg Saison 11."),
    ]),
  ],
  hauptstadtbeschluss: [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann fiel der Hauptstadtbeschluss?", ["3. Oktober 1990", "20. Juni 1991", "1. Januar 1999", "9. November 1989"], 1, "Bundestagsbeschluss."),
      q("Was beschloss der Bundestag 1991?", ["Nur Bonn als alleinige Hauptstadt ohne Berlin", "Berlin als Sitz von Parlament und Regierung", "Nur den Euro sofort", "Nur den NATO-Austritt"], 1, "Hauptstadtfrage."),
    ]),
    step("abstimmung", "Die Abstimmung 1991", ["abstimmung"], [
      q("Wie war die Mehrheit bei der Abstimmung?", ["Einstimmig ohne Debatte", "Knapp", "Nur durch Volksentscheid", "Nur durch Bundesrat allein"], 1, "Lange Debatte, knappe Mehrheit."),
      q("Was symbolisierte der Beschluss politisch?", ["Nur Rückkehr zum Kaiserreich", "Den Schritt zur Berliner Republik", "Nur den Mauerbau", "Nur den Anwerbestopp"], 1, "Nach der Einheit."),
    ]),
    step("bonn", "Bonn als Bundesstadt", ["bonn"], [
      q("Welchen Status behielt Bonn?", ["Nur Dorf ohne Bund", "Bundesstadt mit bedeutenden Einrichtungen", "Nur DDR-Hauptstadt", "Nur EU-Hauptstadt"], 1, "Aufgaben bleiben in Bonn."),
      q("Welches Gesetz regelte 1994 die Verteilung mit?", ["Nur Versailler Vertrag", "Berlin/Bonn-Gesetz", "Nur Maastricht allein", "Nur Einigungsvertrag ohne Bonn"], 1, "Umsetzung des Beschlusses."),
      q("Ab wann tagte der Bundestag im Reichstagsgebäude in Berlin?", ["1991 sofort am Beschlussabend", "1999", "1949", "1989"], 1, "Umzug Ende der 1990er."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört der Hauptstadtbeschluss?", ["Nur Euro-Einführung", "Einigungsvertrag / Wiedervereinigung vollendet", "Nur Energiewende", "Nur Weimar"], 1, "Vertiefung Folge 1."),
    ]),
  ],
  "berliner-republik": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Was meint „Berliner Republik“?", ["Nur die DDR 1949–1990", "Die Bundesrepublik nach 1990 mit Zentrum Berlin", "Nur das Kaiserreich", "Nur die Weimarer Republik"], 1, "Publizistisch-historischer Begriff."),
      q("Wann fiel der politische Startschuss zum Umzug?", ["Hauptstadtbeschluss 1991", "Nur 1871", "Nur 1949 ohne Debatte", "Nur 2011"], 1, "20. Juni 1991."),
    ]),
    step("umzug", "Umzug Bonn → Berlin", ["umzug"], [
      q("Wohin zogen Parlament und Teile der Regierung?", ["Nur nach Straßburg", "Von Bonn nach Berlin", "Nur nach Frankfurt", "Nur nach Leipzig"], 1, "Umzug der 1990er."),
      q("Ab wann tagte der Bundestag im Reichstagsgebäude?", ["1991 am Beschlusstag", "1999", "1989", "2002"], 1, "Ende der 1990er."),
      q("Wie verlief der Umzug zeitlich?", ["An einem Tag 1990", "Schrittweise über die 1990er Jahre", "Erst 2020", "Nur im 19. Jahrhundert"], 1, "Langer Prozess."),
    ]),
    step("wandel", "Politischer Wandel", ["wandel"], [
      q("Welchen Status behielt Bonn?", ["Keine Bundesrolle mehr", "Bundesstadt", "Nur EU-Hauptstadt", "Nur Landeshauptstadt ohne Bund"], 1, "Wichtige Einrichtungen blieben."),
      q("Was veränderte sich mit dem Umzug auch?", ["Nur das Wetter", "Medien- und politische Öffentlichkeit", "Nur die Hanseprivilegien", "Nur das Grundgesetz-Datum 1949"], 1, "Konzentration auf Berlin."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was folgt als Vertiefung zu dieser Folge?", ["Nur Neandertaler", "Reformen der 90er und 2000er", "Nur Varusschlacht", "Nur Versailles 1919"], 1, "Nächster Artikel."),
    ]),
  ],
  "reformen-90er": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Was war die Aufgabe der Treuhandanstalt?", ["Nur den Euro einzuführen", "Privatisierung und Abwicklung volkseigener Betriebe", "Nur den Mauerbau", "Nur die NATO-Erweiterung"], 1, "Wirtschaftsumbau Ost."),
      q("Ab wann gilt die Agenda 2010 als Reformpaket?", ["1990", "2003", "1989", "1871"], 1, "Frühe 2000er."),
    ]),
    step("aufbau-ost", "Treuhand und Aufbau Ost", ["aufbau-ost"], [
      q("Was meint „Aufbau Ost“?", ["Nur den Einigungsvertrag allein", "Transfers und Aufbauleistungen in den neuen Ländern", "Nur den Anwerbestopp 1973", "Nur Versailles 1919"], 1, "Nach 1990."),
      q("Welches Problem war in den neuen Ländern besonders groß?", ["Keine Arbeitslosigkeit", "Hohe Arbeitslosigkeit", "Nur Goldstandard", "Nur Hanseprivilegien"], 1, "Nach Betriebsschließungen."),
    ]),
    step("agenda", "Agenda 2010 und Hartz-Reformen", ["agenda"], [
      q("Wozu gehören die Hartz-Gesetze?", ["Nur zur Flottenpolitik 1898", "Zu Arbeitsmarkt- und Sozialreformen", "Nur zur Weimarer Verfassung", "Nur zum Zwei-plus-Vier-Vertrag"], 1, "Agenda-2010-Kontext."),
      q("Was veränderten die Hartz-Reformen u. a.?", ["Nur die Hauptstadt 1871", "Arbeitsvermittlung und Grundsicherung", "Nur den Limes", "Nur den Reichstag 1848"], 1, "Sozialstaatsumbau."),
      q("Wie sollen die Reformen hier behandelt werden?", ["Nur als Parteipolemik", "Faktisch und überblicksartig", "Nur als Fiktion", "Nur ohne Daten"], 1, "Lehrbuchton."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Nur Energiewende", "Berliner Republik", "Nur Neandertaler", "Nur Varusschlacht"], 1, "Vertiefung Folge 2."),
    ]),
  ],
  "maastricht-euro": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann wurde der Maastricht-Vertrag unterzeichnet?", ["1989", "1992", "2002", "1999"], 1, "7. Februar 1992."),
      q("Wann trat der Maastricht-Vertrag in Kraft?", ["1990", "1993", "2004", "1871"], 1, "1. November 1993."),
    ]),
    step("maastricht", "Vertrag von Maastricht", ["maastricht"], [
      q("Was gründete der Maastricht-Vertrag namentlich?", ["Nur den Deutschen Bund 1815", "Die Europäische Union", "Nur die Hanse", "Nur den Völkerbund 1919"], 1, "EU."),
      q("Wozu gehörte Maastricht auch?", ["Nur zum Mauerbau", "Zum Weg in die Wirtschafts- und Währungsunion", "Nur zur Varusschlacht", "Nur zu 1848"], 1, "WWU."),
    ]),
    step("euro", "Einführung des Euro", ["euro"], [
      q("Wann wurde der Euro Buchgeld?", ["3. Oktober 1990", "1. Januar 1999", "20. Juni 1991", "9. November 1989"], 1, "Unwiderrufliche Wechselkurse."),
      q("Wann kam das Euro-Bargeld?", ["1992", "1. Januar 2002", "1990", "2011"], 1, "Scheine und Münzen."),
      q("Was löste der Euro in Deutschland als Bargeld ab?", ["Nur den Taler 1519", "Die D-Mark", "Nur Reichsmark 1923", "Nur den Euro selbst"], 1, "Währungsumstellung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Führten alle EU-Staaten den Euro ein?", ["Ja, alle sofort 1999", "Nein, nicht alle EU-Staaten", "Nur Deutschland allein weltweit", "Nur die Schweiz"], 1, "Eurozone ≠ gesamte EU."),
    ]),
  ],
  "eu-erweiterung": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann traten zehn Staaten der EU bei?", ["1992", "1. Mai 2004", "3. Oktober 1990", "1. Januar 1999"], 1, "Osterweiterung."),
      q("Wie viele Staaten traten am 1. Mai 2004 bei?", ["Zwei", "Zehn", "Fünfzig", "Genau einer"], 1, "Größte Erweiterungsrunde."),
    ]),
    step("2004", "Die Erweiterung 2004", ["2004"], [
      q("Welches Land gehörte zur Erweiterungsrunde 2004?", ["Nur die Schweiz", "Polen", "Nur die USA", "Nur Russland"], 1, "Mittelosteuropa."),
      q("Was prüfen die Kopenhagener Kriterien u. a.?", ["Nur die Flottengröße 1898", "Demokratie, Marktwirtschaft, Rechtsübernahme", "Nur den Mauerbau", "Nur den Goldstandard"], 1, "Beitrittsvoraussetzungen."),
    ]),
    step("folgen", "Weitere Beitritte und Folgen", ["folgen"], [
      q("Welche Staaten traten 2007 bei?", ["Nur Island und Norwegen", "Rumänien und Bulgarien", "Nur Türkei und Ukraine", "Nur DDR und BRD"], 1, "Südosterweiterung."),
      q("Wann trat Kroatien der EU bei?", ["2004", "2013", "1993", "1989"], 1, "Bisher letzter Beitritt in dieser Reihe."),
      q("Was vergrößerte die Erweiterung besonders?", ["Nur das Kaiserreich", "Den EU-Binnenmarkt", "Nur die Hanse", "Nur den Limes"], 1, "Wirtschaftsraum."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört die Erweiterung?", ["Nur Energiewende", "Maastricht und Euro", "Nur Novemberrevolution", "Nur Bandkeramik"], 1, "Vertiefung Folge 3."),
    ]),
  ],
  "migration-gesellschaft": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann gilt der Anwerbestopp?", ["1990", "1973", "2005", "1993"], 1, "Ende der staatlichen Anwerbung."),
      q("Was waren „Gastarbeiter“?", ["Nur Touristen ohne Arbeit", "Angeworbene Arbeitskräfte", "Nur Soldaten der NATO", "Nur Hansekaufleute"], 1, "Anwerbephase."),
    ]),
    step("gastarbeiter", "Gastarbeiter-Erbe", ["gastarbeiter"], [
      q("Mit welchem Land gab es u. a. ein Anwerbeabkommen?", ["Nur mit dem Mond", "Mit der Türkei", "Nur mit den USA allein ohne Europa", "Nur mit dem Kaiserreich"], 1, "1960er Jahre."),
      q("Was folgte oft auf die Anwerbung?", ["Sofortige Ausweisung aller", "Familiennachzug und dauerhafter Aufenthalt", "Nur Rückkehr ohne Ausnahme", "Nur der Mauerbau"], 1, "Gesellschaftlicher Wandel."),
    ]),
    step("asyl", "Asyldebatten und Zuwanderungsrecht", ["asyl"], [
      q("Wann war der Asylkompromiss?", ["1871", "1993", "1949", "2011"], 1, "Grundgesetzänderung Art. 16a."),
      q("Wann trat das Zuwanderungsgesetz in Kraft?", ["1990", "2005", "1973", "1989"], 1, "Steuerung und Integration."),
      q("Wie wird Deutschland faktisch oft beschrieben?", ["Nur als Auswanderungsland ohne Zuzug", "Als Einwanderungsland", "Nur als Kolonialreich 1884", "Nur als Stadtstaat"], 1, "Nachhaltige Zuwanderung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wie soll dieses Thema hier behandelt werden?", ["Mit Parteipolemik", "Faktisch und sorgfältig", "Nur als Witz", "Nur ohne Daten"], 1, "Lehrbuchton."),
    ]),
  ],
  "energiewende-klima": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann wurde das EEG beschlossen?", ["1990", "2000", "1871", "1949"], 1, "Erneuerbare-Energien-Gesetz."),
      q("Was fördert das EEG besonders?", ["Nur Kohlebergbau ohne Wandel", "Erneuerbare Energien", "Nur die D-Mark", "Nur den Limes"], 1, "Wind, Sonne u. a."),
    ]),
    step("eeg", "EEG und erneuerbare Energien", ["eeg"], [
      q("Was meint Energiewende grob?", ["Nur Rückkehr zur Dampflok 1871", "Umbau zu erneuerbaren Energien und Effizienz", "Nur den Euro", "Nur den Anwerbestopp"], 1, "Energiepolitik."),
      q("Welches Ziel gehört zur Klimapolitik?", ["Unbegrenzte Emissionen", "Minderung von Treibhausgasen", "Nur Flottenbau 1898", "Nur Hanseprivilegien"], 1, "Paris und nationale Gesetze."),
    ]),
    step("atom-klima", "Atomausstieg und Klimapolitik", ["atom-klima"], [
      q("Welche Katastrophe 2011 beschleunigte den Atomausstieg?", ["Nur der Mauerfall", "Fukushima", "Nur Versailles", "Nur 1848"], 1, "Japan 2011."),
      q("Wann wurde das Pariser Klimaabkommen geschlossen?", ["1992", "2015", "2002", "1989"], 1, "Internationale Klimapolitik."),
      q("Wann gingen die letzten deutschen Kernkraftwerke vom Netz?", ["1990", "2023", "1945", "1973"], 1, "Ende der Kernkraftnutzung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wie soll dieses Thema hier behandelt werden?", ["Nur als Parteikampf", "Als faktischer Überblick", "Nur als Werbung", "Nur ohne Jahreszahlen"], 1, "Lehrbuchton."),
    ]),
  ],
  "aussenpolitik-nach-1990": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("In welchen Bündnissen blieb das vereinte Deutschland?", ["Nur im Warschauer Pakt", "In NATO und EU", "Nur in der Hanse", "Nur im Rheinbund"], 1, "Westbindung fortgesetzt."),
      q("Welches Prinzip prägt die deutsche Außenpolitik nach 1990 stark?", ["Isolierung ohne Bündnisse", "Multilaterale Einbindung", "Nur Kolonialpolitik 1884", "Nur Absolutismus"], 1, "UN, NATO, EU."),
    ]),
    step("buendnisse", "NATO, EU und Out-of-area", ["buendnisse"], [
      q("Was meint die Out-of-area-Debatte?", ["Nur Schulferien", "Einsätze außerhalb des klassischen NATO-Gebiets", "Nur den Euro-Bargeld-Tag", "Nur den Anwerbestopp"], 1, "1990er Jahre."),
      q("Wer mandatiert Auslandseinsätze der Bundeswehr in der Regel mit?", ["Nur ein Kaiser", "Der Bundestag", "Nur die Hanse", "Nur der Reichstag 1871 allein ohne heute"], 1, "Parlamentsarmee."),
    ]),
    step("einsaetze", "Einsätze und aktuelle Herausforderungen", ["einsaetze"], [
      q("Wo war die Bundeswehr in den 1990ern u. a. im Einsatz?", ["Nur auf dem Mond", "Auf dem Balkan", "Nur in Versailles 1919", "Nur an der Varusschlacht"], 1, "Internationale Missionen."),
      q("An welcher Afghanistan-Mission beteiligte sich Deutschland?", ["Nur IFOR 1871", "ISAF", "Nur dem Wiener Kongress", "Nur der Luftbrücke 1948 allein"], 1, "Nach 2001."),
      q("Was bezeichnet „Zeitenwende“ ab 2022 grob?", ["Nur den Mauerbau", "Sicherheitspolitische Neuausrichtung", "Nur das EEG 2000 allein", "Nur Maastricht 1992 ohne Kontext"], 1, "Nach dem Angriff auf die Ukraine."),
    ]),
    step("weiter", "Bilanz", ["weiter"], [
      q("Wie sollen aktuelle Herausforderungen hier genannt werden?", ["Mit Parteipolemik", "Sachlich und ohne Parteipolemik", "Nur als Witz", "Nur verschwiegen"], 1, "Lehrbuchton."),
    ]),
  ],
};

export function withCheckpoints(article) {
  const checkpoints = article.checkpoints?.length ? article.checkpoints : SEASON_11_CHECKPOINTS[article.id];
  if (!checkpoints?.length) return article;
  return {
    ...article,
    checkpoints,
    questions: checkpoints.flatMap((item) => item.questions),
  };
}
