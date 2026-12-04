import { q } from "@/data/helpers";

/** SEO long-form article: Voelkerwanderung (Saison 00 / Folge 6) */
export const ARTICLE_VOELKERWANDERUNG = {
  id: "voelkerwanderung",
  episode: "e00-6",
  parent: null,
  title: "Die Völkerwanderung",
  headline: "Völkerwanderung: Von den Hunnen 375 bis zum Ende Westroms 476",
  summary:
    "Um 375 drängen Hunnen nach Westen und lösen Wanderungen aus. Westgoten siegen 378 bei Adrianopel und plündern 410 Rom. 406/407 überqueren Vandalen, Sueben und Alanen den Rhein. 476 endet Westrom mit Odoaker.",
  seo: {
    title: "Völkerwanderung einfach erklärt | Deutsche Eroberung",
    description:
      "Was war die Völkerwanderung? Einfach erklärt: Hunnen 375, Adrianopel 378, Rom 410, Rheinübergang 406/407, Ende Westroms 476 – Ursachen und Folgen.",
    image: "/articles/voelkerwanderung/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-04T12:00:00+02:00",
  },
  answer: {
    heading: "Was war die Völkerwanderung?",
    text:
      "Die Völkerwanderung ist ein späterer Sammelbegriff für Migrationen, Kriege und Umbrüche der Spätantike. Orientierung: Hunnen ab 375, Adrianopel 378, Rheinüberquerung 406/407, Plünderung Roms 410 und das Ende Westroms 476. Forschung setzt den Begriff oft in Anführungszeichen. Es war keine einheitliche Massenwanderung eines Volkes, sondern viele Bewegungen mit Folgen für Mitteleuropa.",
  },
  weiterlesen: [
    { id: "burgunder", label: "Burgunder und der Kern der Nibelungensage" },
  ],
  takeaways: [
    "Um 375 drangen die Hunnen nach Westen vor und lösten große Wanderungsbewegungen aus.",
    "Die Westgoten besiegten Rom 378 bei Adrianopel und plünderten 410 die Stadt Rom.",
    "In der Neujahrsnacht 406/407 überquerten Vandalen, Sueben und Alanen den Rhein.",
    "476 setzte Odoaker den letzten weströmischen Kaiser Romulus Augustulus ab.",
    "„Völkerwanderung“ ist ein historischer Sammelbegriff – keine einheitliche Massenwanderung eines Volkes.",
  ],
  glossary: [
    { term: "Hunnen", text: "Steppenvolk; ihr Vordringen ab ca. 375 gilt als Auslöser großer Bewegungen nach Westen." },
    { term: "Adrianopel 378", text: "Schlacht, in der Westgoten ein römisches Heer schlugen; Kaiser Valens fiel." },
    { term: "406/407", text: "Rheinüberquerung von Vandalen, Sueben und Alanen – Wendepunkt für die Rheingrenze." },
    { term: "476", text: "Odoaker setzt Romulus Augustulus ab – traditionelles Ende Westroms." },
  ],
  promo: {
    products: ["chronistin-tee", "banner-poster", "lexikon-tote", "feldzug-cap"],
  },
  blocks: [
    {
      type: "video",
      src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1553511440259518%2F&show_text=false&width=267&t=0",
      href: "https://www.facebook.com/reel/1553511440259518/",
      width: 267,
      height: 476,
      title: "Die Völkerwanderung",
      caption: "90 Sekunden Einstieg: Von den Hunnen 375 bis zum Ende Westroms 476.",
      credit: "Facebook Reel · Deutsche Eroberung",
    },
    {
      type: "figure",
      src: "/articles/voelkerwanderung/hero.jpg",
      alt: "Illustration von Wanderungsbewegungen in der Spaetantike",
      width: 1200,
      height: 675,
      caption: "Illustration: Bewegungen, Kriege, neue Reiche – die spätantike Umbruchszeit.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die **Völkerwanderung** markiert das Ende der römischen Ordnung im Westen und den Beginn neuer Reiche. Um **375** drängen **Hunnen** nach Westen; **Westgoten** siegen **378** bei **Adrianopel** und plündern **410** Rom. In der Neujahrsnacht **406/407** überqueren **Vandalen, Sueben und Alanen** den Rhein. **476** setzt **Odoaker** den letzten weströmischen Kaiser ab.",
    },
    {
      type: "p",
      text: "Dieser Artikel schließt Folge 6 der [Saison Vorgeschichte & Germanen](/spiel/epoche/epoche-00). Er baut auf [Limes](/spiel/epoche/epoche-00/artikel/limes) und [Römerstädte](/spiel/epoche/epoche-00/artikel/roemerstaedte) auf und führt zur Vertiefung [Burgunder und Nibelungenlied](/spiel/epoche/epoche-00/artikel/burgunder). Kern für Quiz: 375, 378, 410, 406/407, 476.",
    },
    {
      type: "p",
      text: "Der Begriff „Völkerwanderung“ ist modern und vereinfachend. Historiker sprechen oft von Migrationen, Kriegen und Transformationsprozessen. Für Schule und Spiel bleiben die Leitdaten – mit dem Hinweis: Es war kein einheitlicher Zug „eines Volkes“ quer durch Europa.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Völkerwanderung" },
    {
      type: "table",
      caption: "Leitdaten 375–476",
      headers: ["Jahr", "Ereignis"],
      rows: [
        ["ca. 375", "Hunnen drängen nach Westen; Wanderungen beginnen"],
        ["378", "Schlacht bei Adrianopel; Kaiser Valens fällt"],
        ["406/407", "Vandalen, Sueben, Alanen überqueren den Rhein"],
        ["410", "Westgoten plündern Rom (Alarich)"],
        ["476", "Odoaker setzt Romulus Augustulus ab"],
      ],
    },
    {
      type: "p",
      text: "Zwischen diesen Daten liegen Bündnisse, Ansiedlungen, Bürgerkriege und Diplomatie. Die Tabelle ist eine Lernleiter, keine vollständige Chronik. Wer sie kann, besteht Folge 6.",
    },
    {
      type: "p",
      text: "Geografisch berührt die Erzählung Donau, Balkan, Italien, Gallien und den Rhein – also denselben Raum, den zuvor Legionen und Limes strukturierten.",
    },
    { type: "h2", id: "hunnen", text: "Hunnen ab 375: der Auslöser" },
    {
      type: "p",
      text: "Um **375** dringen die **Hunnen** aus der Steppe nach Westen vor. Ihr Druck auf gotische und andere Gruppen gilt als wichtiger **Auslöser** der folgenden Bewegungen. Details zu Herkunft und Organisation sind in der Forschung umstritten; die Wirkung auf die Nachbarn ist klar: Flucht, Krieg, Suche nach Land innerhalb römischer Grenzen.",
    },
    {
      type: "p",
      text: "Rom reagiert mit Ansiedlung, Verträgen und Gewalt – oft widersprüchlich. Was als „Aufnahme“ beginnt, endet in Konflikten um Versorgung und Status. Genau hier entsteht die Krise, die in Adrianopel eskaliert.",
    },
    {
      type: "callout",
      text: "Quiz-Fakt: Hunnen ≈ 375 als Auslöser großer Wanderungen nach Westen.",
    },
    {
      type: "p",
      text: "Attila gehört in eine spätere Phase derselben Epoche; für den Einstieg reicht der Hunnen-Druck ab den 370ern als Startsignal.",
    },
    { type: "h2", id: "adrianopel", text: "Adrianopel 378 und Rom 410" },
    {
      type: "figure",
      src: "/articles/voelkerwanderung/adrianopel.jpg",
      alt: "Illustration der Schlacht bei Adrianopel 378",
      width: 1200,
      height: 675,
      caption: "Illustration: 378 – eine der schwersten Niederlagen des Ostreichs.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Bei **Adrianopel** (378) besiegen die **Westgoten** ein römisches Heer; Kaiser **Valens** fällt. Der Schock ist enorm: Rom wirkt verwundbar. Jahrzehnte später, **410**, plündern Westgoten unter **Alarich** die Stadt **Rom** – ein symbolischer Einschnitt, auch wenn das Ostreich weiterbesteht.",
    },
    {
      type: "p",
      text: "410 ist nicht „das Ende der Antike“ an einem Tag. Es ist ein Signal an Zeitgenossen und Nachwelt: Die alte Hauptstadt kann fallen. Fürs Quiz: **378 Adrianopel**, **410 Plünderung Roms**.",
    },
    {
      type: "p",
      text: "Westgoten werden später in Gallien und Hispanien sesshaft und gründen Reiche. Die Wanderung mündet in Staatlichkeit – ein Muster der Epoche.",
    },
    { type: "h2", id: "rhein", text: "406/407: Über den Rhein" },
    {
      type: "figure",
      src: "/articles/voelkerwanderung/rhein.jpg",
      alt: "Illustration der Rheinueberquerung 406/407",
      width: 1200,
      height: 675,
      caption: "Illustration: Neujahrsnacht 406/407 – die Rheingrenze bricht auf.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "In der **Neujahrsnacht 406/407** überqueren **Vandalen, Sueben und Alanen** den **Rhein**. Für die römische Rheingrenze ist das ein Wendepunkt: Die lange gepflegte Linie verliert an Halt. Gruppen ziehen weiter nach Gallien und Hispanien; Vandalen erreichen später Nordafrika.",
    },
    {
      type: "p",
      text: "Ob der Rhein gefroren war, ist Anekdote; gesichert ist die chronologische Markierung und die Wirkung. Wer Folge 4 ([Limes](/spiel/epoche/epoche-00/artikel/limes)) kennt, sieht den Kontrast: von kontrollierter Grenze zu durchlässiger Krisenzeit.",
    },
    {
      type: "callout",
      text: "Merksatz: 406/407 = Vandalen, Sueben, Alanen über den Rhein.",
    },
    {
      type: "p",
      text: "Lokal bedeutet das Chaos und Neuordnung. Für die Lernkarte zählt das Datum als Brücke zwischen Rhein-Geschichte und dem Ende Westroms.",
    },
    { type: "h2", id: "476", text: "476: Ende Westroms" },
    {
      type: "p",
      text: "Im Jahr **476** setzt der Heerführer **Odoaker** den letzten weströmischen Kaiser **Romulus Augustulus** ab. Traditionell gilt das als **Ende des Weströmischen Reichs**. Das Oströmische (Byzantinische) Reich besteht weiter; in Italien und Gallien entstehen Nachfolgereiche.",
    },
    {
      type: "p",
      text: "476 ist ein Schul- und Quizdatum mit Symbolkraft. Historiker betonen Kontinuitäten: Verwaltung, Kirchen, Elitewechsel. Trotzdem bleibt 476 der klarste Schlusspunkt für Folge 6.",
    },
    {
      type: "p",
      text: "Damit schließt Saison 00 den Bogen von Neandertaler und Eiszeitkunst bis zum Fall Westroms – und öffnet den Weg zu Franken und Mittelalter in späteren Saisons.",
    },
    { type: "h2", id: "begriff", text: "Was „Völkerwanderung“ meint – und was nicht" },
    {
      type: "p",
      text: "Der Begriff stammt aus späterer Historiografie. Er suggeriert geschlossene Völker auf Wanderschaft. Die Realität war gemischt: Kriegerverbände, Familien, Bündnisse, Ansiedlungen unter römischem Vertrag, Plünderungen, Reichsgründungen.",
    },
    {
      type: "p",
      text: "Für Deutsche Eroberung gilt: Wir nutzen den eingeführten Namen, korrigieren aber das Bild. Ähnlich wie bei [Germanen](/spiel/epoche/epoche-00/artikel/germanen) vermeiden wir nationale Ursprungsmythen.",
    },
    {
      type: "p",
      text: "Vertiefung am Mittelrhein: die [Burgunder](/spiel/epoche/epoche-00/artikel/burgunder) und der historische Kern des Nibelungenlieds – lokale Saga mit spätantikem Hintergrund.",
    },
    { type: "h2", id: "erbe", text: "Folgen für Mitteleuropa" },
    {
      type: "p",
      text: "Nach 476 entstehen neue Machtzentren. Am Rhein und in Gallien bereiten fränkische Entwicklungen das vor, was später Saison 01 erzählt. Städte bleiben, verändern sich, werden Bischofssitze. Römisches Erbe verschwindet nicht – es transformiert sich.",
    },
    {
      type: "p",
      text: "Wer nur „Barbaren zerstören Rom“ denkt, verpasst Verträge, Ansiedlung und die lange Koexistenz. Krise und Kontinuität gehören zusammen – wie schon am Limes nach 260.",
    },
    { type: "h2", id: "zeitleiste", text: "Zeitleiste" },
    {
      type: "timeline",
      items: [
        { date: "ca. 375", text: "Hunnen drängen nach Westen; gotische Gruppen geraten in Bewegung." },
        { date: "378", text: "Schlacht bei Adrianopel; Valens fällt." },
        { date: "406/407", text: "Vandalen, Sueben und Alanen überqueren den Rhein." },
        { date: "410", text: "Westgoten unter Alarich plündern Rom." },
        { date: "476", text: "Odoaker setzt Romulus Augustulus ab – Ende Westroms." },
      ],
    },
    { type: "h2", id: "fazit", text: "Fazit: Fünf Daten, ein Epochenwechsel" },
    {
      type: "p",
      text: "Völkerwanderung heißt: Hunnen-Druck, Adrianopel, Rheinüberquerung, Plünderung Roms, Ende Westroms. Wer diese fünf Stationen kann, schließt Saison 00 ab – und versteht, warum aus Provinzen Nachfolgereiche werden.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – 375 Hunnen. Zweitens – 378 / 410 Westgoten. Drittens – 406/407 Rhein und 476 Odoaker. Dann: Wissen beweisen oder Burgunder lesen.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? Die Fragen prüfen genau diese Leitdaten.",
    },
  ],
  faq: [
    {
      q: "Wann war die Völkerwanderung?",
      a: "Als Orientierung gilt oft 375 bis 568: Hunnen-Druck ab 375 bis zu späteren Langobarden-Zügen. Dieser Artikel und Saison 00 enden bei 476, dem traditionellen Ende Westroms. Es war keine einheitliche Massenwanderung eines Volkes, sondern viele Bewegungen. Die Daten sind Konvention, kein festes Startsignal einer einzigen Wanderung.",
    },
    {
      q: "Was geschah 378 bei Adrianopel?",
      a: "Bei Adrianopel besiegten Westgoten 378 ein römisches Heer; Kaiser Valens fiel. Die Niederlage zeigte, dass Rom die gotischen Gruppen an der Donau nicht mehr kontrollierte. Sie steht im Zusammenhang mit dem Hunnen-Druck ab 375. Sie gehört zu den Leitdaten der sogenannten Völkerwanderung neben 406/407, 410 und 476.",
    },
    {
      q: "Wann wurde Rom von den Westgoten geplündert?",
      a: "410 plünderten Westgoten unter König Alarich die Stadt Rom. Für Zeitgenossen war das ein Symbolschock: Die alte Hauptstadt fiel an eine „barbarische“ Armee. Politisch war das Reich schon länger in Krise – die Plünderung machte das sichtbar. Das Datum ist Quiz-fähig und markiert den Spätantike-Umbruch.",
    },
    {
      q: "Was passierte 406/407?",
      a: "In der Neujahrsnacht 406/407 überquerten Vandalen, Sueben und Alanen den Rhein. Die Rheingrenze brach unter dem Druck zusammen. Ob der Fluss gefroren war, bleibt Anekdote; gesichert ist die chronologische Markierung und die Wirkung. Für Mitteleuropa ist es ein Wendepunkt nach dem römischen Limes.",
    },
    {
      q: "Warum endete das Weströmische Reich 476?",
      a: "476 setzte Odoaker den letzten weströmischen Kaiser Romulus Augustulus ab. Das Datum gilt als symbolisches Ende Westroms nach langem Niedergang; das Oströmische Reich bestand in Byzanz weiter. Saison 00 nutzt 476 als Abschlussmarke. 476 ist Konvention, nicht der einzige Bruch der Spätantike.",
    },
    {
      q: "Warum sagt man heute oft nicht mehr „Völkerwanderung“?",
      a: "„Völkerwanderung“ ist kein antiker Begriff, sondern ein späterer Sammelbegriff. Er legt nahe, ganze Völker seien geschlossen gewandert. Forschung spricht eher von Migrationen, Kriegen und Transformation – deshalb setzen viele den Namen in Anführungszeichen. Der Artikel zu den [Burgundern](/spiel/epoche/epoche-00/artikel/burgunder) zeigt ein lokales Beispiel.",
    },
    {
      q: "Was waren die Ursachen der Völkerwanderung?",
      a: "Forschung nennt mehrere Gründe: Druck der Hunnen ab 375, innere Krise Roms und Bedarf an Soldaten, Suche nach Land und Sicherheit. Klima wird diskutiert, ist aber kein alleiniger Beleg. Es war kein einziger Auslöser, sondern ein Bündel von Ursachen über Jahrzehnte.",
    },
  ],
  sources: [
    "Meier, M.: Geschichte der Völkerwanderung",
    "Überblicksdarstellungen zu Spätantike und Transformation des Römischen Reichs",
    "Antike Historiker (u. a. Ammianus, Getica-Traditionen) – kritisch gelesen",
    "Deutsche Eroberung Lexikon: Limes, Römerstädte, Burgunder",
  ],
  questions: [
    q("Welches Volk löste um 375 große Wanderungen aus?", ["Hunnen", "Franken", "Sachsen", "Wikinger"], 0, "Die Hunnen drangen aus der Steppe nach Westen vor."),
    q("Wann wurde Rom von den Westgoten geplündert?", ["378", "410", "455", "476"], 1, "Unter ihrem König Alarich."),
    q("Was geschah in der Neujahrsnacht 406/407?", ["Rom fiel", "Vandalen, Sueben und Alanen überquerten den Rhein", "Attila starb", "Chlodwig wurde getauft"], 1, "Wendepunkt für die römische Rheingrenze."),
    q("Wo besiegten die Goten 378 ein römisches Heer?", ["Adrianopel", "Tours", "Ravenna", "Mailand"], 0, "Kaiser Valens fiel in der Schlacht."),
    q("Wer setzte 476 den letzten weströmischen Kaiser ab?", ["Alarich", "Odoaker", "Attila", "Caesar"], 1, "Romulus Augustulus."),
    q("Welches Jahr gilt traditionell als Ende Westroms?", ["410", "476", "800", "962"], 1, "Absetzung des Romulus Augustulus."),
    q("Wer plünderte 410 Rom?", ["Hunnen unter Attila", "Westgoten unter Alarich", "Vandalen unter Geiserich 410", "Franken"], 1, "Symbolischer Schock für die Zeitgenossen."),
    q("Ist die Völkerwanderung ein einziges Volk auf Wanderschaft?", ["Ja, die Germanen als Nation", "Nein – Sammelbegriff für viele Bewegungen und Kriege", "Nur Hunnen", "Nur Mythos"], 1, "Moderner Begriff, komplexe Realität."),
  ],
  body: [
    "Um 375 drangen die Hunnen nach Westen vor und lösten Wanderungsbewegungen aus. Die Westgoten besiegten Rom 378 bei Adrianopel und plünderten 410 die Stadt Rom.",
    "In der Neujahrsnacht 406/407 überquerten Vandalen, Sueben und Alanen den Rhein. 476 setzte der Heerführer Odoaker den letzten weströmischen Kaiser Romulus Augustulus ab.",
  ],
};
