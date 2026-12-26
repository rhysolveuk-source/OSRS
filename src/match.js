// Turns Dink notifications into changes for the guide. No network or storage here, so it is easy to test.
import { QUESTS, DIARIES, ITEM_GEAR, BOSSES } from "./guide-map.js";

export const PLAYER = "Rhysolve";
const SKILLS = ["Attack", "Defence", "Strength", "Hitpoints", "Ranged", "Prayer", "Magic", "Cooking", "Woodcutting", "Fletching", "Fishing", "Firemaking", "Crafting", "Smithing", "Mining", "Herblore", "Agility", "Thieving", "Slayer", "Farming", "Runecraft", "Hunter", "Construction", "Sailing"];

export const XP = [0, 0];
for (let l = 1, p = 0; l < 99; l++) { p += Math.floor(l + 300 * 2 ** (l / 7)); XP.push(Math.floor(p / 4)); }

export const norm = (s) => String(s ?? "").toLowerCase().replace(/[’']/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, " ").trim().replace(/^the /, "");

const quests = new Map(Object.entries(QUESTS).map(([name, id]) => [norm(name), id]));
export function questId(name) {
  const n = norm(name);
  if (n.includes("awowogei")) return "q-awowogei";
  if (n.includes("culinaromancer")) return "q-culinaromancer";
  return quests.get(n) ?? quests.get(n.replace(/ fallen empire$|( the)? fallen empire$/, "").trim()) ?? null;
}

const bosses = new Map(BOSSES.map((b) => [norm(b), b]));
export function bossName(name) {
  const n = norm(name);
  if (n === "crystalline hunllef") return "The Gauntlet";
  if (n === "corrupted hunllef") return "The Corrupted Gauntlet";
  if (n.startsWith("barrows")) return "Barrows Chests";
  if (n.startsWith("lunar")) return "Lunar Chests";
  return bosses.get(n) ?? null;
}

const int = (v, max) => (Number.isFinite(Number(v)) ? Math.max(0, Math.min(max, Math.floor(Number(v)))) : 0);

/** Highest level and XP wins: neither can go down in game, and Dink is often ahead of the hiscores. */
export function mergeLive(old, add) {
  const skills = { ...(old?.skills ?? {}) }, kc = { ...(old?.kc ?? {}) };
  for (const s of SKILLS) {
    const [l0, x0] = skills[s] ?? [1, 0], a = add.skills?.[s];
    if (!a) continue;
    const level = Math.max(l0, int(a[0], 99) || 1);
    skills[s] = [level, Math.max(x0, int(a[1], 2e8), XP[level])];
  }
  skills.Overall = [0, 0];
  for (const s of SKILLS) if (skills[s]) { skills.Overall[0] += skills[s][0]; skills.Overall[1] += skills[s][1]; }
  for (const [b, n] of Object.entries(add.kc ?? {})) kc[b] = Math.max(kc[b] ?? 0, int(n, 1e7));
  return { at: add.at ?? old?.at, skills, kc };
}

/** Returns { live?, ticks: [ids], items: [names], log?: text } or null when the message is not for this account. */
export function readDink(msg, seen = new Set()) {
  if (!msg || norm(msg.playerName) !== norm(PLAYER) || msg.seasonalWorld === true || msg.seasonalWorld === "true") return null;
  const x = msg.extra ?? {}, out = { ticks: [], items: [] }, short = (v) => String(v ?? "").slice(0, 80);
  switch (msg.type) {
    case "QUEST": {
      const id = questId(x.questName);
      if (id) out.ticks.push(id);
      out.log = id ? `Quest finished: ${short(x.questName)}` : `Quest finished, but not on this list: ${short(x.questName)}`;
      break;
    }
    case "ACHIEVEMENT_DIARY": {
      const d = DIARIES[norm(x.area)], tier = { EASY: "e", MEDIUM: "m" }[x.difficulty];
      if (d && tier) for (let i = 0; i < d[tier]; i++) out.ticks.push(`d-${d.id}-${tier}${i}`);
      out.log = `Diary finished: ${short(x.area)} ${short(x.difficulty).toLowerCase()}`;
      break;
    }
    case "KILL_COUNT": {
      const b = bossName(x.boss);
      if (b) { out.live = { kc: { [b]: x.count } }; out.log = `${b}: ${int(x.count, 1e7)} done`; }
      break;
    }
    case "COLLECTION": {
      const item = norm(x.itemName);
      out.items.push(item);
      const have = new Set([...seen, item]);
      for (const [id, need] of Object.entries(ITEM_GEAR)) if (need.includes(item) && need.every((i) => have.has(i))) out.ticks.push(id);
      out.log = `Collection log: ${short(x.itemName)}`;
      break;
    }
    case "LEVEL": {
      const skills = {};
      for (const [s, l] of Object.entries(x.allSkills ?? {})) skills[s] = [l, 0];
      out.live = { skills };
      const up = Object.entries(x.levelledSkills ?? {}).map(([s, l]) => `${short(s)} ${int(l, 126)}`).join(", ");
      if (up) out.log = `Level up: ${up}`;
      break;
    }
    case "LOGIN": {
      const xp = x.skills?.experience ?? {}, skills = {};
      for (const s of SKILLS) if (Number(xp[s]) > 0) { let l = 1; while (l < 99 && XP[l + 1] <= xp[s]) l++; skills[s] = [l, xp[s]]; }
      out.live = { skills };
      out.log = "Logged in to the game";
      break;
    }
  }
  return out;
}

export function readHiscores(h, at) {
  const skills = {}, kc = {};
  for (const s of h?.skills ?? []) if (s.level > 0) skills[s.name] = [s.level, s.xp];
  for (const a of h?.activities ?? []) if (a.score > 0 && !a.name.includes("Rank")) kc[a.name] = a.score;
  if (!skills.Attack || Object.keys(skills).length < 20) throw new Error("The hiscores answer looks incomplete");
  return { at, skills, kc };
}
