import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { SiteLogo } from "@/components/site/brand";
import { toast } from "sonner";
import { safeNext, useAuth } from "@/lib/auth";

const fieldClass =
  "w-full rounded-lg border-2 border-[#B89B6A] bg-[#FBF6E8] px-3 py-2.5 text-sm font-semibold text-[#2A1E14] outline-none focus:border-[#8A2F2F]";

export default function Auth({ mode = "signup" }) {
  const isSignup = mode === "signup";
  const { signUp, signIn, isAuthenticated, ready } = useAuth();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const next = safeNext(params.get("next"));

  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const title = useMemo(
    () => (isSignup ? "Kostenloses Konto erstellen" : "Anmelden"),
    [isSignup],
  );

  useEffect(() => {
    if (ready && isAuthenticated) navigate(next, { replace: true });
  }, [ready, isAuthenticated, next, navigate]);

  if (!ready || isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center gap-2 bg-[#F0E5C9] text-[#6B5A45]" data-testid="auth-redirect">
        <Loader2 className="h-5 w-5 animate-spin" />
        {isAuthenticated ? "Weiter zum Feldzug…" : "Sitzung wird geladen…"}
      </div>
    );
  }

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (isSignup) await signUp({ email, password, displayName });
      else await signIn({ email, password });
      toast.success(isSignup ? "Konto erstellt – willkommen im Feldzug!" : "Willkommen zurück!");
      navigate(next, { replace: true });
    } catch (err) {
      toast.error(err.message || "Anmeldung fehlgeschlagen");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0E5C9] text-[#2A1E14]">
      <header className="chrome chrome-trim-b">
        <div className="mx-auto flex h-16 max-w-lg items-center justify-between px-4">
          <SiteLogo testId="auth-logo" />
          <Link to="/" className="text-sm font-semibold text-[#D8D0C2] hover:text-[#F7DA8A]">Startseite</Link>
        </div>
      </header>

      <main className="mx-auto max-w-md px-4 py-10">
        <div className="rounded-2xl border-[3px] border-[#8A6A3C] bg-[#FBF6E8] p-6 shadow-[0_12px_28px_-16px_rgba(42,30,20,.5)] sm:p-8">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#8A2F2F]">
            Free to play
          </p>
          <h1 className="mt-2 font-display text-3xl font-black">{title}</h1>
          <p className="mt-2 font-semibold text-[#6B5A45]">
            Das Spiel ist kostenlos. Zum Spielen brauchst du ein kostenloses Konto – Lexikon-Artikel und Startseite bleiben ohne Login offen. Fortschritt und XP werden in deinem Profil gespeichert.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4" data-testid="auth-form">
            {isSignup && (
              <label className="block">
                <span className="mb-1 block text-xs font-extrabold uppercase tracking-widest text-[#8F7C62]">Anzeigename</span>
                <input className={fieldClass} value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Geschichtsfan" autoComplete="nickname" />
              </label>
            )}
            <label className="block">
              <span className="mb-1 block text-xs font-extrabold uppercase tracking-widest text-[#8F7C62]">E-Mail</span>
              <input className={fieldClass} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" data-testid="auth-email" />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-extrabold uppercase tracking-widest text-[#8F7C62]">Passwort</span>
              <input className={fieldClass} type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={isSignup ? "new-password" : "current-password"} data-testid="auth-password" />
            </label>

            <button
              type="submit"
              disabled={busy}
              className="btn3d mt-2 flex w-full items-center justify-center gap-2 bg-[#4F7A3A] [--edge:#34522A] py-3.5 text-white disabled:opacity-60"
              data-testid="auth-submit"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {isSignup ? "Kostenlos registrieren" : "Anmelden & spielen"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm font-semibold text-[#6B5A45]">
            {isSignup ? (
              <>
                Schon ein Konto?{" "}
                <Link to={`/anmelden?next=${encodeURIComponent(next)}`} className="font-extrabold text-[#8A2F2F] underline" data-testid="auth-switch-login">
                  Anmelden
                </Link>
              </>
            ) : (
              <>
                Neu hier?{" "}
                <Link to={`/registrieren?next=${encodeURIComponent(next)}`} className="font-extrabold text-[#8A2F2F] underline" data-testid="auth-switch-signup">
                  Kostenlos registrieren
                </Link>
              </>
            )}
          </p>
        </div>
      </main>
    </div>
  );
}
