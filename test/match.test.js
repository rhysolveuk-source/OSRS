import { test } from "node:test";
import assert from "node:assert/strict";
import { questId, bossName, mergeLive, readDink, readHiscores, XP } from "../src/match.js";
import { SNAPSHOT, QUESTS } from "../src/guide-map.js";
const m = (type, extra, more = {}) => ({ playerName: "Rhysolve", type, extra, ...more });

test("every quest on the page is matched by its own name", () => { for (const [n, id] of Object.entries(QUESTS)) assert.equal(questId(n), id, n); });
test("quest names as Dink writes them", () => {
  assert.equal(questId("Corsair Curse"), "q-corsair");
  assert.equal(questId("Path of Glouphrie"), "q-glouphrie");
  assert.equal(questId("Mourning's End Part II"), "q-mourn2");
  assert.equal(questId("Desert Treasure II - The Fallen Empire"), "q-dt2");
  assert.equal(questId("Recipe for Disaster - Culinaromancer"), "q-culinaromancer");
  assert.equal(questId("Recipe for Disaster - King Awowogei"), "q-awowogei");
  assert.equal(questId("Cook's Assistant"), null);
  assert.equal(readDink(m("QUEST", { questName: "Dragon Slayer I" })).ticks.length, 0);
});
test("other accounts and seasonal worlds are ignored", () => {
  assert.equal(readDink({ ...m("QUEST", { questName: "Swan Song" }), playerName: "Someone" }), null);
  assert.equal(readDink(m("QUEST", { questName: "Swan Song" }, { seasonalWorld: true })), null);
  assert.equal(readDink(null), null);
});
test("a finished diary ticks its tasks", () => {
  assert.equal(readDink(m("ACHIEVEMENT_DIARY", { area: "Lumbridge & Draynor", difficulty: "MEDIUM" })).ticks.length, 7);
  assert.equal(readDink(m("ACHIEVEMENT_DIARY", { area: "Wilderness", difficulty: "EASY" })).ticks[0], "d-wildern-e0");
  assert.equal(readDink(m("ACHIEVEMENT_DIARY", { area: "Varrock", difficulty: "HARD" })).ticks.length, 0);
});
test("sets tick only when every piece is logged", () => {
  assert.deepEqual(readDink(m("COLLECTION", { itemName: "Abyssal whip" })).ticks, ["g-whip"]);
  assert.deepEqual(readDink(m("COLLECTION", { itemName: "Bandos tassets" })).ticks, []);
  assert.deepEqual(readDink(m("COLLECTION", { itemName: "Bandos tassets" }), new Set(["bandos chestplate"])).ticks, ["g-bandos"]);
});
test("boss names", () => {
  assert.equal(bossName("Crystalline Hunllef"), "The Gauntlet");
  assert.equal(bossName("Lunar Chest"), "Lunar Chests");
  assert.equal(bossName("TzTok-Jad"), "TzTok-Jad");
  assert.equal(bossName("Goblin"), null);
});
test("levels never go down, and virtual levels stop at 99", () => {
  const a = mergeLive(SNAPSHOT, readDink(m("LEVEL", { allSkills: { Prayer: 61, Attack: 3, Firemaking: 103 }, levelledSkills: { Prayer: 61 } })).live);
  assert.deepEqual(a.skills.Prayer, [61, XP[61]]);
  assert.equal(a.skills.Attack[0], 80); assert.equal(a.skills.Firemaking[0], 99); assert.equal(a.skills.Overall[0], 1631);
  assert.equal(XP[70], 737627);
});
test("half an answer from the hiscores is refused", () => assert.throws(() => readHiscores({ skills: [], activities: [] }, "x")));
