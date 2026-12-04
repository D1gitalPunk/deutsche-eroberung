import { levelsFor, passed } from "@/lib/game";

export function checkpointQuestId(articleId, checkpointId) {
  return `qc-${articleId}-${checkpointId}`;
}

export function isCheckpointQuest(questId) {
  return typeof questId === "string" && questId.startsWith("qc-");
}

/** At least two thirds correct. 2 of 3 passes; the boss quiz still uses 70%. */
export function checkpointPassed(result) {
  if (!result || !result.total) return false;
  return result.score * 3 >= result.total * 2;
}

export function questCleared(questId, result) {
  return isCheckpointQuest(questId) ? checkpointPassed(result) : passed(result);
}

function sectionGroups(blocks) {
  const groups = [];
  let current = { id: null, blocks: [] };
  for (const block of blocks || []) {
    if (block.type === "h2") {
      if (current.blocks.length || current.id) groups.push(current);
      current = { id: block.id || "", blocks: [block] };
    } else {
      current.blocks.push(block);
    }
  }
  if (current.blocks.length || current.id) groups.push(current);
  return groups;
}

export function inspectCheckpoints(article) {
  const checkpoints = article?.checkpoints || [];
  const groups = sectionGroups(article?.blocks);
  const h2Ids = groups.filter((group) => group.id).map((group) => group.id);
  const claimed = checkpoints.flatMap((step) => step.sections || []);
  const missing = h2Ids.filter((id) => !claimed.includes(id));
  const unknown = claimed.filter((id) => !h2Ids.includes(id));
  const steps = checkpoints.map((step, index) => ({
    ...step,
    questId: checkpointQuestId(article.id, step.id),
    blocks: groups
      .filter((group) => (group.id == null && index === 0) || step.sections.includes(group.id))
      .flatMap((group) => group.blocks),
  }));
  return { steps, missing, unknown };
}

export function sliceCheckpoints(article) {
  const report = inspectCheckpoints(article);
  if (report.missing.length || report.unknown.length) {
    throw new Error(
      `Checkpoint mismatch for ${article?.id}: missing ${report.missing.join(", ")}; unknown ${report.unknown.join(", ")}`,
    );
  }
  return report.steps;
}

export function articleCheckpointsDone(article, results) {
  const steps = article?.checkpoints || [];
  if (!steps.length) return true;
  return steps.every((step) => checkpointPassed(results?.[checkpointQuestId(article.id, step.id)]));
}

export function episodeCheckpointsReady(level, results) {
  const gated = (level?.articles || []).filter((article) => article.checkpoints?.length);
  if (!gated.length) return true;
  return gated.every((article) => articleCheckpointsDone(article, results));
}

/** How many steps the player may open. The next one unlocks only after a pass. */
export function readableCheckpointCount(article, results) {
  const steps = article?.checkpoints || [];
  let count = 0;
  for (const step of steps) {
    count += 1;
    if (!checkpointPassed(results?.[checkpointQuestId(article.id, step.id)])) break;
  }
  return count;
}

export function campaignProgress(eras, results) {
  let units = 0;
  let done = 0;
  for (const era of eras || []) {
    for (const level of levelsFor(era)) {
      units += 1;
      if (passed(results?.[level.quest.id])) done += 1;
    }
    for (const article of era.articles || []) {
      for (const step of article.checkpoints || []) {
        units += 1;
        if (checkpointPassed(results?.[checkpointQuestId(article.id, step.id)])) done += 1;
      }
    }
  }
  const pct = units ? Math.round((done / units) * 100) : 0;
  return { done, units, pct };
}
