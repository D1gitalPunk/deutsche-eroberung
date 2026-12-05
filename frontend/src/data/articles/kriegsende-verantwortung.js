import { q } from "@/data/helpers";

/** SEO long-form article: Kriegsende & Verantwortung (Saison 09 / Folge 6) */
export const ARTICLE_KRIEGSENDE_VERANTWORTUNG = {
  id: "kriegsende-verantwortung",
  episode: "e09-6",
  parent: null,
  title: "Kriegsende & Verantwortung",
  headline: "Kapitulation 1945, Befreiung und Erinnerungspflicht",
  summary:
    "Im Mai 1945 kapitulierte Deutschland bedingungslos. Die Alliierten befreiten die Lager; die Welt sah das Ausmaß der Verbrechen. Erinnerung und Verantwortung bleiben Verpflichtung.",
  seo: {
    title: "Kriegsende 1945 und Verantwortung | Deutsche Eroberung",
    description:
      "Bedingungslose Kapitulation 1945, Befreiung und Erinnerungspflicht – faktische, kritische Kernfakten zum Ende der NS-Herrschaft.",
    image: "/articles/kriegsende-verantwortung/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wie endete die NS-Herrschaft – und was folgt daraus?",
    text:
      "Im Mai 1945 kapitulierte Deutschland bedingungslos; die NS-Herrschaft war beendet. Alliierte Truppen befreiten die Konzentrations- und Vernichtungslager. Die Verbrechen wurden dokumentiert und später juristisch aufgearbeitet. Erinnern, Aufklären und Verantwortung gehören zur demokratischen Pflicht.",
  },
  takeaways: [
    "Mai 1945: bedingungslose Kapitulation Deutschlands.",
    "Ende der NS-Herrschaft.",
    "Befreiung der Lager durch die Alliierten.",
    "Dokumentation und spätere juristische Aufarbeitung.",
    "Erinnerungspflicht: Nie wieder.",
  ],
  glossary: [
    { term: "Bedingungslose Kapitulation", text: "Vollständige Niederlage Deutschlands im Mai 1945 ohne Verhandlungsbedingungen." },
    { term: "Befreiung", text: "Befreiung der Lager und besetzten Gebiete durch alliierte Truppen." },
    { term: "Erinnerungspflicht", text: "Demokratische Verpflichtung, NS-Verbrechen zu erinnern und aus ihnen zu lernen." },
    { term: "Nürnberger Prozesse", text: "Strafverfahren ab 1945/46 gegen Hauptkriegsverbrecher." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/kriegsende-verantwortung/hero.jpg",
      alt: "Kriegsende 1945 und Verantwortung: Erinnerungspflicht, memorial und kritisch",
      width: 1200,
      height: 675,
      caption: "Ende der Diktatur – Beginn der Erinnerungspflicht.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Das **Kriegsende 1945** beendet die NS-Diktatur – nicht die **Pflicht zur Erinnerung**. Diese Folge bleibt **faktisch und kritisch**.",
    },
    {
      type: "p",
      text: "Folge 6 der [Saison NS-Zeit & Zweiter Weltkrieg](/spiel/epoche/epoche-09).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Kershaw, I.: Das Ende (2011)** und **Frei, N.: Vergangenheitspolitik (1996)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Mai 1945 Kapitulation** – **NS-Herrschaft vorbei** – **Befreiung der Lager** – **Nürnberger Prozesse** – **Erinnerungspflicht**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Mai 1945** ≠ **9.11.1918**. **Nürnberger Prozesse** ≠ Nürnberger Gesetze 1935. **Erinnerung** ≠ Verdrängung.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Kriegsende & Verantwortung" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Mai 1945", "Bedingungslose Kapitulation"],
        ["Ende", "NS-Herrschaft vorbei"],
        ["Lager", "Befreiung durch Alliierte"],
        ["Aufarbeitung", "u. a. Nürnberger Prozesse"],
        ["Pflicht", "Erinnern und Verantwortung"],
        ["Ziel", "Demokratie und „Nie wieder“"],
      ],
    },
    {
      type: "figure",
      src: "/articles/kriegsende-verantwortung/steckbrief.jpg",
      alt: "Steckbrief Kriegsende und Verantwortung: Kapitulation und Erinnerung",
      width: 1200,
      height: 675,
      caption: "Kapitulation, Befreiung, Pflicht.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Verantwortung meint nicht Kollektivschuld jedes Einzelnen heute – sondern die **politische und moralische Pflicht**, Geschichte zu kennen und Menschenwürde zu schützen.",
    },
    {
      type: "p",
      text: "Quiz: Wann bedingungslose Kapitulation? → **Mai 1945**. Quiz: Was endete politisch? → **Die NS-Herrschaft**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **Mai 1945** · **Befreiung** · **Nürnberger Prozesse** · **Erinnerungspflicht**.",
    },
    {
      type: "p",
      text: "Saison 09 endet hier zeitlich – die Lehre bleibt: Demokratie braucht Erinnerung.",
    },
    { type: "h2", id: "kapitulation", text: "Kapitulation und Befreiung" },
    {
      type: "figure",
      src: "/articles/kriegsende-verantwortung/kapitulation.jpg",
      alt: "Kapitulation 1945 und Befreiung der Lager durch Alliierte",
      width: 1200,
      height: 675,
      caption: "Mai 1945 – Ende des Krieges in Europa.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Im **Mai 1945** kapitulierte Deutschland **bedingungslos**. Die Wehrmacht stellte den Kampf ein; die NS-Herrschaft war beendet. Hitler hatte sich zuvor das Leben genommen.",
    },
    {
      type: "p",
      text: "Alliierte Truppen **befreiten** die Konzentrations- und Vernichtungslager. Überlebende, Tote und Spuren der Verbrechen wurden sichtbar – Grundlage späterer Dokumentation und Erinnerung.",
    },
    {
      type: "p",
      text: "Quiz: Wer befreite die Lager? → **Alliierte Truppen**. Quiz: Was begannen 1945/46 in Nürnberg? → **Prozesse gegen Hauptkriegsverbrecher**.",
    },
    {
      type: "callout",
      title: "Befreiung",
      text: "Befreiung meint Rettung der Überlebenden und Ende der NS-Herrschaft – nicht „Sieg ohne Verantwortung“.",
    },
    {
      type: "p",
      text: "Die bedingungslose Kapitulation schloss Verhandlungsillusionen aus. Das Regime war besiegt – die Aufarbeitung begann erst.",
    },
    { type: "h2", id: "erinnerung", text: "Aufarbeitung und Erinnerungspflicht" },
    {
      type: "figure",
      src: "/articles/kriegsende-verantwortung/erinnerung.jpg",
      alt: "Erinnerungspflicht: Gedenken und demokratische Verantwortung",
      width: 1200,
      height: 675,
      caption: "Erinnern – Aufklären – Verantwortung.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Ab **1945/46** fanden die **Nürnberger Prozesse** gegen Hauptkriegsverbrecher statt. Die Aufarbeitung in Gesellschaft und Justiz blieb unvollständig und langwierig – aber der Anspruch blieb: Verantwortung statt Verdrängung.",
    },
    {
      type: "p",
      text: "**Erinnerungspflicht** heißt: Verbrechen benennen, Opfern gedenken, Antisemitismus und Menschenfeindlichkeit widersprechen. Bildung ist Teil dieser Pflicht.",
    },
    {
      type: "p",
      text: "Quiz: Was meint Erinnerungspflicht? → **Erinnern, Aufklären und Verantwortung**. Quiz: Was meint Verantwortung hier? → **Politische und moralische Pflicht zu erinnern und Menschenwürde zu schützen**.",
    },
    {
      type: "p",
      text: "Quiz: Wie endet Saison 09 zeitlich? → **Mit 1945**.",
    },
    {
      type: "callout",
      title: "Nie wieder",
      text: "Erinnerung ist kein Ritual allein – sie verpflichtet zu Demokratie und Menschenwürde.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Saison 09 endet mit 1945. Die nächste Epoche behandelt **Teilung und Wiedervereinigung** – Besatzung, BRD/DDR und den Weg zur Einheit.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **Mai 1945** – **Befreiung** – **Erinnerungspflicht**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann kapitulierte Deutschland?", a: "Im Mai 1945 bedingungslos." },
    { q: "Was bedeutet Befreiung hier?", a: "Die Befreiung der Lager und besetzten Gebiete durch alliierte Truppen." },
    { q: "Was waren die Nürnberger Prozesse?", a: "Strafverfahren ab 1945/46 gegen Hauptkriegsverbrecher." },
    { q: "Was meint Erinnerungspflicht?", a: "Die demokratische Pflicht, NS-Verbrechen zu erinnern und aus ihnen zu lernen." },
  ],
  sources: [
    "Kershaw, I.: Das Ende, 2011",
    "Frei, N.: Vergangenheitspolitik, 1996",
    "Deutsche Eroberung Lexikon: Saison 09 / Kriegsende & Verantwortung",
  ],
  questions: [
    q("Wann kapitulierte Deutschland bedingungslos?", ["1933", "Mai 1945", "1918 erneut", "1871"], 1, "Ende des Krieges in Europa."),
    q("Was endete damit politisch?", ["Nur die Hanse", "Die NS-Herrschaft", "Nur der Wiener Kongress", "Nur 1848"], 1, "Diktatur vorbei."),
    q("Wer befreite die Lager?", ["Nur die NSDAP", "Alliierte Truppen", "Nur der Adel", "Nur die Hanse"], 1, "Befreiung 1944/45."),
    q("Was begannen 1945/46 in Nürnberg?", ["Nur Schulferien", "Prozesse gegen Hauptkriegsverbrecher", "Nur Flottenbau", "Nur den Euro"], 1, "Juristische Aufarbeitung."),
    q("Was meint Erinnerungspflicht?", ["Vergessen ohne Lernen", "Erinnern, Aufklären und Verantwortung", "Nur Kriegsverherrlichung", "Nur Agrarreform"], 1, "Demokratische Pflicht."),
    q("Was ist mit Verantwortung hier gemeint?", ["Nur Kollektivschuld jedes Kindes", "Politische und moralische Pflicht zu erinnern und Menschenwürde zu schützen", "Nur Hanseprivilegien", "Nur Kirchenbau"], 1, "Kritische Differenzierung."),
    q("Wie endet Saison 09 zeitlich?", ["1871", "Mit 1945", "Mit 1815", "Mit der Bandkeramik"], 1, "Kapitulation und Neubeginn."),
    q("Was folgt historisch als nächste Epoche?", ["Nur das Mittelalter", "Teilung und Wiedervereinigung", "Nur die Hanse erneut", "Nur 1848 allein"], 1, "Saison 10."),
  ],
  body: [
    "Im Mai 1945 kapitulierte Deutschland bedingungslos; die NS-Herrschaft endete.",
    "Befreiung, Aufarbeitung und Erinnerungspflicht bleiben zentrale Lehren.",
  ],
};
