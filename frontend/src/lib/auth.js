import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";

/**
 * Free-account auth via Supabase when env is configured.
 * REACT_APP_AUTH_BYPASS=true keeps the old local-dev skip (do not use in production).
 */
export const AUTH_BYPASS = process.env.REACT_APP_AUTH_BYPASS === "true";

/** Comma-separated admin emails for Redaktion (client-side gate). */
export function parseAdminEmails(raw = process.env.REACT_APP_ADMIN_EMAILS) {
  return String(raw || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email, allowlist = parseAdminEmails()) {
  const normalized = String(email || "").trim().toLowerCase();
  if (!normalized || !allowlist.length) return false;
  return allowlist.includes(normalized);
}

const DEV_USER = {
  id: "local-dev",
  email: "dev@local.test",
  displayName: "Entwickler",
  createdAt: "2026-01-01T00:00:00.000Z",
};

const Ctx = createContext(null);

/** Only in-app paths. Blocks open redirects and bouncing back onto the auth screens. */
export function safeNext(raw) {
  if (typeof raw !== "string" || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) return "/spiel";
  const path = raw.split("#")[0];
  if (path.startsWith("/registrieren") || path.startsWith("/anmelden")) return "/spiel";
  return path || "/spiel";
}

function mapUser(authUser) {
  if (!authUser) return null;
  const metaName = authUser.user_metadata?.display_name;
  return {
    id: authUser.id,
    email: authUser.email || "",
    displayName: String(metaName || "").trim() || (authUser.email || "").split("@")[0] || "Spieler",
    createdAt: authUser.created_at || null,
  };
}

function friendlyAuthError(error) {
  const msg = String(error?.message || error || "Anmeldung fehlgeschlagen");
  if (/invalid login credentials/i.test(msg)) return "E-Mail oder Passwort ist falsch.";
  if (/user already registered/i.test(msg)) return "Für diese E-Mail gibt es schon ein Konto. Bitte anmelden.";
  if (/email not confirmed/i.test(msg)) return "Bitte zuerst die E-Mail-Adresse bestätigen.";
  if (/password/i.test(msg) && /at least|least|characters|kurz|short/i.test(msg))
    return "Passwort mindestens 6 Zeichen.";
  return msg;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => (AUTH_BYPASS ? DEV_USER : null));
  const [ready, setReady] = useState(AUTH_BYPASS);
  const sessionGen = useRef(0);

  useEffect(() => {
    if (AUTH_BYPASS || !supabase) {
      setReady(true);
      return undefined;
    }

    let alive = true;
    const genAtStart = sessionGen.current;
    const timer = setTimeout(() => {
      if (alive) setReady(true);
    }, 4000);

    supabase.auth.getSession().then(({ data, error }) => {
      if (!alive || sessionGen.current !== genAtStart) return;
      if (error) console.warn("Supabase session:", error.message);
      setUser(mapUser(data.session?.user));
      setReady(true);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!alive) return;
      if (sessionGen.current !== genAtStart && !session) return;
      setUser(mapUser(session?.user));
      setReady(true);
    });

    return () => {
      alive = false;
      clearTimeout(timer);
      data.subscription.unsubscribe();
    };
  }, []);

  const signUp = async ({ email, password, displayName }) => {
    if (AUTH_BYPASS) {
      setUser(DEV_USER);
      return DEV_USER;
    }
    if (!supabase) throw new Error("Supabase ist nicht konfiguriert. Bitte REACT_APP_SUPABASE_URL und ANON_KEY setzen.");

    const normalized = String(email || "").trim().toLowerCase();
    if (!normalized || !normalized.includes("@")) throw new Error("Bitte eine gültige E-Mail angeben.");
    if (!password || password.length < 6) throw new Error("Passwort mindestens 6 Zeichen.");
    const name = String(displayName || "").trim() || normalized.split("@")[0];

    const { data, error } = await supabase.auth.signUp({
      email: normalized,
      password,
      options: { data: { display_name: name } },
    });
    if (error) throw new Error(friendlyAuthError(error));

    if (!data.session) {
      throw new Error("Konto erstellt. Bitte E-Mail bestätigen, danach anmelden.");
    }

    const sessionUser = mapUser(data.user);
    sessionGen.current += 1;
    setUser(sessionUser);
    setReady(true);
    return sessionUser;
  };

  const signIn = async ({ email, password }) => {
    if (AUTH_BYPASS) {
      setUser(DEV_USER);
      return DEV_USER;
    }
    if (!supabase) throw new Error("Supabase ist nicht konfiguriert. Bitte REACT_APP_SUPABASE_URL und ANON_KEY setzen.");

    const normalized = String(email || "").trim().toLowerCase();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: normalized,
      password,
    });
    if (error) throw new Error(friendlyAuthError(error));

    const sessionUser = mapUser(data.user);
    sessionGen.current += 1;
    setUser(sessionUser);
    setReady(true);
    return sessionUser;
  };

  const signOut = async () => {
    if (AUTH_BYPASS) {
      setUser(DEV_USER);
      return;
    }
    if (supabase) await supabase.auth.signOut();
    setUser(null);
  };

  const value = useMemo(() => {
    const current = AUTH_BYPASS ? user || DEV_USER : user;
    return {
      user: current,
      ready,
      isAuthenticated: AUTH_BYPASS || Boolean(user),
      isAdmin: AUTH_BYPASS || isAdminEmail(current?.email),
      authBypass: AUTH_BYPASS,
      signUp,
      signIn,
      signOut,
    };
  }, [user, ready]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
