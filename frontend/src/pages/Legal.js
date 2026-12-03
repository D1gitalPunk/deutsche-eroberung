import { Link } from "react-router-dom";
import { ArrowLeft, Crown } from "lucide-react";

const TEXT = {
  impressum: {
    title: "Impressum",
    body: [
      "Deutsche Eroberung ist ein nicht-kommerzieller Lernspiel-Prototyp.",
      "Verantwortlich für den Inhalt (Platzhalter – vor Veröffentlichung ausfüllen): Name, Anschrift und Kontakt des Betreibers.",
      "Alle Spielinhalte wurden zu Bildungszwecken erstellt. Genannte Quellen sind in den jeweiligen Artikeln angegeben.",
    ],
  },
  datenschutz: {
    title: "Datenschutz",
    body: [
      "Dieses Spiel speichert Spielstände ausschließlich lokal in deinem Browser (localStorage): Spielername, XP, Ergebnisse, Missionen und Einstellungen.",
      "Es werden keine personenbezogenen Daten an einen Server übertragen und keine Tracking-Cookies gesetzt. Externe Bilder (Unsplash) werden von deren Servern geladen; dabei gelten die Datenschutzbestimmungen des Anbieters.",
      "Du kannst deinen Spielstand jederzeit im Profil über „Fortschritt zurücksetzen“ löschen.",
    ],
  },
};

export default function Legal({ type }) {
  const t = TEXT[type] || TEXT.impressum;
  return (
    <div className="min-h-screen bg-[#F0E5C9] text-[#2A1E14]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-extrabold text-[#7D6A52] hover:text-[#2A1E14]"><ArrowLeft className="w-4 h-4" />Zur Startseite</Link>
        <div className="flex items-center gap-3 mt-8">
          <span className="w-10 h-10 rounded-md bg-[#8A2F2F] border-2 border-[#E8C46A] flex items-center justify-center"><Crown className="w-5 h-5 text-[#E8C46A]" /></span>
          <h1 className="font-display font-extrabold text-4xl">{t.title}</h1>
        </div>
        <div className="card-game p-6 sm:p-8 mt-6 space-y-4">
          {t.body.map((p) => <p key={p} className="font-semibold text-[#4A3A2A] leading-relaxed">{p}</p>)}
        </div>
        <Link to="/spiel" className="btn3d inline-block mt-8 px-8 py-3 bg-[#4F7A3A] [--edge:#34522A] text-white">Zum Spiel</Link>
      </div>
    </div>
  );
}
