import { Volume2, VolumeX } from "lucide-react";
import { useStore } from "@/lib/store";

/** Always-on floating control to stop/start the background music (and SFX). */
export function MusicToggle() {
  const { muted, toggleMute } = useStore();
  return (
    <button
      type="button"
      data-testid="music-quick-toggle"
      onClick={toggleMute}
      aria-pressed={muted}
      aria-label={muted ? "Musik einschalten" : "Musik ausschalten"}
      title={muted ? "Musik an" : "Musik aus"}
      className="fixed bottom-40 lg:bottom-20 right-4 z-40 flex items-center gap-2 rounded-lg border-2 border-[#E8C46A] bg-[#2A1E14] text-[#F0DCA0] text-sm font-extrabold p-3 sm:px-4 shadow-[0_4px_0_#1A110A] active:translate-y-1 active:shadow-none transition-transform hover:bg-[#3A2A1C]"
    >
      {muted ? <VolumeX className="w-5 h-5 shrink-0" /> : <Volume2 className="w-5 h-5 shrink-0" />}
      <span className="hidden sm:inline">{muted ? "Musik an" : "Musik aus"}</span>
    </button>
  );
}
