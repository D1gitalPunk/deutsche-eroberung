import { Navigate, useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { AUTH_BYPASS, useAuth } from "@/lib/auth";

/** Blocks /spiel until a free account session exists (no-op while AUTH_BYPASS). */
export function RequireAuth({ children }) {
  const { ready, isAuthenticated } = useAuth();
  const location = useLocation();

  if (AUTH_BYPASS) return children;

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center gap-2 bg-[#F0E5C9] text-[#6B5A45]">
        <Loader2 className="h-5 w-5 animate-spin" /> Sitzung wird geladen…
      </div>
    );
  }

  if (!isAuthenticated) {
    const next = `${location.pathname}${location.search}`;
    return <Navigate to={`/registrieren?next=${encodeURIComponent(next)}`} replace />;
  }

  return children;
}
