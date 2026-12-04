import { q } from "@/data/helpers";

/** SEO long-form article: Burgunder und Nibelungenlied (Saison 00 / Folge 6) */
export const ARTICLE_BURGUNDER = {
  id: "burgunder",
  episode: "e00-6",
  parent: "voelkerwanderung",
  title: "Die Burgunder und das Nibelungenlied",
  headline: "Burgunder am Rhein: der Untergang 436 und der Kern der Nibelungensage",
  summary:
    "Die Burgunder gründeten am Mittelrhein, vermutlich um Worms, ein Reich, das 436 von römischen Truppen mit hunnischen Hilfskriegern zerschlagen wurde. Daraus speist sich der historische Kern des um 1200 aufgeschriebenen Nibelungenlieds.",
  seo: {
    title: "Nibelungensage: Burgunder & Worms 436 | Deutsche Eroberung",
    description:
      "Was ist der historische Kern des Nibelungenlieds? Das Burgunderreich am Rhein, sein Untergang 436 durch Rom und Hunnen – und Sage vs. Geschichte.",
    image: "/articles/burgunder/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-04T12:00:00+02:00",
  },
  answer: {
    heading: "Was ist der historische Kern des Nibelungenlieds?",
    text:
      "Der historische Kern des Nibelungenlieds ist der Untergang des Burgunderreichs am Mittelrhein – vermutlich um Worms – im Jahr 436 durch römische Truppen mit hunnischen Hilfskriegern. Das Epos wurde um 1200 aufgeschrieben, Jahrhunderte später. Nibelungensage und Chronik sind nicht dasselbe: Heldenepik formt Gestalten und Motive literarisch um.",
  },
  takeaways: [
    "Die Burgunder gründeten am Mittelrhein – vermutlich um Worms – ein Reich der Völkerwanderungszeit.",
    "436 wurde dieses Reich von römischen Truppen mit hunnischen Hilfskriegern zerschlagen.",
    "Dieses Ereignis bildet den historischen Kern des Nibelungenlieds.",
    "Das Nibelungenlied wurde um 1200 aufgeschrieben – Jahrhunderte nach 436.",
    "Sage und Geschichte gehören zusammen, sind aber nicht identisch: Heldenepik ist keine Chronik.",
  ],
  glossary: [
    { term: "Burgunder", text: "Germanische Gruppe der Völkerwanderungszeit; zeitweise am Mittelrhein ansässig." },
    { term: "436", text: "Jahr der Zerschlagung des burgundischen Reichs am Rhein durch Rom mit hunnischen Hilfstruppen." },
    { term: "Nibelungenlied", text: "Mittelhochdeutsches Heldenepos, um 1200 niedergeschrieben; enthält einen historischen Kern um die Burgunder." },
    { term: "Worms", text: "Ort, um den das Burgunderreich am Mittelrhein oft lokalisiert wird; später Schauplatz der Sage." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "video",
      src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1462467229287907%2F&show_text=false&width=267&t=0",
      href: "https://www.facebook.com/reel/1462467229287907/",
      width: 267,
      height: 476,
      title: "Burgunder und Nibelungenlied",
      caption: "90 Sekunden Einstieg: Untergang 436 am Rhein – und der Kern der Sage um 1200.",
      credit: "Facebook Reel · Deutsche Eroberung",
    },
    {
      type: "figure",
      src: "/articles/burgunder/hero.jpg",
      alt: "Illustration eines Burgunderreichs am Mittelrhein",
      width: 1200,
      height: 675,
      caption: "Illustration: Macht am Rhein – und ein Untergang, der in die Sage wandert.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Zwischen Spätantike und Mittelalter liegt eine Brücke aus Blut und Erzählung: die **Burgunder** am **Mittelrhein**. Ihr Reich – oft um **Worms** gedacht – wird **436** zerschlagen. Jahrhunderte später entsteht daraus der historische Kern des **Nibelungenlieds**, das um **1200** aufgeschrieben wird.",
    },
    {
      type: "p",
      text: "Dieser Artikel vertieft die [Völkerwanderung](/spiel/epoche/epoche-00/artikel/voelkerwanderung) (Folge 6 der [Saison Vorgeschichte & Germanen](/spiel/epoche/epoche-00)). Er trennt **Ereignis 436**, **Lokalisierung Worms** und **Sage um 1200** – genau die Quiz-Fakten, die Folge 6 verlangt.",
    },
    {
      type: "p",
      text: "Wer Siegfried und Drachen hört, ist in der Heldenepik. Wer 436 und römisch-hunnische Truppen hört, ist in der Geschichte. Beides gehört hier zusammen – klar beschriftet.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Burgunder und Nibelungen" },
    {
      type: "table",
      caption: "Geschichte und Sage auf einen Blick",
      headers: ["Ebene", "Angabe"],
      rows: [
        ["Gruppe", "Burgunder (Völkerwanderungszeit)"],
        ["Region", "Mittelrhein, vermutlich um Worms"],
        ["Zäsur", "436: Reich zerschlagen"],
        ["Wer siegt", "Römische Truppen mit hunnischen Hilfskriegern"],
        ["Sage", "Nibelungenlied (Kern der Burgunderhandlung)"],
        ["Niederschrift", "um 1200"],
      ],
    },
    {
      type: "p",
      text: "Nach dem Untergang am Rhein werden Burgunder später in anderen Regionen sesshaft (u. a. im heutigen Südostfrankreich / Burgund als Namenserbe). Für diesen Artikel zählt der **rheinische** Abschnitt und seine literarische Nachwirkung.",
    },
    {
      type: "p",
      text: "Die Lokalisierung „Worms“ ist die gängige Orientierung für Schule und Museum – mit dem üblichen Forscher-Vorbehalt zu genauen Grenzen.",
    },
    { type: "h2", id: "reich", text: "Das Burgunderreich am Mittelrhein" },
    {
      type: "p",
      text: "In der Völkerwanderungszeit etablieren die Burgunder am Mittelrhein ein Reich. Es ist eines von vielen kurzlebigen Gebilden zwischen römischer Ordnung und neuen Königtümern – verwandt mit dem Muster, das der [Völkerwanderungs-Artikel](/spiel/epoche/epoche-00/artikel/voelkerwanderung) beschreibt.",
    },
    {
      type: "p",
      text: "Worms wird in der Erinnerung zum Schauplatz. Ob jedes Detail der Sage topografisch stimmt, ist zweitrangig: Die Stadt und der Rhein liefern den kulturellen Anker, den Museen und Schulen nutzen.",
    },
    {
      type: "callout",
      text: "Merksatz: Burgunder am Mittelrhein (Worms) – Untergang 436 – Sage später.",
    },
    {
      type: "p",
      text: "Politisch stehen die Burgunder zwischen Rom, Hunnen und Nachbargruppen. Bündnisse wechseln; Sicherheit ist prekär. Genau daraus wird 436 eine Katastrophe.",
    },
    { type: "h2", id: "436", text: "436: Der Untergang" },
    {
      type: "figure",
      src: "/articles/burgunder/436.jpg",
      alt: "Illustration zum Untergang der Burgunder 436",
      width: 1200,
      height: 675,
      caption: "Illustration: 436 – römische Macht und hunnische Hilfstruppen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Im Jahr **436** wird das burgundische Reich am Rhein von **römischen Truppen** mit **hunnischen Hilfskriegern** zerschlagen. Das Datum ist der historische Kern, den die Forschung mit der späteren Nibelungentradition verbindet.",
    },
    {
      type: "p",
      text: "Quellenlage und Zahlen der Opfer sind unsicher; die politische Folge ist klar: Das rheinische Burgunderreich endet. Überlebende und Nachfahren setzen die Geschichte anderswo fort – der Name „Burgund“ wandert mit.",
    },
    {
      type: "p",
      text: "Fürs Quiz reicht: **436**, **Rom + Hunnen**, **Burgunderreich am Rhein zerstört**.",
    },
    { type: "h2", id: "nibelungen", text: "Vom Ereignis zum Nibelungenlied" },
    {
      type: "figure",
      src: "/articles/burgunder/nibelungen.jpg",
      alt: "Illustration einer Handschrift des Nibelungenlieds",
      width: 1200,
      height: 675,
      caption: "Illustration: um 1200 – Heldenepik schreibt Spätantike um.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Das **Nibelungenlied** wird um **1200** aufgeschrieben. Es erzählt von Burgunden, Verrat, Rache und Untergang – mit Gestalten wie Gunther, Hagen, Kriemhild und Siegfried. Der **historische Kern** ist der Untergang der Burgunder; der Rest ist literarische Gestaltung, Motivwanderung und höfische Epik.",
    },
    {
      type: "p",
      text: "Zwischen 436 und 1200 liegen Jahrhunderte mündlicher und schriftlicher Tradition. Deshalb darf man das Epos nicht als Reportage lesen. Es ist Dichtung mit Erinnerungsspur – ähnlich wie andere Heldensagen Europas.",
    },
    {
      type: "callout",
      text: "Quiz-Fakt: Nibelungenlied um 1200; historischer Kern = Burgunderuntergang (436).",
    },
    {
      type: "p",
      text: "Worms und das Nibelungenmuseum machen die Doppelbödigkeit greifbar: Stadt der Sage, Spur der Geschichte. Für Deutsche Eroberung ist das ein Musterbeispiel für Quellenkritik mit Unterhaltungswert.",
    },
    { type: "h2", id: "trennen", text: "Nibelungensage und Geschichte: Was stimmt?" },
    {
      type: "p",
      text: "Drei Ebenen helfen: (1) Spätantikes Ereignis 436. (2) Orte und Namen (Worms, Burgunden). (3) Mittelalterliches Epos um 1200 mit Helden und Motiven. Wer die Ebenen mischt, erfindet „Siegfried bei den Hunnen 436“ – und liegt falsch.",
    },
    {
      type: "p",
      text: "Nationale Mythen des 19. Jahrhunderts haben das Nibelungenlied oft als „deutsches Nationalepos“ aufgeladen. Die Forschung hält dagegen: Es ist mittelhochdeutsche Literatur mit spätantikem Kern – kein Ausweis einer Urnation. Das passt zur Mythoskritik in [Germanen](/spiel/epoche/epoche-00/artikel/germanen) und [Varusschlacht](/spiel/epoche/epoche-00/artikel/varusschlacht).",
    },
    {
      type: "p",
      text: "Im Unterricht wirkt die Trennung befreiend: Man darf die Geschichte genießen und trotzdem historisch bleiben.",
    },
    { type: "h2", id: "warum", text: "Warum das Folge 6 abschließt" },
    {
      type: "p",
      text: "Die Völkerwanderung endet nicht nur mit 476 in Italien. Am Rhein hinterlässt sie lokale Dramen, die Literatur werden. Burgunder und Nibelungenlied sind der literarische Epilog von Saison 00 – bevor Franken und Mittelalter folgen.",
    },
    {
      type: "p",
      text: "Spielerisch verbindet der Artikel Faktenlernen mit Kulturgeschichte: Wer 436 und 1200 kann, versteht, wie lange Erinnerung reisen kann.",
    },
    { type: "h2", id: "zeitleiste", text: "Zeitleiste" },
    {
      type: "timeline",
      items: [
        { date: "Völkerwanderungszeit", text: "Burgunder etablieren ein Reich am Mittelrhein (Worms-Tradition)." },
        { date: "436", text: "Reich wird von römischen Truppen mit hunnischen Hilfskriegern zerschlagen." },
        { date: "danach", text: "Burgundischer Name und Gruppen leben in anderen Regionen fort." },
        { date: "um 1200", text: "Nibelungenlied wird aufgeschrieben; historischer Kern bleibt erkennbar." },
      ],
    },
    { type: "h2", id: "fazit", text: "Fazit: 436 in der Sage, 1200 auf dem Pergament" },
    {
      type: "p",
      text: "Die Burgunder am Rhein untergehen 436; das Nibelungenlied erzählt den Kern um 1200 neu. Wer beides kennt und trennt, schließt Folge 6 und Saison 00 mit einem der stärksten Brückenmotive der deutschen Literaturgeschichte ab.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – Burgunderreich am Mittelrhein (Worms). Zweitens – Untergang 436 durch Rom mit Hunnen. Drittens – Nibelungenlied um 1200 mit historischem Kern. Dann: Wissen beweisen.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? Die Fragen prüfen genau diese Trennung von Sage und Geschichte.",
    },
  ],
  faq: [
    {
      q: "Wer waren die Burgunder?",
      a: "Die Burgunder waren eine Gruppe der Völkerwanderungszeit, die am Mittelrhein – vermutlich um Worms – ein Reich gründete. Es war eines von vielen kurzlebigen Gebilden zwischen römischer Ordnung und neuen Königtümern. Nach 436 lebte der Name in anderen Regionen fort.",
    },
    {
      q: "Was geschah 436?",
      a: "436 wurde das Burgunderreich am Rhein von römischen Truppen mit hunnischen Hilfskriegern zerschlagen. Das Ereignis beendet die rheinische Herrschaft und bildet den historischen Kern der späteren Nibelungensage. Opferzahlen und Details bleiben unsicher; die politische Folge ist klar. Überlebende wurden später in anderen Regionen sesshaft.",
    },
    {
      q: "Wie alt ist das Nibelungenlied?",
      a: "Das Nibelungenlied wurde um 1200 aufgeschrieben, im mittelhochdeutschen Donauraum, von einem anonymen Dichter. Zwischen dem Untergang 436 und dem Epos liegen rund 750 Jahre. Es ist Heldenepik mit historischem Kern, keine Augenzeugenchronik. Gestalten wie Siegfried und Kriemhild sind literarisch geformt.",
    },
    {
      q: "Ist das Nibelungenlied eine Chronik von 436?",
      a: "Nein. Es ist Dichtung mit historischem Kern; Gestalten und Motive sind literarisch geformt. Wer Sage und Spätantike vermischt, erfindet Szenen, die so nicht belegt sind. Drei Ebenen trennen: Ereignis 436, Orte/Namen, Epos um 1200. Das Nibelungenmuseum Worms vermittelt diese Trennung.",
    },
    {
      q: "Warum spielt das Nibelungenlied in Worms?",
      a: "Worms gilt als wahrscheinlicher Bezugspunkt des rheinischen Burgunderreichs und späterer Sagenort. Die Stadt verbindet die Erinnerung an 436 mit der literarischen Bühne des Nibelungenlieds. Genau deshalb bleibt Worms Merksatz für Schule und Quiz. Sage und Stadtgeschichte überlappen, sind aber nicht identisch.",
    },
    {
      q: "Wie hängt das mit der Völkerwanderung zusammen?",
      a: "Es ist eine lokale Vertiefung derselben Epoche: Reichsgründung am Mittelrhein, Untergang 436, Nachleben in der Literatur. Der Artikel baut auf dem [Völkerwanderungs-Überblick](/spiel/epoche/epoche-00/artikel/voelkerwanderung) auf und zeigt, wie Spätantike zur Sage wird. Das Nibelungenlied schreibt den Kern Jahrhunderte später um. Folge 6 endet mit diesem Brückenmotiv der deutschen Literaturgeschichte.",
    },
    {
      q: "Sind Attila und Etzel dieselbe Person?",
      a: "Etzel im Nibelungenlied ist die literarische Form des Hunnenkönigs Attila. Historisch kämpften 436 hunnische Hilfstruppen für Rom; Attila selbst stand nicht als König am Rheinkampf von 436. Sage und Geschichte trennen Person und Ereignis. Im Epos wird Etzel zur dramatischen Figur, nicht zum Chronistenbericht.",
    },
    {
      q: "Sind die Burgunder dasselbe wie Burgund in Frankreich?",
      a: "Nein. Das rheinische Burgunderreich endete 436; Überlebende und Nachfahren wurden später in anderen Regionen sesshaft, unter anderem im heutigen Südostfrankreich. Der Name „Burgund“ wanderte mit – Wein und Region sind Nachleben, nicht das Wormser Reich. Für 436 zählt der Mittelrhein, nicht das moderne Burgund.",
    },
  ],
  sources: [
    "Nibelungenmuseum Worms",
    "Überblicksforschung zu Burgundern in der Völkerwanderungszeit",
    "Editionen und Kommentare zum Nibelungenlied (historischer Kontext)",
    "Deutsche Eroberung Lexikon: Völkerwanderung",
  ],
  questions: [
    q("Welche Sage hat ihren historischen Kern im Untergang der Burgunder 436?", ["Artussage", "Nibelungenlied", "Rolandslied", "Beowulf"], 1, "Die Burgunder herrschten wohl um Worms."),
    q("Wann wurde das Burgunderreich am Rhein zerschlagen?", ["375", "436", "476", "1200"], 1, "Durch römische Truppen mit hunnischen Hilfskriegern."),
    q("Wann wurde das Nibelungenlied ungefähr aufgeschrieben?", ["436", "800", "um 1200", "1875"], 2, "Jahrhunderte nach dem historischen Kern."),
    q("Wo lag das Burgunderreich der Sage und Tradition vor allem?", ["Am Mittelrhein (Worms)", "Nur in Rom", "Nur in Skandinavien", "Nur in Byzanz"], 0, "Wahrscheinlicher Bezugspunkt Worms."),
    q("Wer zerschlug das Reich 436 mit?", ["Nur Wikinger", "Römische Truppen mit hunnischen Hilfskriegern", "Nur Franken unter Chlodwig", "Nur die Bandkeramiker"], 1, "Spätantike Machtpolitik."),
    q("Ist das Nibelungenlied eine Augenzeugenchronik von 436?", ["Ja", "Nein – Heldenepik mit historischem Kern", "Nur Inschriften", "Nur römische Annalen"], 1, "Sage und Geschichte trennen."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Neandertaler", "Völkerwanderung", "Bandkeramik", "Nebra"], 1, "Vertiefung von Folge 6."),
    q("Was wandert vom Ereignis in die Literatur?", ["Nur Münzen", "Der Untergang der Burgunder als Kern der Nibelungensage", "Nur der Limesbau", "Nur die Porta Nigra"], 1, "Erinnerung über Jahrhunderte."),
  ],
  body: [
    "Die Burgunder gründeten am Mittelrhein, vermutlich um Worms, ein Reich, das 436 von römischen Truppen mit hunnischen Hilfskriegern zerschlagen wurde.",
    "Dieses Ereignis bildet den historischen Kern des Nibelungenlieds, das um 1200 aufgeschrieben wurde.",
  ],
};
