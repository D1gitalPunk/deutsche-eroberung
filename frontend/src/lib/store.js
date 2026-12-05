import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { ERAS } from "@/data/eras";
import { checkpointPassed, isCheckpointQuest, questCleared } from "@/lib/checkpoints";
import { useAuth } from "@/lib/auth";
import { startMusic, stopMusic } from "@/lib/music";
import {
  fetchRemotePlayerState,
  mirrorProfileStats,
  readLocalPlayer,
  upsertPlayerProgress,
  writeLocalPlayer,
} from "@/lib/player-sync";
import { today, dayDiff, rankIndex, missionsFor, levelsFor, passed, rollReward, BADGES, VIDEO_XP } from "@/lib/game";

const Ctx = createContext(null);
// Bump whenever shipped lexicon/SEO article data changes — localStorage otherwise keeps stale articles.
const CONTENT_VERSION = "105";

function isRichArticle(art, minBlocks = 20) {
  return Boolean(art?.blocks?.length && art.blocks.length >= minBlocks);
}

/** Shipped SEO lexicon articles that must exist as rich blocks in cache. */
const RICH_SEO_GUARDS = [
  { id: "neandertaler", minBlocks: 20, requireBlockTypes: ["video"] },
  { id: "eiszeitkunst", minBlocks: 50, requireBlockTypes: ["video"] },
  { id: "bandkeramik", minBlocks: 50, requireBlockTypes: ["video"] },
  { id: "nebra", minBlocks: 55, requireBlockTypes: ["video"] },
  { id: "kelten", minBlocks: 55, requireBlockTypes: ["video"] },
  { id: "germanen", minBlocks: 40, requireBlockTypes: ["video"] },
  { id: "kimbern-caesar", minBlocks: 40, requireBlockTypes: ["video"] },
  { id: "varusschlacht", minBlocks: 40, requireBlockTypes: ["video"] },
  { id: "limes", minBlocks: 40, requireBlockTypes: ["video"] },
  { id: "roemerstaedte", minBlocks: 40, requireBlockTypes: ["video"] },
  { id: "koeln-321", minBlocks: 35, requireBlockTypes: ["video"] },
  { id: "voelkerwanderung", minBlocks: 40, requireBlockTypes: ["video"] },
  { id: "burgunder", minBlocks: 35, requireBlockTypes: ["video"] },
  { id: "chlodwig", minBlocks: 35 },
  { id: "lex-salica", minBlocks: 30 },
  { id: "hausmeier", minBlocks: 25 },
  { id: "bonifatius", minBlocks: 25 },
  { id: "pippin", minBlocks: 25 },
  { id: "karl-feldzuege", minBlocks: 25 },
  { id: "sachsenkriege", minBlocks: 25 },
  { id: "karl-der-grosse", minBlocks: 35 },
  { id: "aachen", minBlocks: 30 },
  { id: "renaissance", minBlocks: 30 },
  { id: "ludwig-fromme", minBlocks: 30 },
  { id: "verdun", minBlocks: 30 },
  { id: "ostfranken", minBlocks: 30 },
  { id: "normannen-ungarn", minBlocks: 30 },
  { id: "heinrich-i", minBlocks: 30 },
  { id: "otto-grosse", minBlocks: 30 },
  { id: "reichskirche", minBlocks: 30 },
  { id: "theophanu", minBlocks: 30 },
  { id: "otto-iii-heinrich-ii", minBlocks: 30 },
  { id: "salier-speyer", minBlocks: 30 },
  { id: "heinrich-iii", minBlocks: 30 },
  { id: "canossa", minBlocks: 30 },
  { id: "wormser-konkordat", minBlocks: 30 },
  { id: "barbarossa", minBlocks: 30 },
  { id: "heinrich-loewe", minBlocks: 30 },
  { id: "friedrich-ii", minBlocks: 30 },
  { id: "ende-staufer", minBlocks: 30 },
  { id: "rudolf", minBlocks: 30 },
  { id: "sachsenspiegel", minBlocks: 30 },
  { id: "karl-iv", minBlocks: 30 },
  { id: "goldene-bulle", minBlocks: 30 },
  { id: "hanse", minBlocks: 30 },
  { id: "stralsund", minBlocks: 30 },
  { id: "pest", minBlocks: 30 },
  { id: "pogrome", minBlocks: 30 },
  { id: "universitaeten", minBlocks: 30 },
  { id: "konstanz", minBlocks: 30 },
  { id: "gutenberg", minBlocks: 30 },
  { id: "maximilian", minBlocks: 30 },
  { id: "luther", minBlocks: 30 },
  { id: "luther-juden", minBlocks: 30 },
  { id: "augsburg", minBlocks: 30 },
  { id: "dreissigjaehriger-krieg", minBlocks: 30 },
  { id: "westfaelischer-friede", minBlocks: 30 },
  { id: "grosser-kurfuerst", minBlocks: 30 },
  { id: "koenig-in-preussen", minBlocks: 30 },
  { id: "soldatenkoenig", minBlocks: 30 },
  { id: "friedrich-ii-schlesien", minBlocks: 30 },
  { id: "sanssouci", minBlocks: 30 },
  { id: "siebenjaehriger-krieg", minBlocks: 30 },
  { id: "aufklaerung-deutschland", minBlocks: 30 },
  { id: "kant", minBlocks: 30 },
  { id: "ende-altes-reich", minBlocks: 30 },
  { id: "befreiungskriege", minBlocks: 30 },
  { id: "leipzig-1813", minBlocks: 30 },
  { id: "deutscher-bund", minBlocks: 30 },
  { id: "karlsbader-beschluesse", minBlocks: 30 },
  { id: "revolution-1848", minBlocks: 30 },
  { id: "paulskirche", minBlocks: 30 },
  { id: "bismarck-einigung", minBlocks: 30 },
  { id: "reichsgruendung-1871", minBlocks: 30 },
  { id: "industrie-sozialstaat", minBlocks: 30 },
  { id: "sozialgesetzgebung", minBlocks: 30 },
  { id: "kulturkampf-sozialistengesetz", minBlocks: 30 },
  { id: "wilhelminisches-zeitalter", minBlocks: 30 },
  { id: "flottenpolitik", minBlocks: 30 },
  { id: "kolonialismus", minBlocks: 30 },
  { id: "herero-nama", minBlocks: 30 },
  { id: "weg-weltkrieg", minBlocks: 30 },
  { id: "erster-weltkrieg", minBlocks: 30 },
  { id: "novemberrevolution", minBlocks: 30 },
  { id: "weimarer-verfassung", minBlocks: 30 },
  { id: "versailles", minBlocks: 30 },
  { id: "dolchstosslegende", minBlocks: 30 },
  { id: "krisenjahre-weimar", minBlocks: 30 },
  { id: "hyperinflation-1923", minBlocks: 30 },
  { id: "goldene-zwanziger", minBlocks: 30 },
  { id: "weltwirtschaftskrise", minBlocks: 30 },
  { id: "zerstoerung-demokratie", minBlocks: 30 },
  { id: "machtuebertragung-1933", minBlocks: 30 },
  { id: "ermaechtigungsgesetz", minBlocks: 30 },
  { id: "diktatur-terror", minBlocks: 30 },
  { id: "konzentrationslager-frueh", minBlocks: 30 },
  { id: "judenverfolgung-bis-1939", minBlocks: 30 },
  { id: "nuernberger-gesetze", minBlocks: 30 },
  { id: "zweiter-weltkrieg", minBlocks: 30 },
  { id: "holocaust", minBlocks: 30 },
  { id: "kriegsende-verantwortung", minBlocks: 30 },
  { id: "besatzung", minBlocks: 30 },
  { id: "luftbruecke", minBlocks: 30 },
  { id: "mauer", minBlocks: 30 },
  { id: "friedliche-revolution", minBlocks: 30 },
  { id: "einigungsvertrag", minBlocks: 30 },
  { id: "hauptstadtbeschluss", minBlocks: 30 },
  { id: "berliner-republik", minBlocks: 30 },
  { id: "reformen-90er", minBlocks: 30 },
  { id: "maastricht-euro", minBlocks: 30 },
  { id: "eu-erweiterung", minBlocks: 30 },
  { id: "migration-gesellschaft", minBlocks: 30 },
  { id: "energiewende-klima", minBlocks: 30 },
  { id: "aussenpolitik-nach-1990", minBlocks: 30 },
];

function findCachedArticle(eras, id) {
  for (const era of eras || []) {
    const art = era?.articles?.find((a) => a.id === id);
    if (art) return art;
  }
  return null;
}

function hasRequiredBlocks(art, requireBlockTypes = []) {
  if (!requireBlockTypes.length) return true;
  const types = new Set((art?.blocks || []).map((b) => b.type));
  return requireBlockTypes.every((t) => types.has(t));
}

function figureSrcs(art) {
  return (art?.blocks || []).filter((b) => b.type === "figure" && b.src).map((b) => b.src);
}

function hasStaleFigureAssets(eras) {
  // Deleted SVG placeholders or swapped media must bust cache even when block counts match.
  for (const era of eras || []) {
    for (const art of era.articles || []) {
      for (const src of figureSrcs(art)) {
        if (String(src).endsWith(".svg")) return true;
      }
    }
  }
  // Compare every shipped article's figures to cache (not only RICH_SEO_GUARDS).
  for (const era of ERAS || []) {
    for (const shipped of era.articles || []) {
      const cached = findCachedArticle(eras, shipped.id);
      if (!cached) continue;
      if (figureSrcs(cached).join("|") !== figureSrcs(shipped).join("|")) return true;
    }
  }
  return false;
}

function hasStaleSeoArticles(eras) {
  if (hasStaleFigureAssets(eras)) return true;
  return RICH_SEO_GUARDS.some(({ id, minBlocks, requireBlockTypes }) => {
    const art = findCachedArticle(eras, id);
    return !isRichArticle(art, minBlocks) || !hasRequiredBlocks(art, requireBlockTypes);
  });
}

function seedEras() {
  try {
    localStorage.setItem("de-content", JSON.stringify(ERAS));
    localStorage.setItem("de-content-v", CONTENT_VERSION);
  } catch { /* ignore quota / private mode */ }
  return ERAS;
}

function loadEras() {
  try {
    const cachedVersion = localStorage.getItem("de-content-v");
    if (cachedVersion !== CONTENT_VERSION) return seedEras();
    const cached = JSON.parse(localStorage.getItem("de-content") || "null");
    if (!Array.isArray(cached) || !cached.length) return seedEras();
    if (hasStaleSeoArticles(cached)) return seedEras();
    return cached;
  } catch {
    return ERAS;
  }
}

const INITIAL = {
  name: "Gast", xp: 0, streak: 0, bestStreak: 0, lastPlayed: null, days: [], freezes: 0, extraHearts: 0,
  results: {}, periodic: {}, read: [], watched: [], perfect: false, totalCorrect: 0,
  missions: { date: null, progress: {}, claimed: [], chest: false },
  chests: [], cards: [], duels: { won: 0, lost: 0, draw: 0, trophies: 0, history: [] },
  milestones: [], seasonChests: [], pendingRanks: [], banner: "#8A2F2F", homeRegion: null,
};

const seasonDone = (era, results) => { const l = levelsFor(era); return l.length > 0 && l.every((x) => passed(results[x.quest.id])); };
const addXp = (p, n) => {
  const b = rankIndex(p.xp); const xp = p.xp + n; const a = rankIndex(xp);
  const gained = Array.from({ length: Math.max(0, a - b) }, (_, k) => b + 1 + k);
  return { ...p, xp, pendingRanks: [...(p.pendingRanks || []), ...gained] };
};
const addChest = (p, source) => ({ ...p, chests: [...p.chests, { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, source }] });
const freshMissions = (p) => (p.missions.date === today() ? p : { ...p, missions: { date: today(), progress: {}, claimed: [], chest: false } });

const track = (p0, type, v) => {
  if (!v) return freshMissions(p0);
  let p = freshMissions(p0);
  const list = missionsFor(p.missions.date);
  const progress = { ...p.missions.progress };
  const claimed = [...p.missions.claimed];
  list.filter((m) => m.type === type).forEach((m) => { progress[m.id] = m.max ? Math.max(progress[m.id] || 0, v) : (progress[m.id] || 0) + v; });
  list.forEach((m) => { if (!claimed.includes(m.id) && (progress[m.id] || 0) >= m.goal) { claimed.push(m.id); p = addXp(p, m.xp); } });
  p = { ...p, missions: { ...p.missions, progress, claimed } };
  if (claimed.length === list.length && !p.missions.chest) p = addChest({ ...p, missions: { ...p.missions, chest: true } }, "Tagesmissionen");
  return p;
};

const bump = (p) => {
  const t = today();
  if (p.lastPlayed === t) return p;
  const gap = p.lastPlayed ? dayDiff(p.lastPlayed, t) : 99;
  let streak = 1; let freezes = p.freezes;
  if (gap === 1) streak = p.streak + 1;
  else if (gap === 2 && freezes > 0) { streak = p.streak + 1; freezes -= 1; }
  let n = { ...p, lastPlayed: t, streak, freezes, bestStreak: Math.max(p.bestStreak, streak), days: [...p.days, t].slice(-60) };
  [3, 7, 30].forEach((m) => { if (streak >= m && !n.milestones.includes(m)) n = addChest({ ...n, milestones: [...n.milestones, m] }, `${m}-Tage-Serie`); });
  return n;
};

export const StoreProvider = ({ children }) => {
  const { user, ready: authReady, authBypass } = useAuth();
  const userId = user?.id || null;
  const [player, setPlayer] = useState(() => ({ ...INITIAL }));
  const [progressReady, setProgressReady] = useState(false);
  const [eras, setEras] = useState(() => loadEras());
  const [muted, setMuted] = useState(() => localStorage.getItem("de-muted") === "1");
  const ref = useRef(player);
  const syncTimer = useRef(null);
  const loadedForUser = useRef(null);

  useEffect(() => {
    // Never stamp a new CONTENT_VERSION onto a stale in-memory snapshot (HMR race).
    if (hasStaleSeoArticles(eras)) return;
    try {
      localStorage.setItem("de-content", JSON.stringify(eras));
      localStorage.setItem("de-content-v", CONTENT_VERSION);
    } catch { /* ignore */ }
  }, [eras]);

  // Hot reload / tab already open: force fresh ERAS when version or rich articles are missing.
  useEffect(() => {
    if (localStorage.getItem("de-content-v") !== CONTENT_VERSION || hasStaleSeoArticles(eras))
      setEras(seedEras());
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Load per-user progress from Supabase (or local cache / legacy migrate).
  useEffect(() => {
    if (!authReady) return undefined;
    let cancelled = false;

    async function hydrate() {
      if (!userId || authBypass) {
        const local = readLocalPlayer(null, INITIAL);
        if (!cancelled) {
          ref.current = local;
          setPlayer(local);
          loadedForUser.current = userId || "anon";
          setProgressReady(true);
        }
        return;
      }

      setProgressReady(false);
      loadedForUser.current = null;
      try {
        const remote = await fetchRemotePlayerState(userId);
        const loaded = remote && typeof remote === "object"
          ? { ...INITIAL, ...remote }
          : readLocalPlayer(userId, INITIAL);
        let next = { ...loaded, watched: Array.isArray(loaded.watched) ? loaded.watched : [] };
        if (user?.displayName && (!next.name || next.name === "Gast"))
          next = { ...next, name: user.displayName };
        if (!cancelled) {
          ref.current = next;
          setPlayer(next);
          writeLocalPlayer(userId, next);
          loadedForUser.current = userId;
          setProgressReady(true);
          if (!remote) {
            try {
              await upsertPlayerProgress(userId, next);
              await mirrorProfileStats(userId, next);
            } catch (err) {
              console.warn("Initial progress sync failed:", err?.message || err);
            }
          }
        }
      } catch (err) {
        console.warn("Progress load failed:", err?.message || err);
        const local = readLocalPlayer(userId, INITIAL);
        if (!cancelled) {
          ref.current = local;
          setPlayer(local);
          loadedForUser.current = userId;
          setProgressReady(true);
        }
      }
    }

    hydrate();
    return () => { cancelled = true; };
  }, [authReady, userId, authBypass, user?.displayName]);

  // Debounced cloud + local persist after mutations.
  useEffect(() => {
    if (!progressReady || !userId || authBypass) return undefined;
    if (loadedForUser.current !== userId) return undefined;

    writeLocalPlayer(userId, player);
    if (syncTimer.current) clearTimeout(syncTimer.current);
    syncTimer.current = setTimeout(async () => {
      try {
        await upsertPlayerProgress(userId, player);
        await mirrorProfileStats(userId, player);
      } catch (err) {
        console.warn("Progress sync failed:", err?.message || err);
      }
    }, 700);

    return () => {
      if (syncTimer.current) clearTimeout(syncTimer.current);
    };
  }, [player, progressReady, userId, authBypass]);

  const apply = (fn) => {
    const prev = ref.current; const next = fn(prev);
    ref.current = next; setPlayer(next);
    const list = missionsFor(next.missions.date || today());
    next.missions.claimed.filter((id) => !(prev.missions.date === next.missions.date && prev.missions.claimed.includes(id)))
      .forEach((id) => { const m = list.find((x) => x.id === id); if (m) toast.success(`Mission erfüllt: ${m.label}`, { description: `+${m.xp} XP` }); });
    next.chests.filter((c) => !prev.chests.some((x) => x.id === c.id)).forEach((c) => toast(`Truhe erhalten! (${c.source})`, { description: "Öffne sie unter Missionen." }));
    return next;
  };

  const finishQuest = (era, questId, { correct, total, stars, xp: raw, maxCombo }) => {
    const xp = questCleared(questId, ref.current.results[questId]) ? Math.round(raw / 2) : raw;
    const starsSaved = isCheckpointQuest(questId) && checkpointPassed({ score: correct, total }) ? Math.max(stars, 1) : stars;
    apply((p) => {
    const prev = p.results[questId];
    const results = { ...p.results, [questId]: { eraId: era.id, score: Math.max(correct, prev?.score || 0), total, stars: Math.max(starsSaved, prev?.stars || 0) } };
    let n = { ...p, results, perfect: p.perfect || starsSaved === 3, totalCorrect: p.totalCorrect + correct };
    n = addXp(n, xp);
    n = track(n, "correct", correct); n = track(n, "combo", maxCombo);
    n = track(n, "stars", Math.max(0, starsSaved - (prev?.stars || 0)));
    if (!isCheckpointQuest(questId) && starsSaved >= 1) n = track(n, "level", 1);
    n = bump(n);
    if (seasonDone(era, n.results) && !n.seasonChests.includes(era.id)) n = addChest({ ...n, seasonChests: [...n.seasonChests, era.id] }, `Saison ${era.num}`);
    return n;
    });
    return xp;
  };

  const finishPeriodic = (key, { correct, xp, maxCombo }) => apply((p) => {
    const repeat = Boolean(p.periodic[key]);
    let n = { ...p, periodic: repeat ? p.periodic : { ...p.periodic, [key]: { correct } }, totalCorrect: p.totalCorrect + correct };
    if (!repeat) n = addXp(n, xp);
    n = track(n, "correct", correct); n = track(n, "combo", maxCombo);
    return bump(n);
  });

  const finishDuel = ({ opponent, result, correct, xp, maxCombo, me, them }) => apply((p) => {
    const d = p.duels;
    const duels = { won: d.won + (result === "won"), lost: d.lost + (result === "lost"), draw: d.draw + (result === "draw"),
      trophies: d.trophies + (result === "won" ? 3 : result === "draw" ? 1 : 0),
      history: [{ opponent, result, me, them, date: today() }, ...d.history].slice(0, 10) };
    let n = addXp({ ...p, duels, totalCorrect: p.totalCorrect + correct }, xp);
    n = track(n, "duel", 1); n = track(n, "correct", correct); n = track(n, "combo", maxCombo);
    return bump(n);
  });

  const markRead = (id) => {
    if (ref.current.read.includes(id)) return false;
    apply((p) => track(addXp({ ...p, read: [...p.read, id] }, 10), "read", 1));
    return true;
  };

  const rewardVideo = (id) => {
    if (!id || (ref.current.watched || []).includes(id)) return false;
    apply((p) => bump(addXp({ ...p, watched: [...(p.watched || []), id] }, VIDEO_XP)));
    toast.success("Video zu Ende gesehen", { description: `+${VIDEO_XP} XP` });
    return true;
  };

  const openChest = (id) => {
    const reward = rollReward(ref.current.cards);
    apply((p) => {
      let n = { ...p, chests: p.chests.filter((c) => c.id !== id) };
      if (reward.type === "xp") n = addXp(n, reward.amount);
      if (reward.type === "freeze") n = { ...n, freezes: n.freezes + 1 };
      if (reward.type === "heart") n = { ...n, extraHearts: n.extraHearts + 1 };
      if (reward.type === "card") n = { ...n, cards: [...n.cards, reward.card.id] };
      return n;
    });
    return reward;
  };

  const consumeExtraHeart = () => { if (ref.current.extraHearts < 1) return false; apply((p) => ({ ...p, extraHearts: p.extraHearts - 1 })); return true; };
  const clearRank = () => apply((p) => ({ ...p, pendingRanks: (p.pendingRanks || []).slice(1) }));
  const setBanner = (banner) => apply((p) => ({ ...p, banner }));
  const setName = (name) => apply((p) => ({ ...p, name }));
  const setHomeRegion = (homeRegion) => apply((p) => ({ ...p, homeRegion }));
  const resetPlayer = () => {
    ref.current = INITIAL;
    setPlayer(INITIAL);
    if (userId) writeLocalPlayer(userId, INITIAL);
  };
  useEffect(() => { const go = () => startMusic(); window.addEventListener("pointerdown", go, { once: true }); return () => window.removeEventListener("pointerdown", go); }, []);
  const toggleMute = () => { const m = !muted; localStorage.setItem("de-muted", m ? "1" : "0"); setMuted(m); if (m) stopMusic(); else startMusic(); };
  const updateEra = (id, patch) => setEras((list) => list.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  const resetContent = () => setEras(ERAS);
  const isConquered = (era) => seasonDone(era, player.results);
  const playedPeriod = (key) => Boolean(player.periodic[key]);

  const stats = useMemo(() => {
    const gap = player.lastPlayed ? dayDiff(player.lastPlayed, today()) : 99;
    const streak = gap <= 1 || (gap === 2 && player.freezes > 0) ? player.streak : 0;
    const stars = Object.values(player.results).reduce((a, r) => a + (r.stars || 0), 0);
    const s = { xp: player.xp, rank: rankIndex(player.xp), streak, bestStreak: player.bestStreak, securedToday: player.lastPlayed === today(), stars,
      conquered: eras.filter((e) => seasonDone(e, player.results)).length, perfect: player.perfect, articlesRead: player.read.length,
      played: Object.keys(player.results).length + Object.keys(player.periodic).length + player.duels.history.length,
      duelsWon: player.duels.won, cards: player.cards.length };
    return { ...s, badges: BADGES.filter((b) => b.test(s)).map((b) => b.id) };
  }, [player, eras]);

  const missions = useMemo(() => {
    const p = player.missions.date === today() ? player.missions : { progress: {}, claimed: [], chest: false };
    return { list: missionsFor(today()).map((m) => ({ ...m, progress: Math.min(m.goal, p.progress[m.id] || 0), done: p.claimed.includes(m.id) })), chest: p.chest };
  }, [player]);

  return (
    <Ctx.Provider value={{ player, eras, stats, missions, muted, finishQuest, finishPeriodic, finishDuel, markRead, rewardVideo, openChest, consumeExtraHeart,
      clearRank, setBanner, setName, setHomeRegion, resetPlayer, toggleMute, updateEra, resetContent, isConquered, playedPeriod }}>
      {children}
    </Ctx.Provider>
  );
};

export const useStore = () => useContext(Ctx);
