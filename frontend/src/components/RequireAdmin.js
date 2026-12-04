import { Navigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { AUTH_BYPASS, useAuth } from "@/lib/auth";

/** Blocks Redaktion unless the signed-in email is on REACT_APP_ADMIN_EMAILS (or AUTH_BYPASS). */
export function RequireAdmin({ children }) {
  const { ready, isAdmin } = useAuth();

  if (AUTH_BYPASS) return children;

  if (!ready) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center gap-2 text-[#6B5A45]">
        <Loader2 className="h-5 w-5 animate-spin" /> Sitzung wird geladen…
      </div>
    );
  }

  if (!isAdmin) return <Navigate to="/spiel" replace />;

  return children;
}
