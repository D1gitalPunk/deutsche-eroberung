import { createContext, createElement, useContext, useMemo } from "react";
import { useStore } from "@/lib/store";
import { levelsFor, passed } from "@/lib/game";

/** Seasons whose stickman guide has been drawn. Others borrow the nearest earlier one. */
export const GUIDE_SEASONS = ["00"];

export const GUIDE_POSES = ["happy", "thinking", "surprised", "celebrating", "sad"];

const GuideSeasonContext = createContext(null);

export function GuideSeason({ num, children }) {
  return createElement(GuideSeasonContext.Provider, { value: num }, children);
}

export function guideSeasonFor(num) {
  const drawn = GUIDE_SEASONS.filter((s) => s <= (num || "00"));
  return drawn[drawn.length - 1] || GUIDE_SEASONS[0];
}

export function guideSrc({ pose, season }) {
  const safePose = GUIDE_POSES.includes(pose) ? pose : "happy";
  return `/guide/season-${guideSeasonFor(season)}/${safePose}.webp`;
}

export function useCurrentSeasonNum() {
  const { eras, player } = useStore();
  return useMemo(() => {
    for (const e of eras) for (const l of levelsFor(e)) if (!passed(player.results[l.quest.id])) return e.num;
    return eras[0]?.num || "00";
  }, [eras, player.results]);
}

export function useGuideSeason() {
  const fromContext = useContext(GuideSeasonContext);
  const current = useCurrentSeasonNum();
  return fromContext || current;
}
