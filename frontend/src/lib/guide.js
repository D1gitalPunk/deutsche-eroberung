import { createContext, createElement, useContext, useMemo } from "react";
import { useStore } from "@/lib/store";
import { levelsFor, passed } from "@/lib/game";

/** Seasons whose stickman guide has been drawn. Others borrow the nearest earlier one. */
export const GUIDE_SEASONS = ["00"];

/** Folgen with their own stickman. Missing ones use the season guide. */
export const GUIDE_EPISODES = [
  "e00-1", "e00-2", "e00-3", "e00-4", "e00-5", "e00-6",
  "e01-1", "e01-2", "e01-3", "e01-4", "e01-5", "e01-6",
  "e02-1", "e02-2", "e02-3", "e02-4", "e02-5", "e02-6",
  "e03-1", "e03-2", "e03-3", "e03-4", "e03-5", "e03-6",
  "q04-1",
  "e05-1", "e05-2", "e05-3", "e05-4", "e05-5", "e05-6",
  "e06-1", "e06-2", "e06-3", "e06-4", "e06-5", "e06-6",
  "e07-1", "e07-2", "e07-3", "e07-4", "e07-5", "e07-6",
  "e08-1", "e08-2", "e08-3", "e08-4", "e08-5", "e08-6",
  "e09-1", "e09-2", "e09-3", "e09-4", "e09-5", "e09-6",
  "q10-1",
  "e11-1", "e11-2", "e11-3", "e11-4", "e11-5", "e11-6",
];

export const GUIDE_POSES = ["happy", "thinking", "surprised", "celebrating", "sad"];

const GuideSeasonContext = createContext(null);

export function GuideSeason({ num, episode, children }) {
  return createElement(GuideSeasonContext.Provider, { value: { season: num || null, episode: episode || null } }, children);
}

export function guideSeasonFor(num) {
  const drawn = GUIDE_SEASONS.filter((s) => s <= (num || "00"));
  return drawn[drawn.length - 1] || GUIDE_SEASONS[0];
}

export function guideSrc({ pose, season, episode } = {}) {
  const safePose = GUIDE_POSES.includes(pose) ? pose : "happy";
  const folder = GUIDE_EPISODES.includes(episode) ? episode : `season-${guideSeasonFor(season)}`;
  return `/guide/${folder}/${safePose}.webp`;
}

export function useCurrentLevel() {
  const { eras, player } = useStore();
  return useMemo(() => {
    for (const era of eras) {
      for (const level of levelsFor(era)) {
        if (!passed(player.results[level.quest.id])) return { season: era.num, episode: level.id };
      }
    }
    return { season: eras[0]?.num || "00", episode: null };
  }, [eras, player.results]);
}

export function useCurrentSeasonNum() {
  return useCurrentLevel().season;
}

export function useGuideSeason() {
  const fromContext = useContext(GuideSeasonContext);
  const current = useCurrentLevel();
  if (!fromContext) return current;
  return {
    season: fromContext.season || current.season,
    episode: fromContext.episode || current.episode,
  };
}
