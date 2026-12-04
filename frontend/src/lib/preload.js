import { useEffect } from "react";
import { seasonArt } from "@/assets/seasons";
import { DUELL_ART, MISSIONEN_ART, PROFIL_ART, RANGLISTE_ART } from "@/assets/scenes";
import { preloadImage, preloadScene } from "@/components/SceneBackdrop";
import { GUIDE_POSES, guideSrc, useCurrentLevel } from "@/lib/guide";

/**
 * Once the game shell is idle, fetch the art the next tab switch will need:
 * the current season's map, the Missionen camp, the Duell arena, the Rangliste forum,
 * the Profil palace and the current guide's poses.
 */
export function useWarmGameArt() {
  const { season, episode } = useCurrentLevel();

  useEffect(() => {
    const warm = () => {
      preloadScene(seasonArt(season));
      preloadScene(MISSIONEN_ART);
      preloadScene(DUELL_ART);
      preloadScene(RANGLISTE_ART);
      preloadScene(PROFIL_ART);
      GUIDE_POSES.forEach((pose) => preloadImage(guideSrc({ pose, season, episode })));
    };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(warm, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(warm, 300);
    return () => window.clearTimeout(timer);
  }, [season, episode]);
}
