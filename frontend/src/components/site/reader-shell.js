import { Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth";
import Layout from "@/components/Layout";
import { PublicLayout } from "@/components/site/public-layout";

/** Season and article routes: game shell when logged in, public shell otherwise. */
export function ReaderShell() {
  const { ready, isAuthenticated } = useAuth();

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center gap-2 bg-[#F0E5C9] text-[#6B5A45]">
        <Loader2 className="h-5 w-5 animate-spin" /> Sitzung wird geladen…
      </div>
    );
  }

  if (isAuthenticated) return <Layout />;
  return <PublicLayout />;
}
