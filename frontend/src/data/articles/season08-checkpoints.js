import { q } from "@/data/helpers";

const step = (id, title, sections, questions) => ({ id, title, sections, questions });

/** Four lesson steps per Saison-08 long article. Questions reuse the article's existing eight. */
export const SEASON_08_CHECKPOINTS = {
  novemberrevolution: [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann wurde in Berlin die Republik ausgerufen?", ["1871", "9. November 1918", "30. Januar 1933", "1949"], 1, "Höhepunkt der Novemberrevolution."),
      q("Wer verlor 1918 den deutschen Kaiserthron?", ["Wilhelm I.", "Wilhelm II.", "Friedrich III. erneut", "Franz II."], 1, "Ende der Monarchie."),
    ]),
    step("abdankung", "Abdankung und Republik", ["abdankung"], [
      q("Was löste die Revolution mit aus?", ["Nur der Wiener Kongress", "Matrosenaufstand in Kiel und Kriegsende", "Nur die Goldene Bulle", "Nur 1848 ohne Krieg"], 1, "November 1918."),
      q("Was folgte politisch auf die Monarchie?", ["Sofort die NS-Diktatur 1918", "Der Weg zur Weimarer Republik", "Nur der Deutsche Bund 1815", "Nur das Kaiserreich erneut"], 1, "Erste deutsche Demokratie."),
    ]),
    step("raete", "Räte und Übergang", ["raete"], [
      q("Was entstanden vielerorts 1918/19?", ["Nur Fürstenhöfe neu", "Arbeiter- und Soldatenräte", "Nur die Hanse", "Nur der Rheinbund"], 1, "Übergangsorgane der Revolution."),
      q("Wie hieß die provisorische Reichsregierung?", ["Nur der Bundesrat 1871", "Rat der Volksbeauftragten", "Nur der Wiener Kongress", "Nur der Reichstag 1848"], 1, "Nach dem 10. November 1918."),
      q("Wann wurde die Nationalversammlung gewählt?", ["1914", "Januar 1919", "1933", "1945"], 1, "Verfassunggebende Versammlung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wo tagte die Nationalversammlung 1919?", ["Nur in Königsberg", "In Weimar", "Nur in Versailles", "Nur in London"], 1, "Name der Republik."),
    ]),
  ],
  "weimarer-verfassung": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann trat die Weimarer Verfassung in Kraft?", ["1871", "11. August 1919", "30. Januar 1933", "1949"], 1, "Weimarer Reichsverfassung."),
      q("Wer wurde erster Reichspräsident?", ["Wilhelm II.", "Friedrich Ebert", "Hitler 1919", "Adenauer"], 1, "SPD; gewählt von der Nationalversammlung."),
    ]),
    step("ordnung", "Politische Ordnung", ["ordnung"], [
      q("Welches Organ war das Parlament?", ["Nur der Bundestag 1949", "Der Reichstag", "Nur der Bundesrat des Kaiserreichs", "Nur der Wiener Kongress"], 1, "Gewähltes Parlament."),
      q("Was verbürgte die Verfassung u. a.?", ["Nur Adelsprivilegien", "Grundrechte", "Nur Kolonialrecht allein", "Nur Kriegsrecht ohne Rechte"], 1, "Katalog von Grundrechten."),
      q("Ab wann hatten Frauen das Wahlrecht im Reich?", ["Nur 1949", "1918/19", "1871", "1815"], 1, "Mit der Republik."),
    ]),
    step("artikel-48", "Artikel 48", ["artikel-48"], [
      q("Was erlaubte Artikel 48?", ["Nur Schulferien", "Notverordnungen des Reichspräsidenten", "Nur die Hanse", "Nur Königswahl"], 1, "Notstandsartikel."),
      q("Wo wurde die Verfassung beraten?", ["Nur in Versailles", "In Weimar", "Nur in London", "Nur in Moskau"], 1, "Nationalversammlung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört die Verfassung?", ["Versailles allein", "Novemberrevolution & Republik", "Nur Goldene Zwanziger", "Nur NS-Zeit"], 1, "Vertiefung Folge 1."),
    ]),
  ],
  versailles: [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann wurde der Versailler Vertrag unterzeichnet?", ["11. November 1918", "28. Juni 1919", "30. Januar 1933", "1871"], 1, "Friedensvertrag mit Deutschland."),
      q("Was regelte Artikel 231?", ["Nur Schulpläne", "Die Verantwortung für den Krieg", "Nur den Rheinbund", "Nur die Goldene Bulle"], 1, "Umstrittene Klausel."),
    ]),
    step("vertrag", "Inhalt des Vertrags", ["vertrag"], [
      q("Was verlor Deutschland u. a.?", ["Nur den Euro", "Gebiete und alle Kolonien", "Nur die Hanseprivilegien", "Nur das Wahlrecht der Männer"], 1, "Territoriale und koloniale Verluste."),
      q("Was geschah mit dem Militär?", ["Unbegrenzte Aufrüstung", "Starke Abrüstung und Begrenzung der Reichswehr", "Nur Bau neuer Schlachtflotten", "Sofortige NATO-Mitgliedschaft"], 1, "Vertragsbestimmungen."),
      q("Was sind Reparationen hier?", ["Nur Schulferien", "Zahlungs- und Sachleistungen nach dem Krieg", "Nur Kirchensteuern", "Nur Agrarzölle ohne Krieg"], 1, "Lasten des Friedensvertrags."),
    ]),
    step("wirkung", "Wirkung in Deutschland", ["wirkung"], [
      q("Wie nannten viele Deutsche den Vertrag abwertend?", ["Nur „Wirtschaftswunder“", "„Schandfrieden“", "Nur „Ewiger Frieden 1648“", "Nur „Reichsgründung“"], 1, "Politische Ablehnung."),
      q("Wer musste den Vertrag politisch umsetzen?", ["Nur Wilhelm II. im Exil allein", "Die Weimarer Republik", "Nur der Wiener Kongress", "Nur die Hanse"], 1, "Belastung der Demokratie."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Womit verknüpfte rechte Propaganda Versailles oft?", ["Nur mit der EU", "Mit der Dolchstoßlegende", "Nur mit 1848", "Nur mit der Hanse"], 1, "Delegitimierung der Republik."),
    ]),
  ],
  dolchstosslegende: [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Was behauptete die Dolchstoßlegende?", ["Sofortiger Sieg 1918", "Das Heer sei unbesiegt und von der Heimat verraten worden", "Nur Agrarreform", "Nur Hanseprivilegien"], 1, "Propagandaerzählung."),
      q("Wie bewerten Historiker die Legende?", ["Als korrekte Kriegserklärung", "Als falsch / widerlegt", "Als neutrales Wetterphänomen", "Als Schulgesetz"], 1, "Geschichtsfälschung."),
    ]),
    step("behauptung", "Was wurde behauptet?", ["behauptung"], [
      q("Wann verbreitete sie sich besonders?", ["1815", "ab 1918/19", "1648", "1990"], 1, "Nach Kriegsende und Revolution."),
      q("Wen machte die Propaganda oft verantwortlich?", ["Nur die Entente allein ohne Innenpolitik", "Republik, Linke – oft antisemitisch aufgeladen", "Nur den Wiener Kongress", "Nur die Hanse"], 1, "Feindbilder der Rechten."),
    ]),
    step("einordnung", "Kritische Einordnung", ["einordnung"], [
      q("Was war 1918 militärisch real?", ["Unbegrenzter deutscher Endsieg", "Erschöpfung und drohender Zusammenbruch", "Nur Turniersiege", "Sofortige EU"], 1, "Gegen die Legende."),
      q("Wozu diente die Legende politisch?", ["Nur zur Schulreform", "Zur Delegitimierung der Weimarer Republik", "Nur zur Flottenbau-Feier", "Nur zur Hansegründung"], 1, "Hetze gegen die Demokratie."),
      q("Welches Schimpfwort nutzte die Rechte oft?", ["Nur „Wirtschaftswunder“", "„Novemberverbrecher“", "Nur „Kaiser 1871“", "Nur „Hanseat“"], 1, "Gegen Revolution und Waffenstillstand."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört die Dolchstoßlegende?", ["Goldene Zwanziger allein", "Versailles & Nachkrieg", "Nur Bandkeramik", "Nur 1848"], 1, "Vertiefung Folge 2."),
    ]),
  ],
  "krisenjahre-weimar": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann fand der Kapp-Putsch statt?", ["1914", "März 1920", "1933", "1945"], 1, "Rechtsputsch gegen die Republik."),
      q("Wann war der Hitlerputsch?", ["März 1920", "8./9. November 1923", "1918", "1929"], 1, "In München."),
    ]),
    step("putsche", "Putschversuche", ["putsche"], [
      q("Wo versuchte Hitler 1923 den Putsch?", ["Berlin allein", "München", "Nur Versailles", "Nur Kiel"], 1, "Bayern."),
      q("Was half 1920 gegen den Kapp-Putsch mit?", ["Nur der Wiener Kongress", "Ein Generalstreik", "Nur die Hanse", "Nur 1848"], 1, "Breite Ablehnung."),
      q("Wie endeten Kapp- und Hitlerputsch?", ["Sofortige Diktatur", "Sie scheiterten", "Sofortige EU", "Nur Kolonialreich"], 1, "Republik überlebte die Putsche."),
    ]),
    step("inflation", "Hyperinflation 1923", ["inflation"], [
      q("Wann war die Hyperinflation besonders extrem?", ["1871", "1923", "1949", "1990"], 1, "Währungskollaps."),
      q("Welche Währung half bei der Stabilisierung 1923?", ["Nur der Euro 1999", "Die Rentenmark", "Nur der Taler 1519", "Nur Bitcoin"], 1, "November 1923."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was entwertete die Hyperinflation stark?", ["Nur Burgen", "Ersparnisse und Geldwert", "Nur Kirchenbauten", "Nur die Hanse"], 1, "Soziale Verwerfungen."),
    ]),
  ],
  "hyperinflation-1923": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann war der Höhepunkt der Hyperinflation?", ["1871", "1923", "1949", "1990"], 1, "Extremste Geldentwertung."),
      q("Wer besetzte 1923 das Ruhrgebiet?", ["Nur die USA allein", "Frankreich und Belgien", "Nur die Schweiz", "Nur Polen allein ohne Anlass"], 1, "Reparationskonflikt."),
    ]),
    step("ursachen", "Ursachen und Ruhrkampf", ["ursachen"], [
      q("Wie reagierte die Reichsregierung auf die Ruhrbesetzung?", ["Sofortige Kapitulation ohne Politik", "Mit passivem Widerstand", "Nur mit Hanseprivilegien", "Nur mit 1848"], 1, "Finanzierung über Geldschöpfung."),
      q("Was geschah mit dem Wert der Papiermark?", ["Er stieg unbegrenzt", "Er kollabierte praktisch", "Er blieb wie 1871", "Er wurde zum Goldstandard sofort ohne Krise"], 1, "Hyperinflation."),
    ]),
    step("folgen", "Folgen und Stabilisierung", ["folgen"], [
      q("Welche Währung wurde im November 1923 eingeführt?", ["Euro", "Rentenmark", "Nur Gulden der Hanse", "Nur Taler Karls V."], 1, "Stabilisierung."),
      q("Wer verlor besonders stark?", ["Nur Burgenbesitzer ohne Geld", "Sparer und Festgeldempfänger", "Nur die Entente", "Nur Kolonialbeamte 1884"], 1, "Entwertung von Geldvermögen."),
      q("Wozu trug die Inflation politisch bei?", ["Nur zur Hanse", "Zu Misstrauen und Radikalisierungspotenzial", "Nur zur Reichsgründung 1871", "Nur zum Wiener Kongress"], 1, "Belastung der Republik."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört die Hyperinflation?", ["Nur Versailles-Text allein", "Krisenjahre", "Nur Neandertaler", "Nur 1990"], 1, "Vertiefung Folge 3."),
    ]),
  ],
  "goldene-zwanziger": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Was meint „Goldene Zwanziger“ hier?", ["Nur das Kaiserreich 1871", "Relative Stabilisierung und Kulturblüte in den mittleren 1920ern", "Nur 1933–1945", "Nur die Hyperinflation"], 1, "Mittlere Weimarer Phase."),
      q("Wer prägte die Außenpolitik dieser Phase besonders?", ["Nur Wilhelm II.", "Gustav Stresemann", "Nur Hitler als Außenminister 1924", "Nur Metternich"], 1, "Verständigungspolitik."),
    ]),
    step("stabilisierung", "Relative Stabilisierung", ["stabilisierung"], [
      q("Was erleichterte 1924 die wirtschaftliche Erholung mit?", ["Nur der Rheinbund", "Der Dawes-Plan", "Nur die Goldene Bulle", "Nur Karlsbad 1819"], 1, "Reparationen und Kredite."),
      q("Was blieb trotz Erholung riskant?", ["Nur Klosterbau", "Abhängigkeit von Auslandskrediten", "Nur die Hanseflotte", "Nur der Limes"], 1, "Anfälligkeit für Schocks."),
    ]),
    step("stresemann", "Stresemann und Kultur", ["stresemann"], [
      q("Wann war Locarno?", ["1918", "1925", "1933", "1945"], 1, "Westverträge."),
      q("Wann trat Deutschland dem Völkerbund bei?", ["1919 sofort ohne Krise", "1926", "1933", "1871"], 1, "Unter Stresemann."),
      q("Welche Stadt galt als Kulturmetropole der Zeit?", ["Nur Versailles allein", "Berlin", "Nur das mittelalterliche Aachen allein", "Nur Speyer 1030"], 1, "Moderne und Experimente."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Womit endete die relative Stabilität weitgehend?", ["Nur 1848", "Mit der Weltwirtschaftskrise ab 1929", "Nur mit 1871", "Nur mit dem Wiener Kongress"], 1, "Nächste Folge."),
    ]),
  ],
  weltwirtschaftskrise: [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann begann die Weltwirtschaftskrise international?", ["1918", "1929", "1871", "1945"], 1, "Börsencrash in den USA."),
      q("Wie hoch lag die Arbeitslosigkeit Anfang der 1930er ungefähr?", ["Unter 100.000", "Über 6 Millionen", "Genau 500", "Null"], 1, "Massenarbeitslosigkeit."),
    ]),
    step("wirtschaft", "Wirtschaftlicher Einbruch", ["wirtschaft"], [
      q("Warum war Deutschland besonders verwundbar?", ["Nur wegen Klosterbau", "Exportabhängigkeit und Auslandskredite", "Nur wegen der Hanse 1367", "Nur wegen 1848"], 1, "Wirtschaftsstruktur."),
      q("Was wurde parlamentarisch schwieriger?", ["Nur Schulferien", "Stabile Mehrheiten", "Nur Kirchenbau", "Nur Kolonialämter"], 1, "Krise der Demokratie."),
    ]),
    step("radikalisierung", "Politische Radikalisierung", ["radikalisierung"], [
      q("Welche Partei wuchs nach 1930 besonders stark?", ["Nur das Zentrum 1871", "Die NSDAP", "Nur die Hansepartei", "Nur die SPD ohne Wandel"], 1, "Rechtsextreme Radikalisierung."),
      q("Welche linksextreme Partei gewann ebenfalls?", ["Nur die DNVP allein", "Die KPD", "Nur der Adel ohne Partei", "Nur die Flottenliga"], 1, "Politische Extreme."),
      q("Was geschah mit der politischen Mitte?", ["Sie wuchs unbegrenzt", "Sie geriet unter Druck / schrumpfte relativ", "Sie gründete nur den Rheinbund", "Sie verschwand 1815"], 1, "Radikalisierung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wohin führte die Entwicklung politisch weiter?", ["Sofort zur EU 1929", "Zu Präsidialkabinetten und 1933", "Nur zum Wiener Kongress", "Nur zur Reichsgründung 1871"], 1, "Nächste Folge."),
    ]),
  ],
  "zerstoerung-demokratie": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Ab wann regierten vor allem Präsidialkabinette?", ["1919 sofort ohne Krise", "Ab 1930", "1871", "1949"], 1, "Krise der parlamentarischen Mehrheit."),
      q("Wann wurde Hitler Reichskanzler?", ["9. November 1918", "30. Januar 1933", "28. Juni 1919", "11. August 1919"], 1, "Machtübertragung."),
    ]),
    step("praesidial", "Präsidialkabinette", ["praesidial"], [
      q("Welcher Verfassungsartikel ermöglichte Notverordnungen?", ["Nur Artikel 1 GG 1949", "Artikel 48", "Nur die Goldene Bulle", "Nur Karlsbad 1819"], 1, "Weimarer Notstand."),
      q("Was geschah mit dem Parlament in der Präsidialphase?", ["Es wurde gestärkt unbegrenzt", "Es wurde faktisch entmachtet", "Es gründete nur den Rheinbund", "Es verschwand 1815"], 1, "Notverordnungsregime."),
      q("Wer war Reichspräsident 1933?", ["Ebert erneut", "Paul von Hindenburg", "Nur Wilhelm II.", "Adenauer"], 1, "Ernannte Hitler."),
    ]),
    step("januar-1933", "30. Januar 1933", ["januar-1933"], [
      q("Wer ernannte Hitler zum Reichskanzler?", ["Nur der Reichstag allein ohne Präsident", "Hindenburg", "Nur Stresemann 1926", "Nur Ebert 1919"], 1, "Reichspräsident."),
      q("Wie bezeichnet man den 30. Januar 1933 sachlich oft?", ["Nur als Schulreform", "Als Machtübertragung", "Nur als Hanseprivileg", "Nur als Wiener Kongress"], 1, "Beginn der NS-Herrschaft."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was folgte auf den 30. Januar 1933?", ["Sofortige stabile Demokratie", "Der Aufbau der NS-Diktatur", "Nur die Rückkehr Wilhelms II.", "Nur die Hanse"], 1, "Zerstörung der Weimarer Ordnung."),
    ]),
  ],
};

export function withCheckpoints(article) {
  const checkpoints = article.checkpoints?.length ? article.checkpoints : SEASON_08_CHECKPOINTS[article.id];
  if (!checkpoints?.length) return article;
  return {
    ...article,
    checkpoints,
    questions: checkpoints.flatMap((item) => item.questions),
  };
}
