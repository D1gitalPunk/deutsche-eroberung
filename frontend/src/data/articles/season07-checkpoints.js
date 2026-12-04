import { q } from "@/data/helpers";

const step = (id, title, sections, questions) => ({ id, title, sections, questions });

/** Four lesson steps per Saison-07 long article. Questions reuse the article's existing eight. */
export const SEASON_07_CHECKPOINTS = {
  "industrie-sozialstaat": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Was kennzeichnete die Wirtschaft im Kaiserreich besonders?", ["Nur Agrarstillstand", "Industrialisierung und Urbanisierung", "Nur Hansehandel wie im Mittelalter", "Nur Rückkehr zur Naturalwirtschaft"], 1, "Kohle, Stahl, Fabriken, Städtewachstum."),
      q("Wann wurde die Krankenversicherung eingeführt?", ["1871", "1883", "1914", "1918"], 1, "Teil der Bismarckschen Sozialgesetzgebung."),
    ]),
    step("industrie", "Industrialisierung", ["industrie"], [
      q("Was bedeutet Urbanisierung hier?", ["Nur Bau von Burgen", "Wachstum der Städte durch Zuzug", "Nur Kirchenbau", "Nur Kolonialkriege"], 1, "Landflucht in Industriezentren."),
      q("Wann entstand die Unfallversicherung?", ["1883", "1884", "1889", "1890"], 1, "Ein Jahr nach der Krankenversicherung."),
    ]),
    step("sozialstaat", "Sozialstaat und Arbeiterbewegung", ["sozialstaat"], [
      q("Wann kam die Invaliditäts- und Altersversicherung?", ["1878", "1883", "1889", "1914"], 2, "Dritte große Säule der 1880er Jahre."),
      q("Wer prägte die Sozialgesetzgebung der 1880er Jahre?", ["Wilhelm II. allein", "Otto von Bismarck", "Nur die SPD ohne Staat", "Nur Frankreich"], 1, "Als Reichskanzler."),
      q("Was wuchs trotz Sozialpolitik weiter?", ["Nur der Rheinbund", "Arbeiterbewegung und SPD", "Nur der Deutsche Bund", "Nur die Hanse"], 1, "Organisation der Industriearbeiterschaft."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wozu diente die Sozialpolitik Bismarcks auch politisch?", ["Nur zur Abschaffung des Kaisers", "Zur Bindung der Arbeiter und Schwächung der Sozialdemokratie", "Nur zur Gründung der EU", "Nur zur Abschaffung aller Fabriken"], 1, "Zuckerbrot neben Repression."),
    ]),
  ],
  sozialgesetzgebung: [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("In welchem Jahr wurde die Krankenversicherung eingeführt?", ["1871", "1883", "1890", "1914"], 1, "Erste große Säule."),
      q("Wer war Reichskanzler zur Zeit dieser Gesetze?", ["Metternich", "Otto von Bismarck", "Hitler", "Adenauer"], 1, "Sozialgesetzgebung der 1880er."),
    ]),
    step("kranken", "Krankenversicherung 1883", ["kranken"], [
      q("Welche Versicherung kam zuerst?", ["Altersversicherung", "Krankenversicherung", "Nur Arbeitslosenversicherung 1927", "Nur Pflegeversicherung"], 1, "1883 vor Unfall und Alter."),
      q("Wen sicherten die Gesetze vor allem ab?", ["Nur den Adel ohne Arbeit", "Teile der Industriearbeiterschaft", "Nur Kolonialbeamte allein", "Nur das Militär ohne Zivilisten"], 1, "Soziale Frage der Industrie."),
    ]),
    step("unfall-alter", "Unfall und Alter", ["unfall-alter"], [
      q("Wann entstand die Unfallversicherung?", ["1883", "1884", "1889", "1878"], 1, "Nach der Krankenversicherung."),
      q("Wann kam die Invaliditäts- und Altersversicherung?", ["1883", "1884", "1889", "1918"], 2, "Dritte Säule der 1880er."),
      q("Was war der Charakter der Regelungen?", ["Nur freiwillige Almosen ohne Gesetz", "Staatliche Pflichtversicherungen", "Nur Kirchensteuer", "Nur Hanseprivilegien"], 1, "Gesetzliche Sozialversicherung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört die Sozialgesetzgebung?", ["Kolonialismus", "Industrie & Sozialstaat", "Julikrise", "Novemberrevolution"], 1, "Vertiefung Folge 1."),
    ]),
  ],
  "kulturkampf-sozialistengesetz": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("In welchen Jahren lag der Kulturkampf vor allem?", ["1848/49", "1870er Jahre", "1914–1918", "1933–1945"], 1, "Konflikt mit der katholischen Kirche."),
      q("Wer war treibende Kraft hinter beiden Konflikten?", ["Nur Marx allein", "Otto von Bismarck", "Nur Wilson", "Nur Clemenceau"], 1, "Reichskanzler bis 1890."),
    ]),
    step("kulturkampf", "Kulturkampf", ["kulturkampf"], [
      q("Gegen wen richtete sich der Kulturkampf politisch auch?", ["Nur gegen die Hanse", "Gegen den politischen Katholizismus / das Zentrum", "Nur gegen Frankreichs Bauern", "Nur gegen die SPD allein"], 1, "Zentrumspartei."),
      q("Wann wurde das Sozialistengesetz erlassen?", ["1871", "1878", "1890", "1914"], 1, "Nach Attentaten auf Wilhelm I."),
    ]),
    step("sozialistengesetz", "Sozialistengesetz", ["sozialistengesetz"], [
      q("Bis wann galt das Sozialistengesetz?", ["1878", "1883", "1890", "1918"], 2, "Danach nicht verlängert."),
      q("Was verbot das Sozialistengesetz u. a.?", ["Nur den Reichstag", "Sozialdemokratische Vereine, Versammlungen und Presse", "Nur die Eisenbahn", "Nur alle Kirchen"], 1, "Repression gegen die Arbeiterbewegung."),
      q("Was blieb trotz Verbote formal möglich?", ["Nur Königswahl", "Reichstagsmandate der Sozialdemokratie", "Nur Kolonialämter", "Nur Papstwahl in Berlin"], 1, "Partei unter Druck, aber nicht ausgelöscht."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was geschah mit der SPD nach 1890?", ["Sie verschwand für immer", "Sie wuchs weiter", "Sie gründete nur den Rheinbund", "Sie wurde zur Zentrumspartei"], 1, "Gesetz endete; Bewegung erstarkte."),
    ]),
  ],
  "wilhelminisches-zeitalter": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Ab wann war Wilhelm II. Deutscher Kaiser?", ["1871", "1888", "1890", "1914"], 1, "Nach Friedrich III."),
      q("Wann entließ Wilhelm II. Bismarck?", ["1871", "1878", "1890", "1918"], 2, "Ende der Bismarck-Ära."),
    ]),
    step("wilhelm", "Wilhelm II. und Bismarck", ["wilhelm"], [
      q("Was endete 1890 personell an der Reichsspitze der Regierung?", ["Das Kaiserreich selbst", "Bismarcks Kanzlerschaft", "Nur der Reichstag", "Nur alle Kolonien"], 1, "Entlassung durch Wilhelm II."),
      q("Welchen Regierungsstil verband man mit Wilhelm II.?", ["Nur absolute Demokratie", "Persönliche Herrschaftsansprüche und Inszenierung", "Nur Klosterleben", "Nur Schweiz-Modell"], 1, "Wilhelminischer Stil."),
      q("Was folgte auf Bismarcks Entlassung oft genannt?", ["Der Rheinbund", "Der „Neue Kurs“", "Nur die Goldene Bulle", "Nur Karlsbad 1819"], 1, "Politik nach 1890."),
    ]),
    step("weltpolitik", "Weltpolitik", ["weltpolitik"], [
      q("Was bezeichnet „Weltpolitik“ im Kaiserreich?", ["Nur Agrarreform", "Globale Macht- und Mitgestaltungsansprüche", "Nur den Wiener Kongress", "Nur die Hanse"], 1, "Kolonien, Flotte, internationale Krisen."),
      q("Welche Waffe steigerte den Gegensatz zu Großbritannien?", ["Nur die Landwehr 1813", "Die Schlachtflotte / Flottenrüstung", "Nur die Paulskirche", "Nur die Zensur 1819"], 1, "Tirpitzsche Flottenpolitik."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wann endete die Herrschaft Wilhelms II.?", ["1890", "1914", "November 1918", "1933"], 2, "Thronverzicht / Revolution."),
    ]),
  ],
  flottenpolitik: [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wer war zentrale Figur der Flottenrüstung?", ["Bismarck allein nach 1890", "Alfred von Tirpitz", "Nur Blücher", "Nur Metternich"], 1, "Organisator des Flottenausbaus."),
      q("Wann intensivierte sich der Flottenbau besonders?", ["1815", "späte 1890er Jahre", "1848", "1945"], 1, "Flottengesetze und Tirpitz."),
    ]),
    step("tirpitz", "Tirpitz und Flottengesetze", ["tirpitz"], [
      q("Was legten Flottengesetze fest?", ["Nur Schulpläne", "Bauprogramme der Kriegsmarine", "Nur Kirchensteuern", "Nur Agrarzölle allein ohne Marine"], 1, "Gesetzliche Flottenprogramme."),
      q("Welche Flotte wollte Tirpitz ausbauen?", ["Nur Fischerboote", "Eine Schlachtflotte", "Nur Luftschiffe ohne Schiffe", "Nur Handel ohne Kriegsschiffe"], 1, "Schwere Kriegsschiffe."),
      q("Wozu gehörte die Flottenpolitik inhaltlich?", ["Nur zum Vormärz", "Zur wilhelminischen Weltpolitik", "Nur zur Paulskirche", "Nur zum Rheinbund"], 1, "Globale Machtansprüche."),
    ]),
    step("rivalitaet", "Rivalität mit Großbritannien", ["rivalitaet"], [
      q("Mit welchem Land entstand die schärfste Flottenrivalität?", ["Nur der Schweiz", "Großbritannien", "Nur Portugal ohne Flotte", "Nur dem Kirchenstaat"], 1, "Royal Navy vs. deutsche Schlachtflotte."),
      q("Was war eine Folge der Flottenrüstung?", ["Sofortige Freundschaft mit London", "Rüstungsspirale und Misstrauen", "Ende aller Kolonien 1890", "Sofortige Demokratie"], 1, "Belastung der Beziehungen."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört die Flottenpolitik?", ["Sozialgesetzgebung", "Wilhelminisches Zeitalter", "Herero und Nama", "Novemberrevolution"], 1, "Vertiefung Folge 3."),
    ]),
  ],
  kolonialismus: [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Ab wann erwarb das Reich intensiv Kolonien?", ["1815", "1880er Jahre", "1848", "1990"], 1, "Hochphase europäischer Aufteilung Afrikas."),
      q("Wann fand die Berliner Konferenz zu Afrika statt?", ["1815", "1884/85", "1918", "1945"], 1, "Aufteilung Afrikas durch europäische Mächte."),
    ]),
    step("kolonien", "Deutsche Kolonien", ["kolonien"], [
      q("Welche Region gehörte u. a. zu den deutschen Kolonien?", ["Nur Kanada", "Deutsch-Südwestafrika", "Nur die Schweiz", "Nur Bayern allein als Kolonie"], 1, "Heutiges Namibia."),
      q("Wie nannte man deutsche Kolonien zeitgenössisch oft?", ["Nur Freie Reichsstädte", "Schutzgebiete", "Nur Bundesländer", "Nur Hansestädte"], 1, "Offizielle Bezeichnung."),
      q("Welche Motive trieben den Kolonialismus?", ["Nur Klosterreform", "Wirtschaft, Prestige und Weltpolitik", "Nur Abschaffung der Industrie", "Nur Rückkehr zum Rheinbund"], 1, "Rohstoffe, Märkte, Macht."),
    ]),
    step("herrschaft", "Herrschaft und Gewalt", ["herrschaft"], [
      q("Was kennzeichnete die Kolonialherrschaft?", ["Nur gleichberechtigte Partnerschaft", "Zwang, Ungleichheit und Gewalt", "Nur freiwillige EU-Beitritte", "Nur reine Demokratie"], 1, "Unterdrückung und Ausbeutung."),
      q("Welches Verbrechen geschah in Deutsch-Südwestafrika?", ["Nur ein Zollstreit", "Völkermord an Herero und Nama", "Nur eine Schulreform", "Nur ein Handelsvertrag ohne Gewalt"], 1, "1904–1908."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welcher Saison gehört dieses Thema?", ["Saison 00", "Saison 07 Deutsches Kaiserreich", "Nur Antike", "Nur Nachkriegszeit 1990"], 1, "1871–1918."),
    ]),
  ],
  "herero-nama": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("In welcher Kolonie geschah der Völkermord an Herero und Nama?", ["Deutsch-Ostafrika allein", "Deutsch-Südwestafrika", "Nur Togo ohne Krieg", "Nur dem Pazifik ohne Afrika"], 1, "Heutiges Namibia."),
      q("Welches heutige Land entspricht dem Kolonialgebiet?", ["Schweiz", "Namibia", "Kanada", "Japan"], 1, "Deutsch-Südwestafrika."),
    ]),
    step("aufstand", "Aufstände 1904", ["aufstand"], [
      q("Wann begann der Herero-Aufstand?", ["1871", "1904", "1914", "1918"], 1, "Gegen die Kolonialherrschaft."),
      q("Wer waren neben den Herero weitere Opfer des Völkermords?", ["Nur die Hanse", "Die Nama", "Nur preußische Offiziere", "Nur britische Touristen"], 1, "Ebenfalls verfolgt und dezimiert."),
    ]),
    step("voelkermord", "Vernichtung und Völkermord", ["voelkermord"], [
      q("Wer erließ 1904 einen Vernichtungsbefehl?", ["Bismarck", "Lothar von Trotha", "Tirpitz allein", "Metternich"], 1, "Deutscher General in Südwestafrika."),
      q("Welchen Zeitraum nennt man für den Vernichtungskrieg oft?", ["1815–1819", "1904–1908", "1848–1849", "1939–1940 nur"], 1, "Herero und Nama."),
      q("Wie bewerten Historiker die Tat?", ["Nur als Handelsstreit", "Als Völkermord", "Nur als Schulreform", "Nur als zufällige Naturkatastrophe"], 1, "Systematische Vernichtungspolitik."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört Herero und Nama?", ["Sozialgesetzgebung", "Kolonialismus", "Paulskirche", "Kant"], 1, "Vertiefung Folge 4."),
    ]),
  ],
  "weg-weltkrieg": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann wurde Franz Ferdinand in Sarajevo ermordet?", ["1871", "28. Juni 1914", "9. November 1918", "1888"], 1, "Auslöser der Julikrise."),
      q("Wann begann der europäische Krieg weitgehend?", ["März 1848", "August 1914", "Januar 1871", "Juni 1888"], 1, "Nach der Julikrise."),
    ]),
    step("buendnisse", "Bündnisse vor 1914", ["buendnisse"], [
      q("Welche Mächte zählten zur Triple Entente?", ["Nur Deutschland und Österreich", "Frankreich, Russland und Großbritannien", "Nur Italien und die Schweiz", "Nur das Osmanische Reich allein"], 1, "Gegenblock zu den Mittelmächten."),
      q("Mit wem war Deutschland besonders eng verbündet?", ["Nur mit Serbien", "Mit Österreich-Ungarn", "Nur mit Japan 1914 sofort", "Nur mit den USA 1914"], 1, "Doppelbündnis / Mittelmächte."),
      q("Was erhöhte das Eskalationsrisiko vor 1914?", ["Nur Agrarromantik", "Bündnisse, Wettrüsten und Mobilmachungspläne", "Nur Klosterbau", "Nur die Hanse"], 1, "Explosive Staatenordnung."),
    ]),
    step("julikrise", "Julikrise 1914", ["julikrise"], [
      q("Was war die Julikrise?", ["Nur eine Handelsmesse", "Diplomatische Eskalation zum Kriegsausbruch 1914", "Nur die Reichsgründung", "Nur der Kulturkampf"], 1, "Juli/August 1914."),
      q("Was bezeichnet man als „Blankoscheck“?", ["Nur einen Bahnfahrschein", "Deutsche Rückendeckung für Österreich-Ungarn", "Nur ein Schulgesetz", "Nur die Goldene Bulle"], 1, "Juli 1914."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Welches Attentatsopfer war Franz Ferdinand?", ["Deutscher Kaiser", "Österreichisch-ungarischer Thronfolger", "Nur französischer Premier", "Nur britischer König"], 1, "In Sarajevo."),
    ]),
  ],
  "erster-weltkrieg": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("In welchen Jahren fand der Erste Weltkrieg statt?", ["1870–1871", "1914–1918", "1939–1945", "1848–1849"], 1, "Vier Jahre Weltkrieg."),
      q("Wann trat der Waffenstillstand mit Deutschland in Kraft?", ["28. Juni 1914", "11. November 1918", "18. Januar 1871", "9. Mai 1945"], 1, "Ende der Kampfhandlungen."),
    ]),
    step("fronten", "Westfront und Ostfront", ["fronten"], [
      q("Was prägte die Westfront besonders?", ["Nur Seeschlachten ohne Landkrieg", "Stellungskrieg und Materialschlachten", "Nur Turniere", "Nur Handelsmessen"], 1, "Schützengräben in Frankreich/Belgien."),
      q("Wann traten die USA in den Krieg ein?", ["1914", "1917", "1918 erst nach Waffenstillstand", "1890"], 1, "Auf Seiten der Entente."),
      q("Welcher Frieden entlastete die Ostfront 1918 kurz?", ["Versailles 1919 sofort", "Brest-Litowsk", "Nur Westfälischer Friede 1648", "Nur Wiener Kongress"], 1, "Mit Sowjetrussland."),
    ]),
    step("ende-1918", "Niederlage und Novemberrevolution", ["ende-1918"], [
      q("Was begann innenpolitisch Anfang November 1918?", ["Nur der Kulturkampf", "Die Novemberrevolution", "Nur die Reichsgründung", "Nur der Flottenbau Tirpitz’"], 1, "Sturz der Monarchie."),
      q("Wer verlor 1918 den deutschen Kaiserthron?", ["Wilhelm I.", "Wilhelm II.", "Franz II.", "Friedrich III. erneut"], 1, "Ende des Kaiserreichs."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was folgte auf das Kaiserreich politisch?", ["Sofort die EU", "Der Weg zur Weimarer Republik", "Nur der Rheinbund", "Nur der Deutsche Bund 1815 erneut"], 1, "Nach Novemberrevolution."),
    ]),
  ],
};

export function withCheckpoints(article) {
  const checkpoints = article.checkpoints?.length ? article.checkpoints : SEASON_07_CHECKPOINTS[article.id];
  if (!checkpoints?.length) return article;
  return {
    ...article,
    checkpoints,
    questions: checkpoints.flatMap((item) => item.questions),
  };
}
