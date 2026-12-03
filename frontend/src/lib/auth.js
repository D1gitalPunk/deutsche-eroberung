import { createContext, useContext, useMemo, useState } from "react";

/**
 * Local free-account auth for now.
 * Swap the storage helpers for Supabase Auth once DigitalOcean + Supabase are wired.
 * Session shape stays the same: { id, email, displayName, createdAt }.
 *
 * AUTH_BYPASS: skip signup/login locally until Supabase is connected.
 * Set to false before shipping real auth.
 */
export const AUTH_BYPASS = true;

const DEV_USER = {
  id: "local-dev",
  email: "dev@local.test",
  displayName: "Entwickler",
  createdAt: "2026-01-01T00:00:00.000Z",
};

const ACCOUNTS_KEY = "de-accounts-v1";
const SESSION_KEY = "de-session-v1";
const Ctx = createContext(null);

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || "") ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function publicUser(account) {
  if (!account) return null;
  return {
    id: account.id,
    email: account.email,
    displayName: account.displayName,
    createdAt: account.createdAt,
  };
}

function readSessionUser() {
  if (typeof window === "undefined") return null;
  const session = readJson(SESSION_KEY, null);
  if (!session?.id) return null;
  const accounts = readJson(ACCOUNTS_KEY, []);
  const account = accounts.find((a) => a.id === session.id);
  return publicUser(account || session);
}

export function AuthProvider({ children }) {
  // Sync initial read avoids flashing the public shell for logged-in players.
  const [user, setUser] = useState(() => (AUTH_BYPASS ? DEV_USER : readSessionUser()));
  const [ready] = useState(true);

  const signUp = async ({ email, password, displayName }) => {
    if (AUTH_BYPASS) {
      setUser(DEV_USER);
      return DEV_USER;
    }
    const normalized = normalizeEmail(email);
    if (!normalized || !normalized.includes("@")) throw new Error("Bitte eine gültige E-Mail angeben.");
    if (!password || password.length < 6) throw new Error("Passwort mindestens 6 Zeichen.");
    const name = String(displayName || "").trim() || normalized.split("@")[0];

    const accounts = readJson(ACCOUNTS_KEY, []);
    if (accounts.some((a) => a.email === normalized)) throw new Error("Für diese E-Mail gibt es schon ein Konto. Bitte anmelden.");

    const salt = crypto.randomUUID();
    const passwordHash = await hashPassword(password, salt);
    const account = {
      id: crypto.randomUUID(),
      email: normalized,
      displayName: name,
      salt,
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    writeJson(ACCOUNTS_KEY, [...accounts, account]);
    const session = publicUser(account);
    writeJson(SESSION_KEY, session);
    setUser(session);
    return session;
  };

  const signIn = async ({ email, password }) => {
    if (AUTH_BYPASS) {
      setUser(DEV_USER);
      return DEV_USER;
    }
    const normalized = normalizeEmail(email);
    const accounts = readJson(ACCOUNTS_KEY, []);
    const account = accounts.find((a) => a.email === normalized);
    if (!account) throw new Error("Konto nicht gefunden. Bitte zuerst kostenlos registrieren.");
    const passwordHash = await hashPassword(password, account.salt);
    if (passwordHash !== account.passwordHash) throw new Error("E-Mail oder Passwort ist falsch.");
    const session = publicUser(account);
    writeJson(SESSION_KEY, session);
    setUser(session);
    return session;
  };

  const signOut = () => {
    if (AUTH_BYPASS) {
      setUser(DEV_USER);
      return;
    }
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user: AUTH_BYPASS ? user || DEV_USER : user,
      ready,
      isAuthenticated: AUTH_BYPASS || Boolean(user),
      authBypass: AUTH_BYPASS,
      signUp,
      signIn,
      signOut,
    }),
    [user, ready],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
