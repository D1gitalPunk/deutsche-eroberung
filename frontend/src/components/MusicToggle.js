import { GiSpeaker, GiSpeakerOff } from "react-icons/gi";
import { useLocation } from "react-router-dom";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";

/** True when the game Layout header (with mute-toggle) is on screen. */
export function isGameShellRoute(pathname, isAuthenticated) {
  if (!pathname.startsWith("/spiel")) return false;
  if (pathname.startsWith("/spiel/quiz/")) return false;
  if (/^\/spiel\/epoche\/[^/]+\/quest\//.test(pathname)) return false;
  if (/^\/spiel\/epoche\//.test(pathname) && !isAuthenticated) return false;
  return true;
}

/** Floating control for pages without the game Layout header. */
export function MusicToggle() {
  const { pathname } = useLocation();
  const { isAuthenticated } = useAuth();
  const { muted, toggleMute } = useStore();
  if (isGameShellRoute(pathname, isAuthenticated)) return null;
  return (
    <button
      type="button"
      data-testid="music-quick-toggle"
      onClick={toggleMute}
      aria-pressed={muted}
      aria-label={muted ? "Musik einschalten" : "Musik ausschalten"}
      title={muted ? "Musik an" : "Musik aus"}
      className="fixed bottom-40 lg:bottom-20 right-4 z-40 flex items-center gap-2 rounded-lg chrome border-2 border-[#D9B45E] text-[#F3E3B5] text-sm font-semibold p-3 sm:px-4 shadow-[0_4px_0_#0A132A] active:translate-y-1 active:shadow-none transition-transform hover:brightness-110"
    >
      {muted ? <GiSpeakerOff className="w-5 h-5 shrink-0" /> : <GiSpeaker className="w-5 h-5 shrink-0" />}
      <span className="hidden sm:inline">{muted ? "Musik an" : "Musik aus"}</span>
    </button>
  );
}
