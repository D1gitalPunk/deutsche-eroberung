import { supabase } from "@/lib/supabase";

const LEGACY_PLAYER_KEY = "de-player-v2";

export function playerStorageKey(userId) {
  return userId ? `${LEGACY_PLAYER_KEY}:${userId}` : LEGACY_PLAYER_KEY;
}

export function readLocalPlayer(userId, fallback) {
  try {
    const scoped = localStorage.getItem(playerStorageKey(userId));
    if (scoped) return { ...fallback, ...JSON.parse(scoped) };
    // One-shot migrate from pre-auth global blob
    const legacy = localStorage.getItem(LEGACY_PLAYER_KEY);
    if (legacy) return { ...fallback, ...JSON.parse(legacy) };
  } catch {
    /* ignore */
  }
  return { ...fallback };
}

export function writeLocalPlayer(userId, player) {
  if (!userId) return;
  try {
    localStorage.setItem(playerStorageKey(userId), JSON.stringify(player));
  } catch {
    /* ignore quota */
  }
}

function starsFromState(state) {
  return Object.values(state?.results || {}).reduce((a, r) => a + (r?.stars || 0), 0);
}

export async function fetchRemotePlayerState(userId) {
  if (!supabase || !userId) return null;
  const { data, error } = await supabase
    .from("player_progress")
    .select("state")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  return data?.state || null;
}

export async function upsertPlayerProgress(userId, state) {
  if (!supabase || !userId || !state) return;
  const { error } = await supabase.from("player_progress").upsert(
    {
      user_id: userId,
      state,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" },
  );
  if (error) throw error;
}

export async function mirrorProfileStats(userId, state) {
  if (!supabase || !userId || !state) return;
  const { error } = await supabase
    .from("profiles")
    .update({
      display_name: state.name || null,
      banner: state.banner || "#8A2F2F",
      home_region: state.homeRegion || null,
      xp: state.xp || 0,
      stars: starsFromState(state),
      trophies: state.duels?.trophies || 0,
      streak: state.streak || 0,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);
  if (error) throw error;
}

export async function fetchLeaderboardRows({ limit = 50 } = {}) {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("leaderboard_stats")
    .select("id, display_name, home_region, banner, xp, stars, trophies, streak")
    .order("xp", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data || []).map((row) => ({
    id: row.id,
    name: row.display_name || "Spieler",
    region: row.home_region || "—",
    banner: row.banner || "#8A2F2F",
    xp: row.xp || 0,
    stars: row.stars || 0,
    trophies: row.trophies || 0,
    streak: row.streak || 0,
  }));
}
