// Guide content: quests, milestones, gear, levels and diary tasks. Box ids must never change, because saved ticks use them.
self.GUIDE={
"stages": [
{
"n": "Quick wins",
"t": "No levels missing. These are short, and most are easy quest points.",
"end": "",
"i": "i:Cabbage"
},
{
"n": "Barrows gloves",
"t": "Two parts of Recipe for Disaster stand between you and the best gloves for years.",
"end": "",
"i": "w:Barrows_gloves"
},
{
"n": "Prayer push",
"t": "These give the most Prayer XP for your time. Put every lamp that allows it on Prayer.",
"end": "64 Prayer, 67 Thieving",
"i": "w:Piety"
},
{
"n": "Elves and vampyres",
"t": "Opens the road to Prifddinas and Darkmeyer.",
"end": "60 Agility, 63 Herblore, 68 Thieving",
"i": "i:Blisterwood flail"
},
{
"n": "Last ones with no training",
"t": "Finish the four stages above first and these need no extra levels.",
"end": "",
"i": "i:Lunar helm"
},
{
"n": "Small training gaps",
"t": "A little training between quests. Earlier quests close part of each gap for you.",
"end": "65 Prayer, 65 Agility, 71 Slayer, 70 Crafting",
"i": "i:Keris partisan"
},
{
"n": "The master quests",
"t": "The big ones. Song of the Elves opens Prifddinas and Dragon Slayer II opens Vorkath.",
"end": "",
"i": "i:Vorkath's head"
},
{
"n": "Sailing and the quest cape",
"t": "Sailing isn't needed for raids, so run this stage alongside the others whenever you like.",
"end": "",
"i": "i:Quest point cape"
}
],
"quests": [
{
"id": "q-mudfoot",
"s": 1,
"n": "Mudfoot's Big Adventure",
"i": "i:Pot",
"b": "",
"g": "Four 500 XP combat lamps",
"t": "",
"r": {},
"x": {},
"k": []
},
{
"id": "q-milk",
"s": 1,
"n": "The Ides of Milk",
"i": "i:Bucket of milk",
"b": "",
"g": "1,000 XP combat lamp",
"t": "",
"r": {},
"x": {},
"k": []
},
{
"id": "q-corsair",
"s": 1,
"n": "The Corsair Curse",
"i": "i:Pirate bandana",
"b": "",
"g": "2 quest points and a bank in Corsair Cove",
"t": "",
"r": {},
"x": {},
"k": []
},
{
"id": "q-ruff",
"s": 1,
"n": "A Ruff Situation",
"i": "i:Needle",
"b": "Needle, thread, one fur, grain",
"g": "1,000 Crafting XP",
"t": "",
"r": {
"Crafting": 15
},
"x": {},
"k": []
},
{
"id": "q-wasps",
"s": 1,
"n": "The Birds and the Wasps",
"i": "i:Insect repellent",
"b": "",
"g": "1,000 Hunter XP",
"t": "",
"r": {},
"x": {},
"k": []
},
{
"id": "q-writing",
"s": 1,
"n": "The Writing's on the Wall",
"i": "i:Lockpick",
"b": "",
"g": "2,500 Agility and Thieving XP",
"t": "",
"r": {
"Agility": 22,
"Thieving": 20
},
"x": {},
"k": []
},
{
"id": "q-shell",
"s": 1,
"n": "A Shell of a Friend",
"i": "i:Blamish myre shell",
"b": "",
"g": "2,500 Herblore and Construction XP",
"t": "Takes Construction to 40.",
"r": {
"Herblore": 16,
"Construction": 15
},
"x": {},
"k": []
},
{
"id": "q-leaf",
"s": 1,
"n": "A New Leaf",
"i": "i:Cabbage",
"b": "2 cabbages, vial of water, spade, 4 bowls",
"g": "10,000 Farming XP",
"t": "Finish one farming contract first.",
"r": {
"Farming": 45,
"Construction": 35,
"Herblore": 32
},
"x": {},
"k": []
},
{
"id": "q-knowledge",
"s": 1,
"n": "In Search of Knowledge",
"i": "i:Book of knowledge",
"b": "5 food, slash weapon or knife",
"g": "10,000 XP lamp",
"t": "Put the lamp on Prayer.",
"r": {},
"x": {},
"k": []
},
{
"id": "q-firstlight",
"s": 1,
"n": "At First Light",
"i": "i:Bird snare",
"b": "",
"g": "Master Hunters' Rumours",
"t": "",
"r": {
"Hunter": 46,
"Herblore": 30,
"Construction": 27
},
"x": {},
"k": []
},
{
"id": "q-vale",
"s": 1,
"n": "Vale Totems",
"i": "i:Maple longbow",
"b": "",
"g": "A Fletching minigame",
"t": "",
"r": {
"Fletching": 20
},
"x": {},
"k": []
},
{
"id": "q-key",
"s": 1,
"n": "The Enchanted Key",
"i": "i:Enchanted key",
"b": "Spade",
"g": "Free runes, ore and essence",
"t": "You've already started this one.",
"r": {},
"x": {},
"k": []
},
{
"id": "q-soul",
"s": 1,
"n": "Bear Your Soul",
"i": "i:Soul bearer",
"b": "Spade, dusty key",
"g": "Soul bearer",
"t": "",
"r": {},
"x": {},
"k": []
},
{
"id": "q-awowogei",
"s": 2,
"n": "Recipe for Disaster: King Awowogei",
"i": "i:M'speak amulet",
"b": "M'speak amulet, monkey greegrees, rope, knife, pestle and mortar, antipoison, stamina potions",
"g": "10,000 Agility XP",
"t": "The full step list is in milestone 1.",
"r": {
"Agility": 48
},
"x": {
"Cooking": 70
},
"k": []
},
{
"id": "q-culinaromancer",
"s": 2,
"n": "Recipe for Disaster: Culinaromancer",
"i": "i:Ice gloves",
"b": "Ice gloves, restore potions, good food, 130,000 coins for the gloves",
"g": "20,000 XP lamp and Barrows gloves",
"t": "Six fights with no prayer. You can leave and restock between them.",
"r": {},
"x": {},
"k": []
},
{
"id": "q-heart",
"s": 3,
"n": "The Heart of Darkness",
"i": "i:Rune pickaxe",
"b": "",
"g": "8,000 XP each in Mining, Thieving, Slayer and Agility",
"t": "",
"r": {
"Mining": 55,
"Thieving": 48,
"Slayer": 48,
"Agility": 46
},
"x": {},
"k": []
},
{
"id": "q-finaldawn",
"s": 3,
"n": "The Final Dawn",
"i": "w:Arkan_blade",
"b": "",
"g": "55,000 XP lamp, Arkan blade and 55,000 Thieving XP",
"t": "Put the lamp on Prayer.",
"r": {
"Thieving": 66,
"Runecraft": 52,
"Fletching": 52
},
"x": {},
"k": [
"Doom of Mokhaiotl"
]
},
{
"id": "q-swan",
"s": 3,
"n": "Swan Song",
"i": "i:Monkfish",
"b": "10 mist runes, 10 lava runes, 5 blood runes, 5 iron bars, airtight pot, logs",
"g": "10,000 Prayer and 50,000 Fishing XP",
"t": "",
"r": {},
"x": {
"Magic": 66,
"Cooking": 62,
"Fishing": 62,
"Smithing": 45,
"Firemaking": 42,
"Crafting": 40
},
"k": []
},
{
"id": "q-hopespear",
"s": 3,
"n": "Hopespear's Will",
"i": "i:Ring of visibility",
"b": "Ghostspeak amulet, ring of visibility, goblin potion, dramen or lunar staff, good food and potions",
"g": "38,750 Prayer XP",
"t": "You fight five enemies with no armour, weapons or magic.",
"r": {
"Prayer": 50
},
"x": {},
"k": []
},
{
"id": "q-kingdom",
"s": 3,
"n": "A Kingdom Divided",
"i": "i:Kharedst's memoirs",
"b": "Defence potion, volcanic sulphur, molten glass, dark essence block, fire spell runes",
"g": "Two 10,000 XP lamps and Yama access",
"t": "You've already started this one.",
"r": {
"Agility": 54,
"Thieving": 52,
"Woodcutting": 52,
"Herblore": 50,
"Mining": 42,
"Crafting": 38,
"Magic": 35
},
"x": {},
"k": [
"Yama"
]
},
{
"id": "q-mourn1",
"s": 4,
"n": "Mourning's End Part I",
"i": "i:Gas mask",
"b": "2 silk, four dyes, magic logs, leather, feather, coal",
"g": "40,000 Thieving XP",
"t": "Magic logs are the awkward item. Get them from Wintertodt, Hunters' Rumours, nature implings, or trees at 75 Woodcutting (boostable).",
"r": {
"Ranged": 60,
"Thieving": 50
},
"x": {},
"k": []
},
{
"id": "q-mourn2",
"s": 4,
"n": "Mourning's End Part II",
"i": "i:Crystal trinket",
"b": "Chisel, rope, death or catalytic talisman",
"g": "60,000 Agility XP",
"t": "",
"r": {},
"x": {},
"k": []
},
{
"id": "q-sins",
"s": 4,
"n": "Sins of the Father",
"i": "i:Blisterwood flail",
"b": "Ivandis flail, ruby",
"g": "Six 15,000 XP rewards and Darkmeyer",
"t": "Put all six on Herblore.",
"r": {
"Woodcutting": 62,
"Fletching": 60,
"Crafting": 56,
"Agility": 52,
"Slayer": 50,
"Magic": 49
},
"x": {},
"k": []
},
{
"id": "q-theatre",
"s": 4,
"n": "A Night at the Theatre",
"i": "i:Sinhaza shroud tier 1",
"b": "",
"g": "Four 20,000 XP combat lamps",
"t": "A tough fight, with 95 combat suggested. The lamps don't work on Prayer, so use Ranged.",
"r": {},
"x": {},
"k": []
},
{
"id": "q-dream",
"s": 5,
"n": "Dream Mentor",
"i": "i:Lunar helm",
"b": "20 food of three types, goutweed, seal of passage",
"g": "25,000 Magic and 15,000 Hitpoints XP",
"t": "Four hard fights with no prayer.",
"r": {},
"x": {},
"k": []
},
{
"id": "q-below",
"s": 5,
"n": "What Lies Below",
"i": "i:Chaos talisman",
"b": "15 chaos runes, bowl",
"g": "8,000 Runecraft XP",
"t": "",
"r": {
"Runecraft": 35
},
"x": {},
"k": []
},
{
"id": "q-glouphrie",
"s": 5,
"n": "The Path of Glouphrie",
"i": "i:Mith grapple",
"b": "Mith grapple, crossbow",
"g": "30,000 Strength and 20,000 Slayer XP",
"t": "If you can't smith the grapple tip (59, boostable), kill Ancient Cavern skeletons or barbarian spirits for one.",
"r": {
"Strength": 60,
"Slayer": 56,
"Thieving": 56,
"Ranged": 47,
"Agility": 45
},
"x": {},
"k": []
},
{
"id": "q-grim",
"s": 5,
"n": "Grim Tales",
"i": "i:Magic beans",
"b": "",
"g": "60,000 Woodcutting, 25,000 Agility and 25,000 Thieving XP",
"t": "Mourning's End Part II gets you to the Agility level.",
"r": {},
"x": {
"Agility": 59,
"Woodcutting": 71,
"Thieving": 58,
"Herblore": 52,
"Farming": 45
},
"k": []
},
{
"id": "q-sands",
"s": 6,
"n": "Beneath Cursed Sands",
"i": "i:Keris partisan",
"b": "Coal, iron bar, meat",
"g": "50,000 Agility XP and the Tombs of Amascut",
"t": "",
"r": {
"Agility": 62,
"Crafting": 55,
"Firemaking": 55
},
"x": {},
"k": [
"Tombs of Amascut",
"Tombs of Amascut: Expert Mode"
]
},
{
"id": "q-tombs",
"s": 6,
"n": "Into the Tombs",
"i": "w:Osmumten's_fang",
"b": "",
"g": "50,000 XP combat lamp",
"t": "A full Tombs of Amascut run. The lamp doesn't work on Prayer, so use Ranged.",
"r": {},
"x": {},
"k": [
"Tombs of Amascut",
"Tombs of Amascut: Expert Mode"
]
},
{
"id": "q-defender",
"s": 6,
"n": "Defender of Varrock",
"i": "i:Broken shield",
"b": "",
"g": "15,000 Smithing and Hunter XP",
"t": "Finish it before Rag and Bone Man III.",
"r": {
"Smithing": 55,
"Hunter": 52
},
"x": {},
"k": []
},
{
"id": "q-rag",
"s": 6,
"n": "Rag and Bone Man III",
"i": "i:Ram skull helm",
"b": "",
"g": "10,000 Prayer and Slayer XP, 3 quest points",
"t": "",
"r": {},
"x": {},
"k": []
},
{
"id": "q-arrav",
"s": 6,
"n": "The Curse of Arrav",
"i": "i:V's shield",
"b": "Mith grapple, crossbow, insulated boots, ring of life, 3 dwellberries",
"g": "40,000 XP each in Mining, Thieving and Agility",
"t": "",
"r": {
"Mining": 64,
"Ranged": 62,
"Thieving": 62,
"Agility": 61,
"Strength": 58
},
"x": {},
"k": []
},
{
"id": "q-custodia",
"s": 6,
"n": "Shadows of Custodia",
"i": "i:Mirror shield",
"b": "",
"g": "10,000 Slayer XP",
"t": "",
"r": {
"Slayer": 54,
"Fishing": 45,
"Construction": 41,
"Hunter": 36
},
"x": {},
"k": []
},
{
"id": "q-exiles",
"s": 6,
"n": "The Fremennik Exiles",
"i": "w:Neitiznot_faceguard",
"b": "",
"g": "50,000 Crafting and Slayer XP",
"t": "Opens Basilisk Knights.",
"r": {
"Crafting": 65,
"Slayer": 60,
"Smithing": 60,
"Fishing": 60,
"Runecraft": 55
},
"x": {},
"k": []
},
{
"id": "q-mm2",
"s": 6,
"n": "Monkey Madness II",
"i": "i:Zenyte shard",
"b": "",
"g": "80,000 Slayer and 60,000 Agility XP",
"t": "Open the Gnome Stronghold balloon route first. Opens demonic gorillas.",
"r": {
"Crafting": 70,
"Slayer": 69,
"Hunter": 60,
"Firemaking": 60,
"Agility": 55,
"Thieving": 55
},
"x": {},
"k": []
},
{
"id": "q-myarm",
"s": 7,
"n": "Making Friends with My Arm",
"i": "i:Mahogany plank",
"b": "5 mahogany planks",
"g": "50,000 Mining and Agility XP",
"t": "Mining and Agility are boostable. A spicy stew gives up to +5 to either.",
"r": {
"Firemaking": 66
},
"x": {
"Mining": 72,
"Agility": 68,
"Construction": 35
},
"k": []
},
{
"id": "q-devious",
"s": 7,
"n": "Devious Minds",
"i": "i:Pure essence",
"b": "",
"g": "6,500 Smithing XP",
"t": "Required for Secrets of the North.",
"r": {
"Runecraft": 50
},
"x": {
"Smithing": 65,
"Fletching": 50
},
"k": []
},
{
"id": "q-north",
"s": 7,
"n": "Secrets of the North",
"i": "w:Venator_bow",
"b": "",
"g": "60,000 Agility XP and Phantom Muspah",
"t": "",
"r": {
"Agility": 69,
"Thieving": 64,
"Hunter": 56
},
"x": {},
"k": [
"Phantom Muspah"
]
},
{
"id": "q-guthix",
"s": 7,
"n": "While Guthix Sleeps",
"i": "w:Emberlight",
"b": "",
"g": "75,000 Farming and Herblore XP",
"t": "Cuts down Song of the Elves and opens Tormented Demons.",
"r": {
"Thieving": 72,
"Magic": 67,
"Agility": 66,
"Farming": 65,
"Herblore": 65,
"Hunter": 62
},
"x": {},
"k": [
"The Fractured Archive"
]
},
{
"id": "q-archive",
"s": 7,
"n": "The Fractured Archive",
"i": "i:Book of knowledge",
"b": "",
"g": "The raid itself",
"t": "You finish this by beating the whole raid, so tick it much later.",
"r": {},
"x": {},
"k": [
"The Fractured Archive"
]
},
{
"id": "q-sote",
"s": 7,
"n": "Song of the Elves",
"i": "i:Crystal shard",
"b": "The packing list is in milestone 7",
"g": "40,000 XP in each of eight skills, and Prifddinas",
"t": "These must be real levels. No boosts work.",
"r": {
"Agility": 70,
"Construction": 70,
"Farming": 70,
"Herblore": 70,
"Hunter": 70,
"Mining": 70,
"Smithing": 70,
"Woodcutting": 70
},
"x": {},
"k": [
"The Gauntlet",
"The Corrupted Gauntlet",
"Zalcano"
]
},
{
"id": "q-barb",
"s": 7,
"n": "Barbarian Training",
"i": "i:Pyre logs",
"b": "",
"g": "Pyre ships",
"t": "Finish the bow firemaking and pyre ship parts for Dragon Slayer II.",
"r": {},
"x": {},
"k": []
},
{
"id": "q-ds2",
"s": 7,
"n": "Dragon Slayer II",
"i": "i:Vorkath's head",
"b": "",
"g": "Vorkath, and 80,000 Smithing XP",
"t": "Swan Song and Dream Mentor help with the Magic level.",
"r": {
"Magic": 75,
"Smithing": 70,
"Mining": 68,
"Crafting": 62,
"Agility": 60,
"Thieving": 60,
"Construction": 50,
"Hitpoints": 50
},
"x": {},
"k": [
"Vorkath"
]
},
{
"id": "q-dt2",
"s": 7,
"n": "Desert Treasure II",
"i": "w:Soulreaper_axe",
"b": "",
"g": "The Forgotten Four bosses",
"t": "",
"r": {
"Magic": 75,
"Firemaking": 75,
"Thieving": 70,
"Herblore": 62,
"Runecraft": 60,
"Construction": 60
},
"x": {},
"k": [
"Duke Sucellus",
"The Leviathan",
"The Whisperer",
"Vardorvis"
]
},
{
"id": "q-crab",
"s": 8,
"n": "Crab Quest",
"i": "i:Raw swordfish",
"b": "",
"g": "10,000 Sailing XP",
"t": "",
"r": {
"Sailing": 40,
"Firemaking": 30
},
"x": {},
"k": []
},
{
"id": "q-tortugans",
"s": 8,
"n": "Troubled Tortugans",
"i": "i:Tortoise shell",
"b": "",
"g": "10,000 Sailing and 8,000 Slayer XP",
"t": "",
"r": {
"Slayer": 51,
"Construction": 48,
"Sailing": 45,
"Hunter": 45,
"Woodcutting": 40,
"Crafting": 34
},
"x": {},
"k": []
},
{
"id": "q-reef",
"s": 8,
"n": "The Red Reef",
"i": "i:Toy ship",
"b": "",
"g": "15,000 Sailing XP",
"t": "",
"r": {
"Sailing": 52,
"Smithing": 48
},
"x": {},
"k": []
},
{
"id": "q-grace",
"s": 8,
"n": "Fallen From Grace",
"i": "i:Saradomin cape",
"b": "",
"g": "12,500 Sailing and 10,000 Crafting XP",
"t": "",
"r": {
"Sailing": 62,
"Crafting": 60,
"Mining": 53,
"Runecraft": 47
},
"x": {},
"k": []
},
{
"id": "q-graveyard",
"s": 8,
"n": "The Graveyard",
"i": "i:Dragon bones",
"b": "",
"g": "Two 75,000 XP lamps that work on Prayer",
"t": "Needs The Fremennik Exiles. Do it earlier if you enjoy Sailing.",
"r": {
"Sailing": 65,
"Agility": 65,
"Woodcutting": 56,
"Fletching": 54
},
"x": {},
"k": []
},
{
"id": "q-blood",
"s": 8,
"n": "The Blood Moon Rises",
"i": "w:Dual_macuahuitl",
"b": "",
"g": "The end of the vampyre story",
"t": "",
"r": {
"Slayer": 74,
"Woodcutting": 74,
"Smithing": 72,
"Cooking": 72,
"Fletching": 70,
"Mining": 66,
"Hunter": 65,
"Crafting": 64,
"Herblore": 64,
"Magic": 57
},
"x": {},
"k": []
},
{
"id": "q-arena1",
"s": 8,
"n": "Mage Arena I",
"i": "i:Saradomin cape",
"b": "",
"g": "God cape",
"t": "Not needed for the quest cape. This is in the Wilderness.",
"r": {
"Magic": 60
},
"x": {},
"k": []
},
{
"id": "q-arena2",
"s": 8,
"n": "Mage Arena II",
"i": "w:Imbued_zamorak_cape",
"b": "",
"g": "Imbued god cape",
"t": "Not needed for the quest cape. Worth doing early if you accept the Wilderness risk.",
"r": {
"Magic": 75
},
"x": {},
"k": []
},
{
"id": "q-frozen",
"s": 8,
"n": "The Frozen Door",
"i": "i:Frozen key",
"b": "",
"g": "Opens Nex",
"t": "Not needed for the quest cape.",
"r": {
"Agility": 70,
"Hitpoints": 70,
"Ranged": 70,
"Strength": 70
},
"x": {},
"k": [
"Nex"
]
},
{
"id": "q-family",
"s": 8,
"n": "Family Pest",
"i": "i:Steel gauntlets",
"b": "500,000 coins",
"g": "Own every gauntlet upgrade at once",
"t": "Not needed for the quest cape.",
"r": {},
"x": {},
"k": []
}
],
"milestones": [
{
"n": "Barrows gloves",
"i": "w:Barrows_gloves",
"t": "Already met: 175 quest points, 48 Agility, 70 Cooking, every other Recipe for Disaster part.",
"b": [
{
"id": "m1-1",
"t": "Pack for King Awowogei: m'speak amulet, any monkey greegree, rope, knife or slash weapon, pestle and mortar, antipoison, stamina potions"
},
{
"id": "m1-2",
"t": "Get the gorilla, ninja and zombie greegrees. Missing ones need a monkey talisman (1,000 coins from Tutab) and the matching bones, taken to Zooknock"
},
{
"id": "m1-3",
"t": "Kill a Big Snake in the Crash Island dungeon and keep the corpse"
},
{
"id": "m1-4",
"t": "Collect a red banana (needs the rope) and tchiki monkey nuts (needs the ninja greegree)"
},
{
"id": "m1-5",
"t": "Stuff the snake, cook it with the zombie greegree equipped, and give it to Awowogei",
"l": [
"q-awowogei"
]
},
{
"id": "m1-6",
"t": "Beat the Culinaromancer's six fights. Prayer is disabled. Bring ice gloves for Flambeed, restore potions for Karamel and good food. You can leave and restock between fights",
"l": [
"q-culinaromancer"
]
},
{
"id": "m1-7",
"t": "Buy the gloves for 130,000 coins from the chest in Lumbridge Castle's basement",
"l": [
"g-bgloves"
]
}
]
},
{
"n": "Quests you can finish now",
"i": "w:Arkan_blade",
"t": "Already met: every level and quest needed. Do them in this order, because some unlock others.",
"b": [
{
"id": "m2-1",
"t": "The Heart of Darkness, then The Final Dawn: Arkan blade (60 Attack), Doom of Mokhaiotl access, and a 55,000 XP combat lamp. Put the lamp on Prayer",
"l": [
"q-heart",
"q-finaldawn"
]
},
{
"id": "m2-2",
"t": "A Kingdom Divided (already started): Yama access, Arceuus spells and up to two 10,000 XP lamps",
"l": [
"q-kingdom"
]
},
{
"id": "m2-3",
"t": "Sins of the Father: Darkmeyer, blisterwood flail and six 15,000 XP rewards for skills at 60 or higher. Herblore qualifies. Bring an Ivandis flail and a ruby",
"l": [
"q-sins"
]
},
{
"id": "m2-4",
"t": "A Night at the Theatre: four 20,000 XP lamps for combat skills at 50 or higher, not Prayer. Ranged is the best use",
"l": [
"q-theatre"
]
},
{
"id": "m2-5",
"t": "Swan Song: monkfish, and needed for Making Friends with My Arm",
"l": [
"q-swan"
]
},
{
"id": "m2-6",
"t": "Dream Mentor: needed for Dragon Slayer II and While Guthix Sleeps. No prayer allowed in the fights. Bring 20 food of three types, goutweed and a seal of passage",
"l": [
"q-dream"
]
},
{
"id": "m2-7",
"t": "Mourning's End Part I, then Part II: needed for Song of the Elves. Part I needs 2 silk, four dyes, magic logs, leather, a feather and coal. Part II needs a chisel, rope and a death or catalytic talisman",
"l": [
"q-mourn1",
"q-mourn2"
]
},
{
"id": "m2-8",
"t": "What Lies Below: needed for Defender of Varrock. Bring 15 chaos runes and a bowl",
"l": [
"q-below"
]
},
{
"id": "m2-9",
"t": "The Path of Glouphrie: needed for While Guthix Sleeps. Needs a mith grapple and crossbow. Making the grapple tip takes 59 Smithing (boostable), or get one from the Ancient Cavern",
"l": [
"q-glouphrie"
]
},
{
"id": "m2-10",
"t": "At First Light: opens master Hunters' Rumours",
"l": [
"q-firstlight"
]
}
]
},
{
"n": "Piety at 70 Prayer",
"i": "w:Piety",
"t": "Already met: 70 Defence, King's Ransom.",
"b": [
{
"id": "m3-1",
"t": "Collect dragon bones from green or blue dragons"
},
{
"id": "m3-2",
"t": "Use them at the Chaos Altar (Wilderness, so other players can attack you) or the libation bowl in Varlamore"
},
{
"id": "m3-3",
"t": "At 60 Prayer or later, clear the Knight Waves in Camelot Castle. Melee only, with no prayer. Tick this now if you've done it"
},
{
"id": "m3-4",
"t": "Then switch on Piety",
"lv": [
"Prayer",
70
]
}
]
},
{
"n": "Medium diaries",
"i": "w:Varrock_armour_4",
"t": "Already met: every level for all 11 medium diaries. Only items, errands and chompy kills are left. Finishing them all gives ten 7,500 XP lamps and one of 5,000. Put them on Herblore. The exact tasks are in the Diaries tab.",
"b": [
{
"id": "m4-1",
"t": "Wilderness Easy, then Medium",
"l": [
"d-wildern-e0",
"d-wildern-e1",
"d-wildern-e2",
"d-wildern-e3",
"d-wildern-e4",
"d-wildern-e5",
"d-wildern-e6",
"d-wildern-e7",
"d-wildern-m0",
"d-wildern-m1",
"d-wildern-m2",
"d-wildern-m3",
"d-wildern-m4",
"d-wildern-m5",
"d-wildern-m6",
"d-wildern-m7",
"d-wildern-m8",
"d-wildern-m9"
]
},
{
"id": "m4-2",
"t": "Morytania Medium",
"l": [
"d-morytan-m0",
"d-morytan-m1",
"d-morytan-m2",
"d-morytan-m3"
]
},
{
"id": "m4-3",
"t": "Fremennik Medium",
"l": [
"d-fremenn-m0",
"d-fremenn-m1",
"d-fremenn-m2",
"d-fremenn-m3",
"d-fremenn-m4"
]
},
{
"id": "m4-4",
"t": "Ardougne Medium",
"l": [
"d-ardougn-m0",
"d-ardougn-m1",
"d-ardougn-m2",
"d-ardougn-m3",
"d-ardougn-m4",
"d-ardougn-m5"
]
},
{
"id": "m4-5",
"t": "Desert Medium",
"l": [
"d-desert-m0",
"d-desert-m1",
"d-desert-m2",
"d-desert-m3",
"d-desert-m4",
"d-desert-m5",
"d-desert-m6"
]
},
{
"id": "m4-6",
"t": "Lumbridge & Draynor Medium",
"l": [
"d-lumbrid-m0",
"d-lumbrid-m1",
"d-lumbrid-m2",
"d-lumbrid-m3",
"d-lumbrid-m4",
"d-lumbrid-m5",
"d-lumbrid-m6"
]
},
{
"id": "m4-7",
"t": "Varrock Medium",
"l": [
"d-varrock-m0",
"d-varrock-m1",
"d-varrock-m2",
"d-varrock-m3",
"d-varrock-m4",
"d-varrock-m5",
"d-varrock-m6"
]
},
{
"id": "m4-8",
"t": "Kandarin Medium",
"l": [
"d-kandari-m0",
"d-kandari-m1",
"d-kandari-m2",
"d-kandari-m3",
"d-kandari-m4",
"d-kandari-m5",
"d-kandari-m6",
"d-kandari-m7"
]
},
{
"id": "m4-9",
"t": "Karamja Medium",
"l": [
"d-karamja-m0",
"d-karamja-m1",
"d-karamja-m2",
"d-karamja-m3",
"d-karamja-m4",
"d-karamja-m5",
"d-karamja-m6",
"d-karamja-m7"
]
},
{
"id": "m4-10",
"t": "Kourend & Kebos Medium",
"l": [
"d-kourend-m0",
"d-kourend-m1",
"d-kourend-m2",
"d-kourend-m3",
"d-kourend-m4",
"d-kourend-m5",
"d-kourend-m6",
"d-kourend-m7"
]
},
{
"id": "m4-11",
"t": "Falador Medium",
"l": [
"d-falador-m0",
"d-falador-m1",
"d-falador-m2",
"d-falador-m3",
"d-falador-m4",
"d-falador-m5",
"d-falador-m6",
"d-falador-m7",
"d-falador-m8"
]
},
{
"id": "m4-12",
"t": "Western Provinces Medium (includes 125 chompy kills)",
"l": [
"d-western-m0",
"d-western-m1",
"d-western-m2",
"d-western-m3",
"d-western-m4",
"d-western-m5",
"d-western-m6",
"d-western-m7",
"d-western-m8",
"d-western-m9"
]
}
]
},
{
"n": "Fire cape and core melee gear",
"i": "w:Fire_cape",
"t": "Already met: the Wiki's suggested 75 Ranged, 75 Hitpoints, 70 Defence and 60 Prayer. Tick anything you already own.",
"b": [
{
"id": "m5-1",
"t": "Dragon defender: show Lorelai a rune defender, then kill level 106 cyclopes in the Warriors' Guild basement (1/100)",
"l": [
"g-ddef"
]
},
{
"id": "m5-2",
"t": "Fighter torso from Barbarian Assault, unless you go straight to Blood Moon armour",
"l": [
"g-torso"
]
},
{
"id": "m5-3",
"t": "Neitiznot helm from The Fremennik Isles (quest done)",
"l": [
"g-nezzy"
]
},
{
"id": "m5-4",
"t": "Fire cape: beat TzTok-Jad in the Fight Caves with your best Ranged gear, prayer potions and food",
"l": [
"g-firecape"
]
},
{
"id": "m5-5",
"t": "Slayer helmet: 55 Crafting (met), 400 Slayer points, black mask, spiny helmet, facemask, nose peg, earmuffs, reinforced goggles and enchanted gem"
},
{
"id": "m5-6",
"t": "Imbue it at Soul Wars (500 tokens) or Nightmare Zone (1,250,000 points)",
"l": [
"g-slayhelm"
]
},
{
"id": "m5-7",
"t": "Salve amulet (ei): use Tarn's diary on it, then imbue it. Needed later for Vorkath",
"l": [
"g-salve"
]
}
]
},
{
"n": "Moons, Titans and Kings",
"i": "w:Eclipse_atlatl",
"t": "Already met: Perilous Moons quest, combat 75, 75 Strength, 75 Ranged. Best after: Piety.",
"b": [
{
"id": "m6-1",
"t": "Moons of Peril ({kc:Lunar Chests} chests so far): bring slash for Blood Moon, stab for Eclipse Moon and crush for Blue Moon"
},
{
"id": "m6-2",
"t": "Full Blood Moon set: your main melee armour",
"l": [
"g-bloodmoon"
]
},
{
"id": "m6-3",
"t": "Full Eclipse Moon set with atlatl: strong early Ranged",
"l": [
"g-eclipse",
"g-atlatl"
]
},
{
"id": "m6-4",
"t": "Full Blue Moon set: optional for progress"
},
{
"id": "m6-5",
"t": "Royal Titans for Deadeye (62 Prayer), Mystic Vigour (63 Prayer) and both crowns for the Twinflame staff (60 Magic). Each is 1/75 per kill at full contribution"
},
{
"id": "m6-6",
"t": "Berserker ring from Dagannoth Rex, using Magic. Imbue it afterwards",
"l": [
"g-bring"
]
},
{
"id": "m6-7",
"t": "Void armour from Pest Control, about 850 points for the first set. Optional if you go straight for the Bow of Faerdhinen",
"l": [
"g-void"
]
},
{
"id": "m6-8",
"t": "Imbued god cape: Mage Arena I, then II at 75 Magic. Cast each god spell 100 times first. This is in deep Wilderness",
"l": [
"q-arena1",
"q-arena2",
"g-godcape"
]
}
]
},
{
"n": "Song of the Elves",
"i": "i:Crystal shard",
"t": "Already met: 70 Hunter, 70 Woodcutting, Making History, Roving Elves. Must be real levels: none of the eight skills can be boosted.",
"b": [
{
"id": "m7-1",
"t": "Mourning's End Part II done (milestone 2)",
"l": [
"q-mourn2"
]
},
{
"id": "m7-2",
"t": "Mine sandstone to stock sand for Crafting",
"lv": [
"Mining",
70
]
},
{
"id": "m7-3",
"t": "Use diary and quest lamps, then Mastering Mixology",
"lv": [
"Herblore",
70
]
},
{
"id": "m7-4",
"t": "Daily herb, tree and fruit tree runs",
"lv": [
"Farming",
70
]
},
{
"id": "m7-5",
"t": "Quests cover most of it: Mourning's End Part II, Beneath Cursed Sands and Monkey Madness II",
"lv": [
"Agility",
70
]
},
{
"id": "m7-6",
"t": "Giants' Foundry",
"lv": [
"Smithing",
70
]
},
{
"id": "m7-7",
"t": "Mahogany Homes. Collect the plank sack (350 points)",
"lv": [
"Construction",
70
]
},
{
"id": "m7-8",
"t": "On the way, at 55 Smithing: Defender of Varrock",
"l": [
"q-defender"
]
},
{
"id": "m7-9",
"t": "On the way, at 70 Smithing: repair a broken zombie axe from armoured zombies (65 Attack to wield)",
"l": [
"g-zaxe"
]
},
{
"id": "m7-10",
"t": "Pack quest items: mourner gear, steel full helm, steel platebody, steel platelegs, red dye, purple dye, silk, runite bar, 8 limestone bricks, adamant chainbody, Wine of Zamorak, cabbage, black knife or dagger, cadantine seed, irit leaf or flowers, nature rune, rope, vial of water"
},
{
"id": "m7-11",
"t": "Pack tools: tinderbox, seed dibber, pestle and mortar, hammer, saw, pickaxe, axe, spade"
},
{
"id": "m7-12",
"t": "Finish the quest. The Fragment of Seren is level 494, and 80 Magic is suggested",
"l": [
"q-sote"
]
}
]
},
{
"n": "Morytania Hard and a boss-ready house",
"i": "w:Ornate_rejuvenation_pool_icon",
"t": "Morytania Hard gives 50% more Barrows runes, unlimited Burgh de Rott teleports and the bonecrusher.",
"b": [
{
"id": "m8-1",
"t": "Morytania Hard levels needed: 71 Agility, 70 Prayer with Piety, 50 Construction"
},
{
"id": "m8-2",
"t": "Morytania Hard tasks left: Kharyrll portal in your house, Slayer Tower spike chain, Harmony watermelon, mahogany on Mos Le'Harmless, hard temple trek, bittercap mushrooms, Piety at the Altar of Nature, Salve shortcut, Abandoned Mine mithril"
},
{
"id": "m8-3",
"t": "Resume Barrows ({kc:Barrows Chests} chests so far) for tank armour and runes"
},
{
"id": "m8-4",
"t": "Karamja Hard: tasks left are a Fight Pits win, a Ket-Zek kill (Fight Caves covers it), an oomlie wrap, nature runes from essence, the crossbow shortcut, 5 palm leaves and a metal dragon in Brimhaven Dungeon"
},
{
"id": "m8-5",
"t": "82 Construction, boosted with a crystal saw (+3) and spicy stew (+5), for the ornate rejuvenation pool. The last upgrade needs 5 gold leaf, 10 anti-venom(4) and 1,000 blood runes"
},
{
"id": "m8-6",
"t": "Add a jewellery box, portal nexus, fairy ring and occult altar"
}
]
},
{
"n": "Bow of Faerdhinen from the Corrupted Gauntlet",
"i": "w:Bow_of_faerdhinen_(c)",
"t": "Needs: Song of the Elves, and 80 Ranged with 70 Agility to use the bow. Suggested: 80 Attack, 85 Strength, 80 Defence, 85 Ranged, 80 Magic, 85 Hitpoints, 77 Prayer. You bring no gear or supplies.",
"b": [
{
"id": "m9-1",
"t": "Raise Ranged and Magic to at least 80"
},
{
"id": "m9-2",
"t": "Beat the normal Gauntlet once to unlock the Corrupted version"
},
{
"id": "m9-3",
"t": "1 enhanced crystal weapon seed (1/400 per Corrupted chest)"
},
{
"id": "m9-4",
"t": "6 crystal armour seeds (1/50 per Corrupted chest): 1 helm, 2 legs, 3 body"
},
{
"id": "m9-5",
"t": "Crystal shards: 100 for the bow, 300 for the armour, 2,000 to corrupt the bow"
},
{
"id": "m9-6",
"t": "Armour levels: 70 Crafting and Smithing for the helm, 72 for legs, 74 for body"
},
{
"id": "m9-7",
"t": "Bow levels: 82 Crafting and Smithing (boostable), or pay 50 extra shards in Prifddinas"
}
]
},
{
"n": "Quest-locked boss upgrades",
"i": "w:Toxic_blowpipe",
"t": "Each quest here opens a gear source.",
"b": [
{
"id": "m10-1",
"t": "Dragon Slayer II. Needs: 75 Magic, 70 Smithing, 60 Agility, 50 Construction, Dream Mentor, and the pyre ship part of Barbarian Training",
"l": [
"q-ds2"
]
},
{
"id": "m10-2",
"t": "Vorkath: head plus 75 mithril arrows and an accumulator makes Ava's assembler (70 Ranged)"
},
{
"id": "m10-3",
"t": "Zulrah (already unlocked): tanzanite fang for the toxic blowpipe (78 Fletching, 75 Ranged), magic fang, serpentine helm. Bring anti-venom and a ring of recoil"
},
{
"id": "m10-4",
"t": "Monkey Madness II. Needs: 70 Crafting, King Awowogei, and the Gnome Stronghold balloon route",
"l": [
"q-mm2"
]
},
{
"id": "m10-5",
"t": "Demonic gorillas: 4 zenyte shards, plus an onyx for each. Crafting 89 ring, 92 necklace, 95 bracelet, 98 amulet (boost where you can), 93 Magic to enchant, 75 Hitpoints to wear"
},
{
"id": "m10-6",
"t": "While Guthix Sleeps. Needs: 72 Thieving, 66 Agility, 65 Farming, 65 Herblore, Defender of Varrock, The Path of Glouphrie, Dream Mentor",
"l": [
"q-guthix"
]
},
{
"id": "m10-7",
"t": "Tormented Demons: 2 to 3 synapses (1/500 each) and burning claws. Emberlight needs an Arclight and 74 Smithing. Scorching bow needs an unstrung magic longbow and 74 Fletching. Purging staff needs 74 Crafting"
},
{
"id": "m10-8",
"t": "The Fremennik Exiles. Needs: 65 Crafting, 60 Smithing. Opens Basilisk Knights for the Neitiznot faceguard",
"l": [
"q-exiles"
]
}
]
},
{
"n": "First Tombs of Amascut",
"i": "w:Osmumten's_fang",
"t": "Needs: Beneath Cursed Sands. 62 Agility is the only level needed.",
"b": [
{
"id": "m11-1",
"t": "Beneath Cursed Sands: bring coal, an iron bar and meat. Rewards the Keris partisan",
"l": [
"q-sands"
]
},
{
"id": "m11-2",
"t": "Low invocation runs for the Thread of Elidinis, which adds a slot to your rune pouch"
},
{
"id": "m11-3",
"t": "Build up to 150 invocation and higher for Osmumten's fang (82 Attack) and the Lightbearer"
}
]
},
{
"n": "Slayer bosses",
"i": "w:Abyssal_whip",
"t": "Use points on useful unlocks first, then follow the levels.",
"b": [
{
"id": "m12-1",
"t": "85: abyssal whip from abyssal demons",
"l": [
"g-whip"
]
},
{
"id": "m12-2",
"t": "87: trident of the seas from cave krakens (75 Magic). Add Zulrah's magic fang at 59 Crafting for the swamp trident"
},
{
"id": "m12-3",
"t": "91: Cerberus. Primordial needs dragon boots, Pegasian needs ranger boots, Eternal needs infinity boots. Primordial also needs 60 Runecraft and 60 Magic, and 75 Strength and Defence to wear"
},
{
"id": "m12-4",
"t": "92: Araxxor. Amulet of rancour needs an amulet of torture first. Noxious halberd needs three pieces. Levels: 86 Crafting, 72 Smithing"
},
{
"id": "m12-5",
"t": "93: occult necklace from smoke devils",
"l": [
"g-occult"
]
},
{
"id": "m12-6",
"t": "95: Alchemical Hydra. Dragon hunter lance needs a Zamorakian hasta, 78 Attack, and the fishing, firemaking and smithing parts of Barbarian Training. Ferocious gloves need Dragon Slayer II, 80 Attack and 80 Defence"
}
]
},
{
"n": "God Wars, Yama and the Forgotten Four",
"i": "w:Bandos_chestplate",
"t": "",
"b": [
{
"id": "m13-0",
"t": "General Graardor: Bandos armour and godsword (70 Strength, hammer)"
},
{
"id": "m13-1",
"t": "K'ril Tsutsaroth: Zamorakian hasta for the lance. Scorching bow or Emberlight helps"
},
{
"id": "m13-2",
"t": "Commander Zilyana: Armadyl crossbow (70 Agility, two ropes)"
},
{
"id": "m13-3",
"t": "Kree'arra (70 Ranged, crossbow, mith grapple)"
},
{
"id": "m13-4",
"t": "The Frozen Door: beat all four generals for the key to Nex",
"l": [
"q-frozen"
]
},
{
"id": "m13-5",
"t": "Yama (A Kingdom Divided): Oathplate armour and soulflame horn. Bring demonbane weapons"
},
{
"id": "m13-6",
"t": "Doom of Mokhaiotl (The Final Dawn): Avernic treads, eye of ayak, and cloth to upgrade the tormented bracelet"
},
{
"id": "m13-7",
"t": "Making Friends with My Arm. Needs: 72 Mining and 68 Agility (both boostable), Swan Song. Bring 5 mahogany planks",
"l": [
"q-myarm"
]
},
{
"id": "m13-8",
"t": "Secrets of the North. Needs: 69 Agility, Making Friends with My Arm, Devious Minds. Opens Phantom Muspah for the venator bow",
"l": [
"q-north"
]
},
{
"id": "m13-9",
"t": "Desert Treasure II. Needs: 75 Magic, 70 Thieving, 62 Herblore, 60 Construction, Secrets of the North",
"l": [
"q-dt2"
]
},
{
"id": "m13-10",
"t": "Forgotten Four bosses: Ultor, Bellator, Magus and Venator rings, soulreaper axe, Virtus robes"
}
]
},
{
"n": "Raids",
"i": "w:Twisted_bow",
"t": "",
"b": [
{
"id": "m14-0",
"t": "Chambers of Xeric for Rigour (74 Prayer) and Augury (77). Suggested: 80 combat stats, 70 Defence, 77 Prayer, 78 Herblore, 60 Mining, Woodcutting and Thieving, 55 Farming"
},
{
"id": "m14-1",
"t": "Chambers of Xeric long term: twisted bow, Ancestral robes, dragon claws"
},
{
"id": "m14-2",
"t": "Tombs of Amascut expert: Masori armour, Elidinis' ward, Tumeken's shadow"
},
{
"id": "m14-3",
"t": "Theatre of Blood entry mode at 75 in all combat stats, then normal at 90 Attack, Strength and Ranged, 95 Hitpoints, 94 Magic. Chase the avernic defender and scythe"
},
{
"id": "m14-4",
"t": "The Fractured Archive, released October 2026, needs While Guthix Sleeps. Suggested: 90 Attack, 95 Strength, 95 Ranged, 94 Magic, 77 Prayer",
"l": [
"q-archive"
]
}
]
},
{
"n": "Optional finishes",
"i": "i:Quest point cape",
"t": "",
"b": [
{
"id": "m15-0",
"t": "Quest point cape: 357 points. Final level gaps after milestone 13 are 74 Slayer, 74 Woodcutting, 72 Cooking, 72 Smithing and 65 Sailing"
},
{
"id": "m15-1",
"t": "Quests not covered above: The Blood Moon Rises, The Curse of Arrav, Grim Tales, Devious Minds, Shadows of Custodia, Troubled Tortugans, The Red Reef, The Corsair Curse, The Ides of Milk, The Graveyard, Fallen From Grace, Rag and Bone Man III and other short ones. All are ordered in the Quest guide tab"
},
{
"id": "m15-2",
"t": "Fortis Colosseum: Dizana's quiver, the top Ranged cape"
},
{
"id": "m15-3",
"t": "The Inferno: costs one spare fire cape to enter. Suggested 90 Ranged, Defence and Hitpoints, 94 Magic"
},
{
"id": "m15-4",
"t": "Nex: Torva armour and Zaryte crossbow, best with a team"
}
]
}
],
"gear": [
{
"n": "Melee weapon",
"c": [
[
{
"id": "g-arkan",
"n": "Arkan blade",
"i": "w:Arkan_blade",
"m": 2,
"k": []
},
{
"id": "g-zaxe",
"n": "Zombie axe",
"i": "w:Zombie_axe",
"m": 7,
"k": []
}
],
[
{
"id": "g-whip",
"n": "Abyssal whip",
"i": "w:Abyssal_whip",
"m": 12,
"k": []
},
{
"id": "g-ember",
"n": "Emberlight, for demons",
"i": "w:Emberlight",
"m": 10,
"k": []
}
],
[
{
"id": "g-fang",
"n": "Osmumten's fang",
"i": "w:Osmumten's_fang",
"m": 11,
"k": []
},
{
"id": "g-halberd",
"n": "Noxious halberd",
"i": "w:Noxious_halberd",
"m": 12,
"k": []
},
{
"id": "g-sraxe",
"n": "Soulreaper axe",
"i": "w:Soulreaper_axe",
"m": 13,
"k": []
},
{
"id": "g-scythe",
"n": "Scythe of Vitur",
"i": "w:Scythe_of_vitur",
"m": 14,
"k": []
}
]
]
},
{
"n": "Melee armour",
"c": [
[
{
"id": "g-bloodmoon",
"n": "Blood Moon set",
"i": "w:Dual_macuahuitl",
"m": 6,
"k": []
},
{
"id": "g-nezzy",
"n": "Neitiznot helm",
"i": "w:Helm_of_neitiznot",
"m": 5,
"k": []
},
{
"id": "g-torso",
"n": "Fighter torso",
"i": "w:Fighter_torso",
"m": 5,
"k": []
}
],
[
{
"id": "g-bandos",
"n": "Bandos",
"i": "w:Bandos_chestplate",
"m": 13,
"k": []
}
],
[
{
"id": "g-oath",
"n": "Oathplate",
"i": "w:Oathplate_chest",
"m": 13,
"k": []
},
{
"id": "g-torva",
"n": "Torva",
"i": "w:Torva_platebody",
"m": 0,
"k": []
}
]
]
},
{
"n": "Slayer and undead",
"c": [
[
{
"id": "g-slayhelm",
"n": "Slayer helmet (i)",
"i": "w:Slayer_helmet_(i)",
"m": 5,
"k": []
},
{
"id": "g-salve",
"n": "Salve amulet (ei)",
"i": "w:Salve_amulet(ei)",
"m": 5,
"k": []
}
],
[
{
"id": "g-bonec",
"n": "Bonecrusher",
"i": "w:Bonecrusher",
"m": 8,
"k": []
}
],
[
{
"id": "g-lance",
"n": "Dragon hunter lance",
"i": "w:Dragon_hunter_lance",
"m": 12,
"k": []
}
]
]
},
{
"n": "Melee neck and ring",
"c": [
[
{
"id": "g-fury",
"n": "Amulet of fury",
"i": "i:Amulet of fury",
"m": 0,
"k": []
},
{
"id": "g-bring",
"n": "Berserker ring (i)",
"i": "w:Berserker_ring_(i)",
"m": 6,
"k": []
}
],
[
{
"id": "g-torture",
"n": "Amulet of torture",
"i": "w:Amulet_of_torture",
"m": 10,
"k": []
}
],
[
{
"id": "g-rancour",
"n": "Amulet of rancour",
"i": "w:Amulet_of_rancour",
"m": 12,
"k": []
},
{
"id": "g-ultor",
"n": "Ultor ring",
"i": "w:Ultor_ring",
"m": 13,
"k": []
}
]
]
},
{
"n": "Gloves",
"c": [
[
{
"id": "g-bgloves",
"n": "Barrows gloves",
"i": "w:Barrows_gloves",
"m": 1,
"k": []
}
],
[],
[
{
"id": "g-feroc",
"n": "Ferocious gloves, for melee",
"i": "w:Ferocious_gloves",
"m": 12,
"k": []
}
]
]
},
{
"n": "Boots",
"c": [
[
{
"id": "g-dboots",
"n": "Dragon boots",
"i": "w:Dragon_boots",
"m": 0,
"k": []
}
],
[
{
"id": "g-prims",
"n": "Primordial boots",
"i": "w:Primordial_boots",
"m": 12,
"k": []
}
],
[
{
"id": "g-treads",
"n": "Avernic treads",
"i": "w:Avernic_treads",
"m": 13,
"k": []
}
]
]
},
{
"n": "Cape",
"c": [
[
{
"id": "g-firecape",
"n": "Fire cape",
"i": "w:Fire_cape",
"m": 5,
"k": [
"TzTok-Jad"
]
},
{
"id": "g-godcape",
"n": "Imbued god cape",
"i": "w:Imbued_zamorak_cape",
"m": 6,
"k": []
}
],
[
{
"id": "g-assembler",
"n": "Ava's assembler",
"i": "w:Ava's_assembler",
"m": 10,
"k": []
}
],
[
{
"id": "g-infernal",
"n": "Infernal cape",
"i": "w:Infernal_cape",
"m": 0,
"k": [
"TzKal-Zuk"
]
},
{
"id": "g-quiver",
"n": "Dizana's quiver",
"i": "w:Dizana's_quiver",
"m": 0,
"k": [
"Sol Heredit"
]
}
]
]
},
{
"n": "Off-hand",
"c": [
[
{
"id": "g-ddef",
"n": "Dragon defender",
"i": "w:Dragon_defender",
"m": 5,
"k": []
}
],
[],
[
{
"id": "g-avernic",
"n": "Avernic defender",
"i": "w:Avernic_defender",
"m": 14,
"k": []
}
]
]
},
{
"n": "Ranged weapon",
"c": [
[
{
"id": "g-atlatl",
"n": "Eclipse atlatl",
"i": "w:Eclipse_atlatl",
"m": 6,
"k": []
}
],
[
{
"id": "g-bofa",
"n": "Bow of Faerdhinen",
"i": "w:Bow_of_faerdhinen_(c)",
"m": 9,
"k": []
},
{
"id": "g-bp",
"n": "Toxic blowpipe",
"i": "w:Toxic_blowpipe",
"m": 10,
"k": []
},
{
"id": "g-sbow",
"n": "Scorching bow",
"i": "w:Scorching_bow",
"m": 10,
"k": []
}
],
[
{
"id": "g-tbow",
"n": "Twisted bow",
"i": "w:Twisted_bow",
"m": 14,
"k": []
}
]
]
},
{
"n": "Ranged armour",
"c": [
[
{
"id": "g-eclipse",
"n": "Eclipse Moon set",
"i": "w:Eclipse_atlatl",
"m": 6,
"k": []
},
{
"id": "g-void",
"n": "Void armour",
"i": "w:Elite_void_top",
"m": 6,
"k": []
}
],
[
{
"id": "g-crystal",
"n": "Crystal armour",
"i": "w:Crystal_body",
"m": 9,
"k": []
}
],
[
{
"id": "g-masori",
"n": "Masori",
"i": "w:Masori_body_(f)",
"m": 14,
"k": []
}
]
]
},
{
"n": "Magic weapon",
"c": [
[
{
"id": "g-twin",
"n": "Twinflame staff",
"i": "w:Twinflame_staff",
"m": 6,
"k": []
}
],
[
{
"id": "g-seas",
"n": "Trident of the seas",
"i": "w:Trident_of_the_seas_(full)",
"m": 12,
"k": []
},
{
"id": "g-swamp",
"n": "Trident of the swamp",
"i": "w:Trident_of_the_swamp",
"m": 12,
"k": []
}
],
[
{
"id": "g-ayak",
"n": "Eye of ayak",
"i": "w:Eye_of_ayak",
"m": 13,
"k": []
},
{
"id": "g-shadow",
"n": "Tumeken's shadow",
"i": "w:Tumeken's_shadow",
"m": 14,
"k": []
}
]
]
},
{
"n": "Magic armour",
"c": [
[
{
"id": "g-ahrims",
"n": "Ahrim's robes",
"i": "i:Ahrim's robetop",
"m": 8,
"k": []
}
],
[
{
"id": "g-virtus",
"n": "Virtus",
"i": "w:Virtus_robe_top",
"m": 13,
"k": []
},
{
"id": "g-occult",
"n": "Occult necklace",
"i": "w:Occult_necklace",
"m": 12,
"k": []
}
],
[
{
"id": "g-ancestral",
"n": "Ancestral",
"i": "w:Ancestral_robe_top",
"m": 14,
"k": []
}
]
]
},
{
"n": "Prayers",
"c": [
[
{
"id": "g-piety",
"n": "Piety",
"i": "w:Piety",
"m": 3,
"k": []
},
{
"id": "g-deadeye",
"n": "Deadeye",
"i": "w:Deadeye",
"m": 6,
"k": []
},
{
"id": "g-vigour",
"n": "Mystic Vigour",
"i": "w:Mystic_Vigour",
"m": 6,
"k": []
}
],
[],
[
{
"id": "g-rigour",
"n": "Rigour",
"i": "w:Rigour",
"m": 14,
"k": []
},
{
"id": "g-augury",
"n": "Augury",
"i": "w:Augury",
"m": 14,
"k": []
}
]
]
}
],
"levels": [
{
"n": "Agility",
"i": "s:Agility",
"t": [
[
62,
"Beneath Cursed Sands"
],
[
66,
"While Guthix Sleeps"
],
[
69,
"Secrets of the North"
],
[
70,
"Song of the Elves"
],
[
71,
"Morytania Hard diary"
]
]
},
{
"n": "Construction",
"i": "s:Construction",
"t": [
[
50,
"Dragon Slayer II, Morytania Hard diary"
],
[
60,
"Desert Treasure II"
],
[
70,
"Song of the Elves"
],
[
82,
"Ornate pool (boost to this)"
]
]
},
{
"n": "Smithing",
"i": "s:Smithing",
"t": [
[
55,
"Defender of Varrock"
],
[
60,
"The Fremennik Exiles"
],
[
70,
"Song of the Elves, zombie axe"
],
[
74,
"Emberlight, crystal body"
]
]
},
{
"n": "Prayer",
"i": "s:Prayer",
"t": [
[
62,
"Deadeye"
],
[
63,
"Mystic Vigour"
],
[
70,
"Piety"
],
[
74,
"Rigour"
],
[
77,
"Augury"
]
]
},
{
"n": "Farming",
"i": "s:Farming",
"t": [
[
65,
"While Guthix Sleeps"
],
[
70,
"Song of the Elves"
],
[
74,
"Kourend Hard diary"
]
]
},
{
"n": "Herblore",
"i": "s:Herblore",
"t": [
[
62,
"Desert Treasure II"
],
[
65,
"While Guthix Sleeps"
],
[
70,
"Song of the Elves"
],
[
81,
"Saradomin brews"
]
]
},
{
"n": "Mining",
"i": "s:Mining",
"t": [
[
70,
"Song of the Elves"
],
[
72,
"Making Friends with My Arm (boostable)"
]
]
},
{
"n": "Magic",
"i": "s:Magic",
"t": [
[
75,
"Dragon Slayer II, Desert Treasure II, Mage Arena II"
],
[
80,
"Corrupted Gauntlet"
],
[
93,
"Enchanting zenytes"
]
]
},
{
"n": "Crafting",
"i": "s:Crafting",
"t": [
[
65,
"The Fremennik Exiles"
],
[
70,
"Monkey Madness II"
],
[
74,
"Crystal body"
],
[
86,
"Amulet of rancour"
],
[
89,
"First zenyte jewellery"
]
]
},
{
"n": "Thieving",
"i": "s:Thieving",
"t": [
[
70,
"Desert Treasure II"
],
[
72,
"While Guthix Sleeps"
],
[
75,
"Western and Fremennik Hard diaries"
]
]
},
{
"n": "Ranged",
"i": "s:Ranged",
"t": [
[
80,
"Bow of Faerdhinen"
],
[
85,
"Suggested for Corrupted Gauntlet"
]
]
},
{
"n": "Slayer",
"i": "s:Slayer",
"t": [
[
74,
"The Blood Moon Rises"
],
[
85,
"Abyssal whip"
],
[
87,
"Trident of the seas"
],
[
91,
"Cerberus"
],
[
95,
"Alchemical Hydra"
]
]
},
{
"n": "Fletching",
"i": "s:Fletching",
"t": [
[
74,
"Scorching bow"
],
[
78,
"Toxic blowpipe"
]
]
},
{
"n": "Woodcutting",
"i": "s:Woodcutting",
"t": [
[
74,
"The Blood Moon Rises"
]
]
},
{
"n": "Cooking",
"i": "s:Cooking",
"t": [
[
72,
"The Blood Moon Rises"
]
]
},
{
"n": "Fishing",
"i": "s:Fishing",
"t": [
[
70,
"Kandarin Hard diary"
]
]
},
{
"n": "Sailing",
"i": "s:Sailing",
"t": [
[
40,
"Crab Quest"
],
[
45,
"Troubled Tortugans"
],
[
52,
"The Red Reef"
],
[
62,
"Fallen From Grace"
],
[
65,
"The Graveyard and quest cape"
]
]
}
],
"diaries": [
{
"id": "morytan",
"n": "Morytania",
"i": "w:Morytania_legs_4",
"m": [
"Canifis agility lap",
"hollow tree bark",
"Trouble Brewing game",
"Guthix balance potion"
],
"e": [],
"h": {
"Agility": 71,
"Prayer": 70,
"Construction": 50
},
"w": ""
},
{
"id": "fremenn",
"n": "Fremennik",
"i": "w:Fremennik_sea_boots_4",
"m": [
"Snowy hunter area by eagle",
"Rellekka coal",
"Rellekka fish stall",
"pet rock from house menagerie",
"Lighthouse from Waterbirth"
],
"e": [],
"h": {
"Herblore": 66,
"Mining": 70,
"Thieving": 75,
"Smithing": 60
},
"w": ""
},
{
"id": "ardougn",
"n": "Ardougne",
"i": "w:Ardougne_cloak_4",
"m": [
"Unicorn pen by fairy ring",
"Yanille wall grapple",
"strawberries",
"Castle Wars balloon",
"master farmer",
"swordchick"
],
"e": [],
"h": {
"Thieving": 72,
"Farming": 70,
"Smithing": 68,
"Construction": 50
},
"w": "Mourning's End Part II"
},
{
"id": "desert",
"n": "Desert",
"i": "w:Desert_amulet_4",
"m": [
"Agility Pyramid",
"eagle travel",
"Elidinis statuette",
"combat potion",
"Camulet teleport",
"redirected Pollnivneach tablet",
"teak logs near Uzer"
],
"e": [],
"h": {
"Agility": 70,
"Smithing": 68
},
"w": "Dream Mentor and a Kalphite Queen kill"
},
{
"id": "lumbrid",
"n": "Lumbridge & Draynor",
"i": "w:Explorer's_ring_4",
"m": [
"River Lum grapple",
"Wizards' Tower fairy ring",
"salmon",
"coif in cow pen",
"Draynor willows",
"essence or eclectic impling",
"lava runes"
],
"e": [],
"h": {
"Farming": 63,
"Crafting": 70
},
"w": "Barrows gloves and Bones to Peaches from the Mage Training Arena"
},
{
"id": "varrock",
"n": "Varrock",
"i": "w:Varrock_armour_4",
"m": [
"Apothecary strength potion",
"kitten colour",
"Stronghold emotes",
"Tolna's dungeon",
"20 mahogany planks",
"white tree fruit",
"balloon trip"
],
"e": [],
"h": {
"Farming": 68,
"Construction": 50
},
"w": "153 kudos and a skull sceptre"
},
{
"id": "kandari",
"n": "Kandarin",
"i": "w:Kandarin_headgear_4",
"m": [
"Barbarian agility lap",
"super antipoison",
"Catherby grapple",
"maple shortbow",
"limpwurt",
"Hemenster chest",
"McGrubor's Wood fairy ring",
"coal trucks"
],
"e": [],
"h": {
"Fishing": 70,
"Agility": 60,
"Smithing": 75,
"Prayer": 70,
"Construction": 50
},
"w": "Knight Waves with Piety, a mithril dragon kill and a granite body"
},
{
"id": "karamja",
"n": "Karamja",
"i": "w:Karamja_gloves_4",
"m": [
"Crandor by the volcano",
"Tai Bwo Wannai favour",
"spider on a stick",
"ship to Port Khazard",
"teak log",
"mahogany log",
"gems for a machete",
"Brimhaven Dungeon stairs"
],
"e": [],
"h": {},
"w": ""
},
{
"id": "kourend",
"n": "Kourend & Kebos",
"i": "w:Rada's_blessing_4",
"m": [
"Five memoir teleports",
"Tyss spellbook",
"fishing crane",
"Captain Ginea intelligence",
"bluegill",
"Arceuus boulder leap",
"chinchompa",
"mahogany logs"
],
"e": [],
"h": {
"Smithing": 70,
"Farming": 74
},
"w": "Dream Mentor and a Lizardman Shaman kill"
},
{
"id": "falador",
"n": "Falador",
"i": "i:Falador shield 4",
"m": [
"Bullseye lantern",
"telegrab wine",
"scarecrow",
"north wall grapple",
"pickpocket guard",
"Initiate armour prayer",
"Crafting Guild gold",
"Taverley willows",
"fruit basket"
],
"e": [],
"h": {
"Prayer": 70,
"Slayer": 72
},
"w": "Grim Tales, a prospector helmet, full Proselyte armour, a Giant Mole kill and a Skeletal Wyvern kill"
},
{
"id": "western",
"n": "Western Provinces",
"i": "i:Western banner 4",
"m": [
"Otto's Grotto shortcut",
"Ape Atoll bass",
"Ape Atoll teaks",
"intermediate Pest Control",
"125 chompies",
"Feldip Hills by eagle",
"chocolate bomb",
"gnome delivery",
"crystal saw",
"Grand Tree gold"
],
"e": [],
"h": {
"Mining": 70,
"Farming": 68,
"Construction": 65,
"Thieving": 75
},
"w": "Swan Song, Mourning's End Part I started, King Awowogei, a Zulrah kill and 300 chompies"
},
{
"id": "wildern",
"n": "Wilderness",
"i": "i:Wilderness sword 4",
"m": [
"Mithril ore",
"Ent yews",
"God Wars Dungeon",
"agility lap",
"Ankou",
"earth orb",
"bloodveld",
"Emblem Trader",
"gold helmet",
"muddy chest"
],
"e": [
"low alchemy at the Fountain of Rune",
"Chaos temple",
"mammoth",
"earth warrior",
"demonic ruins",
"King Black Dragon's lair",
"iron ore",
"team cape"
],
"h": {
"Smithing": 75,
"Agility": 64
},
"w": "Mage Arena I, plus Chaos Elemental, Crazy Archaeologist, Chaos Fanatic and Scorpia kills"
}
],
"snap": {
"at": "2026-12-26T12:44:08Z",
"skills": {
"Overall": [
1630,
35446241
],
"Attack": [
80,
1989928
],
"Defence": [
80,
1986704
],
"Strength": [
86,
3791421
],
"Hitpoints": [
84,
3129372
],
"Ranged": [
76,
1356381
],
"Prayer": [
60,
281723
],
"Magic": [
74,
1195472
],
"Cooking": [
70,
771414
],
"Woodcutting": [
72,
968583
],
"Fletching": [
72,
903042
],
"Fishing": [
68,
661677
],
"Firemaking": [
99,
13184674
],
"Crafting": [
62,
345686
],
"Smithing": [
53,
145007
],
"Mining": [
68,
607692
],
"Herblore": [
60,
281550
],
"Agility": [
57,
211107
],
"Thieving": [
66,
507012
],
"Slayer": [
69,
709267
],
"Farming": [
59,
262475
],
"Runecraft": [
71,
875873
],
"Hunter": [
75,
1231367
],
"Construction": [
39,
35423
],
"Sailing": [
30,
13391
]
},
"kc": {
"Clue Scrolls (all)": 10,
"Clue Scrolls (medium)": 2,
"Clue Scrolls (hard)": 8,
"Rifts closed": 160,
"Collections Logged": 65,
"Barrows Chests": 52,
"Lunar Chests": 7,
"Wintertodt": 666
}
}
};
// Item icons, © Jagex, from the OSRS Wiki (CC BY-NC-SA 3.0), OSRSBox and RuneLite.
self.GUIDE.img={
"i:Pot": "data:image/webp;base64,UklGRroBAABXRUJQVlA4TK4BAAAvGgAHEH/BOJKkNuwMyLv8c9RLT1AebBpJcvTqnvc2f/70DsBEjNu2kaTIM7PHa/rvb4u4d/6jTPX5f/s1tX06v9t2dXWNFiRNXVA4VXYazDBhpNDIDJGKQJVIgIHAAkKgUAEghCqUCBAI8I7D6GsUvZ+/r97XN14GiI0kKZL6GH6ZmeH513/zpqv33oSZiP47cttGkmiks6D7NPOKbSeE2TAvLo5tLPNmXg6kfSdIsqJqutSz9l+n0LNdn6ufuiL27TvJKlzrYcLi5/vr82Pqm9R70Elowpt5/v0ClSR4EyhvjakS782yHTdMdRT6llR3kLapyiJPkzjynSuhHtM1dVXkWaq4N2hUDRhsWZooDzRiBtHA25nYhBmx5RmzLqrRjJkMtLJA1wNttEBmDY1XcDvSSa8cHlTjFT3YuwocppFX4Q5ElhlX5vwPP8J/aoQ3ttEOPGdJ6EnLqsHEKolOyjTrReNnLYtDz2abpmE06iC+ZIEraOp5kFWkke9apHb8H3eDFr9qkSehq17C0tpQ3faqalVZsHPVGo9FmWdpEhv3sXeVRxG4vowR2SkN",
"i:Bucket of milk": "data:image/webp;base64,UklGRhACAABXRUJQVlA4TAQCAAAvFEAHEG/COJJtG86c97MTgvxELQc77pGGw0iSnIafO7wNhdAIlVxAXrvFNpIkJ3vz//j4yiY2wiQhbYm9+Y+tiuc+O8Zd72Q0nd6Km2akuJEWTavFtTiLluKsWggp+1jsU6c3+N+DyOIUWUnyt8hKVrL3+9FjAehNZSAKAAAAIADBQEAAAKCAAAQKACKoAAAQAQIFjqK2TWwl+Z0ii1OcYotSbGXJP8UWpfvslX/f7/Vcj+tYwYFt7WX01+7Ytm2jHGX/60mTzBYi+q+wbdtGqpN0PYJIAQD9Fz6vGvzPsgWNOvzLDADanQYAM+P2V5Lkfq+pAItuv2GaVnfcb2sAVCbD8cTAzqctQzeJAfrLqa5EqseWZZiWDQiMWEKVhF/ktFmTFcMADjRLEX+UGE0zMar5Y9iovhXNjorB4lerNYw4RtdYNOut7mBEoKo07U5/FA4x5VLRUGVJFASe7w3T6fw0oljI57Jxwkwmk6+siEKsTDoMfJz+DDgOQZM1ZPOz5QI4hKCY63SpIT/ePF2CUj4TOLPJeNjvzfYP12PgPh/32/VyuTmuT1AuZEPPIbg+XY+kU8ylffd5v15SD8ebAxdRb40zAW63c9LZLleAg1ezO5isN9vd/rDdPByKQnY8I73dGOAb5/mIfl7vABwBAnDx78v5dMYTDikHhIyJHigRIQI=",
"i:Pirate bandana": "data:image/webp;base64,UklGRoYBAABXRUJQVlA4THoBAAAvGsAFECfioI0kR06e63I+CI/gHbWRJMnhdtTcs6+lsATWQRtJjhw911z+yOAZ/PzHsBbD8vf/+f/+vu/XvG/uz4PGtK2WczdvYzp2laRJkVQEqVREkYhEGWeIIhlnQDMqMG+bAMrYgGSckFCjAgFIQSwEJBBAsQBImuzXBRBr21YavfPG4+7urnyIe/9NZfhQQkT/J0B8QULH20JI7N3NYkooHDyzmk8GEIzj3nWWs3G/2yIIp4NnHLNdzvp11I7Lce85jnF3r14lANfzYee+XdatqB33y+ngGccY97FspKNY3S7HvesYY8xzXiulo1gI58POGLOZDw6jQr2UioOf4L9qJ6nlE6k0fqL/cqp+QKuSSWdz4PM/TvYTpVHK5PLFEgHmsW9UqOXzhVIRteE+yvx9IUKlUCwXMlhdOuX4DypCqVTOp+PYHIbNXORNKJdyCVQtvFmvmvxFRARAVSycYTMXQVVERFVVbOmU46hKuGRQlbBRlfBVAgI=",
"i:Needle": "data:image/webp;base64,UklGRhgBAABXRUJQVlA4TAwBAAAvFEAHEG/BNpKkRuwe4GERHPnnoDUvgkDctlFoeye+jMBE7D8IP0SrNJKkqHaXc7g3NPIPAIe8Z/4JJmmq7Rg10K3O7yGcy07j+hAJSQDpEpIAIggEgEgwbYQNCACQ9HsSABCJSAqfk7J+OE4nZTudlJ20XY7Ldjopx2n9MJ6L9zM4jCTbtJ5t2/rMPz+dDeHciP4jkiQzpbYaydEr3kBJAkrESJgVQUfeJAUwhkxOyAQy9QA52wE5z2zE/EQsVovplMUdsTwMwKp80HJdXTpgs94BW+dmIu/bCdg5h03KvXdsgKG9erSNt86kHPIyhZTsCzEISpZdLxgnUll7PdWK/i0zI4fHnw64J6AT",
"i:Insect repellent": "data:image/webp;base64,UklGRn4BAABXRUJQVlA4THIBAAAvEoAHEBfiIJIkRTqGB/+KXg4zTHXZYBhJkhJc8k/MIQx32B3HjSQp0jL47xp91wGmw86c/2iCNPoTiUSi9/MiEj3Oi+g4zQSiIBRux0EDQyMoAAXRY7uINFAIiKVV/59AK8Z+7MSCEAEUCQBCCEIBgIAFQCgjQjnwhzLKeGSNV1oZksJatvokN6SFzf12aEev+LGpJoAY27bS6sTdvmtcHhB3T867/Vf1BEqI6P8EiBOQuMDzjBi44XoGY90TuFwucQQASPgJSUADXhBoEx5oQwOABn00SHrhZIj4YPl4PB6ACDQsWM6iIIw2RxgUESymoVIqWG52gNYQwXwaTMbj8SRarrd7gMQ8CsYjM5gtml8gBbNwMkiZ+VKl+Q2KZZg2C+VK8yeJ3wRafx4Zs1iuvPwn8NpO4K3jGmWz2WymWK6+dx3Kki2Wax89W+RR/+xb5pEa5XKWxgGkiMCSy2VVuAUpJsLR2FQrkGKHmxQ33WIF",
"i:Lockpick": "data:image/webp;base64,UklGRrgAAABXRUJQVlA4TKwAAAAvHoAGEJ+AoI3UBuGLENgMso2cu2yTeItX0LYNm9qS8bjzH7VQy/vt3xvLVCiKkogGFBQBBUghAQaGkSQlOuDdJf9k9djiA9iN6D8Dt20boRDYdeMd5o7wPSyjvmvVqGbFJAW/oQsk9bwaonyDJJHs2V3l+PiVeyOnqf/6F135On/qN/YBav6xYRnBvenSShnWKURYK2XY56JuM9Zxa+VcsM5txvZ2TDKAkVgE",
"i:Blamish myre shell": "data:image/webp;base64,UklGRjoCAABXRUJQVlA4TC0CAAAvGcAHEMfCKJIkKdPVsz74owT/JlBwQ68NR5FkS9F/VY/FCjeE4N8ADuC0zHQ4jiRJarZqXlw2YAz+ewKSfrem5z9qcNl367ZxF4/JWH+saHlSOygrK1QLlBUWAMoCBUCAbOkWAmQgAYAiYAAQAtS7SdpM/ImkzUQSSZuJpP2J/FvSkkgi+Xu/n/zjuJ9qPaFo2QEFQBkh9vPh/8d5lfv52I6DAECAEgCgEkIlgAAlGARUAgipwCgGiLVtm3ZObNtOvm3byGPy++/k3KcS9onovyK3bRtbRrNOfcbKxwRIQGNjey8g2Npt79BakAq7nXJlK4hos9eutiobAUTd/Xal2aisE3xzeHxaqtZrlaOTU/LL0el5uVat4Obu3GdExyenF9eXVzd393JxQH45O+fq4RFyebjpBU7PLlT19Cx4vD4u0pqHnNXLq7w8y02m4CFKRVT1jjdwcRtnXMkmQsPX90/5EFUMQvGM66F07Hu8tGAaomu/mDpwJJeMfk01y4ZlCheLCaMeKmQT4cFMNxmoc20+7odixMqnYz/DhWFazJ86/52NvlK0RvlcMvI1XhouANtYTkM5ViYVD/Wnmm6YDOtfbH0UK7ASsfDPcKbpniz73IMioa/BeKE54PwL7FmIs6JYfziZLzVXBT4xxirCcFTlmugaHHEw1S37D44PFh3OuOF7WF5aiQczGx6o14vozFR2aSXezHWXfSWE+S8AArAG8THIuQPH3747AQA=",
"i:Cabbage": "data:image/webp;base64,UklGRnACAABXRUJQVlA4TGMCAAAvHQAGEN/CqJEkIUvP3P1xgBbcIwIhhJ07G44jSXIiunrVH0fw3wNs4cRX9pyr2rZVZa39FHf5o38RUhCCAFfmP2rzdXzc+99oGGAYbrBREx108Adnn9WEDBs2NncdJFUXEnSK3d4SzBFqAyE5RIiwQ0AESAQOIQgjAIQQBAhLCpAABFItIGGhANULq7r1b2YfAWoBCQKEBALZAUI6JJAdoNJA84q285xf36fI8yepUkhhpenCKnRVCVLVex0kjUGCbdtq2zylMjNjEjGHmcoNs7jV/Cdi7Azui+j/BGQrE8BrxXxdlWkd6HOv00psQ5W3CcBSADpoI41D19YVaXMyHtESMC3bSWJEge+5liZvb21OSVhABkzLcYN/w4/3Xc81dU2RpUWksW6YtvN38HZ8cnbjubZpaLkFJCmqphuWPXo9uvn24+fpxHVsq8k0b0uSVc0wraObr7/+8N33Tc8NfOYGYWZzW1JUTTce7n7fPzHfbg+DEOx/1kEZM6rbsgJVe7wA8PL8JAdhhJD9DxKQUZ45CKO4vn94eXF+xde3UQxECAMSMsqJOT+I4qTm7R1eXPH15VOcMIOBiGY+/SBK0lZt5vryYDdtpZykrZQEZCR++mGUtNrIHVxeXxzuDkaTrVbaaoOEjJn8IIzSdqfbKV5eYc+abkmKmMsXSJgThHEy05/wFJtbkqLp87JZipK0Ve50y9ssqSYAS0SuUGWaw5gtowLNsNhmByLyhSoJmMMAqIRyhW0HLjyIucJMtizVZj3s7G58EXP5lZhqXG80aUlhBaY6GiQsy6sSIID/IwBeEQA=",
"i:Book of knowledge": "data:image/webp;base64,UklGRt4BAABXRUJQVlA4TNIBAAAvH4AHEI/BKJIkKbNdvVwWEIAR/OvgxX9vG4xj22oC/70PmG3BrRXYfy/uc/7MsI0kqdGcspAuERAD+QeEzcv5j3DyHn9HBSdsCUcLh85E5KQb5ne7+mAEKayABkJ0ABDDbYmAKCeGXbphGfqP/iPmaeRP+279ezW7/PfxDIPhUAMFcEC905JEICqJkCh5JQh59S3O4DCSbNO637r+tu2ff3TXP4M9Ef134LaNI8kONNuvfuKXCgNAf4SwX2LlD/2BL62ptDiQryBOhTtxPOw1ESkJ0S65NU5Ho4m+Pkry9WabO4S+NfqbiFyu3A4kCqu/6Wii5XpTYbt47SZX5WC7GPPNR63WKVtdgFytu2AJF1HpOIVWRYhex+0OrYum0o7nWIIS1Z4j8Y0VTI33Yp+OmrIV9UqPIp9Px0OukrersdnFgYMhnX5Qct+QBn5hjY4jxbrCq9F3xiaL65DGJ1efgFWT19guwfv1fAzHEwuEXa7q3H/lMYb0+4P3YHIEDkT7ZSt2eGBkLEg/X+/PdEaHvaPtnPm7jfyvVj3wnM1pgV4jZSIC4A+NAatvdwevR84dGmAyNUpCtDJOvkHXmZZoOpcFDJjOiQKXLsCAaP7YkR4C",
"i:Bird snare": "data:image/webp;base64,UklGRpgBAABXRUJQVlA4TIsBAAAvH8AHEP/BNpIkJ3974gELT+YfoVZ7pME2kiQnV/rQ4L5F/vlp2Cu2jSQpWrpn5n/r8w+OLN69+Y9CeNkXTqCszjBUwnORARNVp0ukiHBMmTLxEBBigtwFhL0EWmMpyAlQCBg5AQoCEzNh5UUwVyaCwAjM1to8zycLfK96P3XDsLyEIUD+5ocBzEtAYQgvoZpndRzo+z6E4a/cXkPrCRX6reQeED51fSx8NLUZIEaSpMip/3kxM7P0uoVjMa7/Zh3uKGRARP8VuW3beEBdt/QVYdgQdOb2DqXuHxBVmc9NPIDry4skiQXcXJ0fbG+YR0vk++OdzTXAJgaJeL+3tb4CVHBqklGwu7G6TIWIIII1dhQA0iR0zs+McYxNSBoHuufsW+Ma8P01OkPpnuPa8Pvz9voZNwJOnXUZH3W99I7ExTvreXpZnD0jsXANFiaTaaxOvHMeAJEQHZ8hEtvAUeZdWig+IIdHeZ7miCatVNjPG+tQqFH+ARqpkeZ5iR6iu/7/SAFRARFFQ+i9CAA=",
"i:Maple longbow": "data:image/webp;base64,UklGRvgAAABXRUJQVlA4TOsAAAAvGkAHEB+hoI2k6HZ2eVUgBf+eCDYYtG0kacfT/dgsgePP6sS4kaRG6jGIJxmQB/kHdVaa/6jB87b7HV5hRovJtkAg71z+/xt3AiBtFUQAASCUEEssM1RCg4KICo4kBZi1DOmCg0iSFKmOmZkex7/Ixz4HEf1X5LZt4xDIMel4hWF6cYCeKN9BTRLRb6DzuhVkpO0CqMia+aZyoJhxFDGOETavaMxIL5gKd1DbW/ZU5721jxOo7ioco7zKzAguJ8BxAjWODP8V3Yz62RIocFQ4TJgohhFHl42YrseRJW2PnYCjq1tMh+PoHMcAAA==",
"i:Enchanted key": "data:image/webp;base64,UklGRo4CAABXRUJQVlA4TIICAAAvH4AGEN8EOZIkRVJ4zSx/V38V4QcHrQbkSJIUSeE1s7zHp794/GeCHEmSIim8lvG5q792JwBjz3+U97un2+nK7a/j293EYbsH27IlwgDMGAMSjZmRjAFBEEYiEgFAggIJKQgoCSiBACkICYpBEEiEQSFBXO+3/HPc72wOjoehZV/39h1jYwzDbBfY7TQhQST+0oLoP1qSDCBTFlaZQQlTloCSAJBaGEpSEBIUSASBbR3BRPhfLEMxKAvbOmAiC0NJVply+Hs47jYer6/en7/6z9/fn/e8eD3w/ztWy3rneLkFz8c3n78P63sLEm1rOx7nad+asfP7/+NkbNTW2LbtqW37vdvomzuI6P8EsGBks3gg6Pc47RAGQ1PkoM9ngyCkErGIqaZUnw2CIorfZWuuSqleG0QAUS3s+/55xpR8p0HFIZFMRwc7vn4Y7JNCx4sDIpFYcnZi4NPHF8+HvEeKAXRdNyOx6dn031/vxnudhwsCIMuyrGiGNbm8sro2M9xy/lAhKMvEpFAoJPUNDs+ub2wuT927dgaUD6gti0qBltaO3v7J5e2nj/dHbl0+AWJGTlP/v9vbef/ug7aOnoWHr2vKU5oHIGKkkol4LGoZX4Z6O/9cunqzfQ55iYgZmXQqEY9FR4eH+jp//7wRBig/MzMqSzLpmemp8eHBvtUf/1wgIi4YtZXLi/OzM117S/2dAa8dxEWiqW59Zbl7fzqir/a2uc8Wx2h+ubG2UvZoylRXW++cFHGh+c3m2tqTZ7eV0LeLxwQwGhveb22s7FyRg45TR0Uw6uvebi1N6pL3HEAiGNVVr8auaxJARCwUlRVJCyAiFo3SOIiIDxAg4oMlYsE=",
"i:Soul bearer": "data:image/webp;base64,UklGRjgCAABXRUJQVlA4TCsCAAAvF0AHELfiqJEkR6qs6V6/CPYMnuNP417uN4aGo0i2XeXMueFHPLBDA/5NUOwxkDPlNpIkRequPkbtTDn//TmNnmH+Q/JrN8upInW0kVNSOtSFlGgIS5QSElWkhIwqKYmU9AwHIuECIREgohxL/9vN53x5fzev/eq5Xcxdiiqca8PGPFZsiwTANtsMHJZVANgSEdhsgKEQBgEAIMhhmQAAgIALADAEgIABBECYXUDAYZeWg43/3/j/jO/PeLyM31873/XLQz3tvq8bgwTb2tM2+luZqVYj2WWYmTIz8zCz9r8Wy0mW8H0R/Z8A5xU3ZlmXcW2LGtPuKOKTvYMRZEd8ZyeinHQ7crIjynN/fS7QLNNYOufbHjm4uzwpDawuU1FO7vseb861sSTqPBbg8XzLd313adm01gwWVlfWP7yc9Zw+/P/75/fPxs6trx2++/RytumBzP+zv37+aDh3cPfy8cvLaZ9p2p8/vlvO3fL956/PpxvD4Bu+2znevH15fjrvK5p2BkBVZMnZ0f7x0W5fixnMshOVqQBquClURRbpVBTpPJWngicX5bxy1ZDV1HTRHaT5hHhk/c1SY0lmAAaIS1H07L1evgBOShMn1LmuRTkAcvyqXgsEMIgj6iKZ7NF1ec1049YaHTLJeiSseXZrbIPWDuo8SjjRY0kasikIHS4CojqQytIUZAWQSShQdF4BkAEoCESLouh6SYo3S8JFUW54dgUAR/GTJPwA",
"i:M'speak amulet": "data:image/webp;base64,UklGRowBAABXRUJQVlA4TH8BAAAvFEAHEK/BKJKkSETNGWAC/1JwsK/VwamDYRtJTm730otS6L+ZDE1kOIlRJElScq4/LyzgXwY6sLG7zH8Uib3/1YfWkY0MIojg580SYoRwDRc0eDpcEEccsSKGWBNFDLSoYVlQxAoEAyYUpodoEiY0mDfRICzqDYbIAcM3fF79bh2ntlfHqd/9l7G/1s08LgaIkWybtvazbdt+75+Tf27n3K8IZkX0fwJ81BKVDNDu9kf9TrNiQECHLr3hZDmfjkf9TrNiQavdHVh8MZtOKua8rAm4uAGxujlQHL6j7ybUfqfyL2qR+vdskIq0f9DDBd0ftM1JssEPWrHRD5oR2ZeRBKWExufLCKCEuRjl4ufLgBIYeEmkpXKp+PkqA/W0ZF5kspKq5XRG0MpIaXPeMlcgqxCuoKRsTJCQy0bvjyeZbCjzFPLKsb7en+8XjyBtzlu4266u9/fraaHDC7DDfrdZ3V9Pc6GP2umo/XZ1e5rz37XL+bhfG+57stCBfkioRAA=",
"i:Ice gloves": "data:image/webp;base64,UklGRtABAABXRUJQVlA4TMQBAAAvHoAGED/CoG0bwcmLezocj+MdtI0kycFxavd+MMegbRvBudU5Ho/l5z/OOefs9//83996tmzP4vYot5AVZQvckqwAWViGMBFAwAAIizAEARCGAEFoOkAGAIo6bdqpaaemTU2dNjV1zkbHAxfvFwME2bZNR++82Mb/sW3byfzH1MHrGZwb0f8JUEZBqv/E7fkCaQzb/eXxfNxhbL3dnW68Qptarja7A48HmJotVrLcrEVgaDKbTsar5WJOmBkN+r2uzGdTaDHSaTUb9dpkTGhlEJ16pVyScmsIbQLteikneRYqfWj1FvyqkI1lspbYucY78PnCZ4U4QolUWjLZ0htM1vvD8XS+7NfzcQMKjEXiTCSZ/YNaezCbL5ab9aDTqDTaUBqBcCQak+SbfLXZ7Q8ns3HD5hjUouAJBENhRt+k8uVqvdMftgs2WzNoRcLr8zMQikIRkYydk1KzUy7krEr3ncstHq8PWhQRSzJBq14p5qxCfQBFEm+1KBKBUFAkkCyX8paU22Mokvot/8JFJ8l4gXYmX+/NoH7FW0fMzmWtcgtafqH8hSOSsdL5OrQyDEc4mclCGyMcwViKWpkHSfkPiojwRw==",
"i:Rune pickaxe": "data:image/webp;base64,UklGRvwAAABXRUJQVlA4TO8AAAAvHUAHELegoI0UhvxguEAB/g3hSUEAEIhuR/y/44uCSDaoM39SCKF/NfMfAXLvVSMDDtghx/+6PWRHNBYFUhRDVCAlViQFVO1lfKSW8QKHkSQnzgjegmfOP1WxbAcQ0X8Gbts2ss5Qbq9fvBUIvO2g9PBpWMhZjvPCVCefM637jalOLkfqY4NixzGNDQiljm1diwNFZJJ5OUqDyUGoNNM0Xw33jVbAPI1+nB+aGm8DzvoFU0vS5B2BcaPFhY8Ae/mTqtz5BowpW1Z/nml24y2q/aYxHU7P+ZnVf/ql01LpLssuvwgZ3BPRlZe43kN7XwA=",
"w:Arkan_blade": "data:image/webp;base64,UklGRpQBAABXRUJQVlA4TIcBAAAvHMAHEF/CKpJkJ9wsOf4/H/hXg4OXSTbcSJLkRNPVaI3Np/i/jYWr4US4imTbic6dc8kIwACGcILtvPtNmv9oIrp51DeltkjkqR9rJKGPv+/7UpnaKikL8+/TX7exr5jlDPnj9P7kttj1SiHv9rotz3aJX9FX/PMY1gkyDIBkGGAIAGQYEJABpqIDARkAgGAEZBBEAgBkk9Od/7hpcP1nKQQLCYS0KY5MBKw3LICw9O7P53lf8V4Uy/OK3S9AjGTbtDXPtm1b3zZO/gFd7p1BRP8ZuG2kqLteOMZPGE1Bp4fGuqvKVhN2u44m+0MbjWMbjb7cbn8Y91T9UNVPhijIw3Z3dT3pi10sAxk4Wcbe8LiAo8PQWx3X0vV2fzxNRt5eK46w3BzOi9kUnz34LQOsNvuTzffuP+6Lzcnm++tz7uBfHwv5r1x2OgFjJPXpP5OeTzEiiWTq+a6KUDwRib4//INMLAy8/TULSMRDOB79TwmJoOtaEPUB1U/TUnmpNVDk9gaj6TQMAA==",
"i:Monkfish": "data:image/webp;base64,UklGRhICAABXRUJQVlA4TAUCAAAvIEAFEIfCNpIkJ7cCaV1hkR/5O/j7lwbjtm0keeRkz/+9W9T238KWMAEcN5KkSJVVy3xgzvnv0f0G5j9K7O3W1+Mm9nFQfbJN4iGqRswBo7CNWjlRLlYVuw/yQGFyMEI2EgqIoEPG6C+SqmZJqqpIqppIUl16kWpSRXr3vl+WDGHJslkyNkkGs2QMSYaQhAYNEjRE/PNEEQDP/gIAwGYw2AwAAM2cAXD8I2LbMCI4htWVi17fvu/HAMG2tWPZk+36kOtjtv3bmP9sPrW+Gdwnov8M3DZSlLZahoNX/PsS4R8+o4H8Rs9T0Nc0HQRmH1GNHAXvhO5IZTt39tOhQc0mszDguIJXml11Mhr0ao1WB1o2lkzZHbkkuSOIXFnMnBV0Hc6BrXggi8J65axwTXEYjriR5OHWtlXhQVPRLTN7vngC5tPtZr1ydEA1gCgTAC/3l/P9brvhvln/g8IqczYVC4c8KnR9/PmeT8fD/tBsdqEwqwprRi5mVVzcHl9+vr8sm/V211FBmxU9FwuTg4fHp+eXw+mjb9Fs25VSuSJwU9EjFHTBD8+H45tZR5PLpQKhIogACvEA2Tw+4Xq+Pb8+XYRKuVTMUJAhSjLEYoKCjuL3dsH16eXBTsH5b5FclcVy2vUZ6Ha98ePnu1AukfvfIlh4/KjkkkcNABM8f1T2ELzEzAwAAA==",
"i:Ring of visibility": "data:image/webp;base64,UklGRjABAABXRUJQVlA4TCMBAAAvEQAEEL/BMJKkKOYf5BcFoE6TBqO2kSTNa/izWyZ3x6uobRvIYzIA449r70ua/zhWfL6yPQgbALDBAxAAwo8OQAECQK8AUQQBtUQhiqJhXKtoaGhYD/+MdfN/zJPv4x2+t50HaydAjGTbtLXe59M1z7m29bR3/qk9xBDR/wlgZsZbfg8ppRRxOQCvkNZdlbiuSNoZT4jqvqtiyzKtoAUxQ5T90lWBrmuqEr/wu2XpCl85Hw//Tg9m2Plt6fD8vTvlIIYe9wA9A6KcwDjLrGnxMqy6DYS95kZZXsTCDrJmvYPwe1BMEURxkuXFcnuA8PV3VAzbk2FSjFeAiPGzVwzHl1HRX0BEzIyDYroiyPsNRPwSMD2RAyDitwQARET8KRERvwUA",
"i:Kharedst's memoirs": "data:image/webp;base64,UklGRkYCAABXRUJQVlA4TDkCAAAvGwAGECfjOJIkJ9qoXhUYwJPgj0W4g8unxUy74Sa2bVc5s8+PgIAcJGAERailo6d74Xy3ke3GzcMHKLWgTC1cvbsR527B0W0YmP8osvtrdZRNU6ge5FAJzUG4ShCD5CquDxNwY5hA8Ne8+sNHH/+WQunf018/P/38699PX+N9pRF1cBpERhNsx4iKYOkCA34CFg0CkJ0MbIaQvUWH9m4IsnwELAAQtQIoSxiCMBggbwEEAAYDBMwUMs0p0ZFpyyGAgAGAAG6t+H9yb7kVp0Wat5JpTos0p3xLcsq3pO25uH435XgxH7Pzc7eeBwME2bZNRzf+iG3bttG27Z7/HJL3fv4Q7o3ov8K2bRvFSffuFf97DBD/VRvkklG1AsRmNZcEdTlJJkLENKjoL8jEAhpU7IuoN4oyjwgKHg+HtAaTxOR+iE14MtFI2Ljzb6ItpJhAKxsjnYlJv37oeycBOGb1VDKmFxnwm9hEw+mklk5FjDJve5J5q5ZPcVVEfzuJJl4H/WIhYRCZtl82KxiAZXHSLxeixi2/HCTFiNPpaFBJGwSFarL0C0UEhuXZuFFOsk8iiWi22ttYzLGTw9nJpFOMmSQUUUCz2+nodqqgYVmdH08bOaMokEnyuu6eXt8/5CY/yQUdDSspEwl+z+3jy5ttOi5xBYT1xelhrxQLPtzcP1u3hV4HFL4IXNLZQSn6eWfZFgBxl8N/js0VttNmMeDzMH3ZHK/rWaeUDPiU58U9305lDhE1+4+ACAA=",
"i:Gas mask": "data:image/webp;base64,UklGRqYBAABXRUJQVlA4TJoBAAAvHwAGEK/BoG0jSTv9ZvcoHPrjdxR2cLCNJCnOMrfL4xECgRMhnnwZbCJJEtK3+8+nxFhCJc6QMv+xNN/z8N6e/PbGAw0sVr9ZjImY0OKGiBsibqBpMT8zOQK+sKChofk/+r1QQQoEXWCQKAqEvJx1wAsIEGihFFqAyDiKoSpWFfHdj0FiJEmKJPUyDfQtM9PdM+qv2s40nQaREf1n4LZtI/t4e9+94n+8Rp+oAFp8Yg2jvHzTyJCoN6jNpnobmCTtjmvBFBkS0un2HctVQSaZeF6GmSqFHU+gMM1oKgWA1VzSOBo6FS/jxo5JPF0PdqwGJKTvBysa85TRMJhsPMFEjPJ+ZuUNkFnTVNCg/iSFVWAyNAkWSzt2Z+pgAN+o/mLL1XozxsrN8f789s94cs96jDuT3d6/ny9XmYDF8mW7tF6vX37f4HoyzVo5my6c6aJwe/n4WZH2Vdy/qbZdGYBMev74c68c6ksBUE1fNDNNScDXX/frmZP77r17gYX3LZo8/l7OsA+++6ak0KeCEzjrIg3eJhAXvUc5BA==",
"i:Crystal trinket": "data:image/webp;base64,UklGRuYAAABXRUJQVlA4TNkAAAAvGkAGEK+goJGkNnntCy5QgA0QRLLN8N17HzVE0IOCRpLa5LUvqMABNpj/AAD4vuvdRxHXCCniWhr/f1IUoQSBUBIMQZDkxjmHgWHbNo7ue+//++9655TfwInoP8K0beM5uOyUpL2KTM5XcWJX0XuRY+c54PriztKwEov3ZpH2heyddsDFQIrKIX4FmqyA0Cmya6o6UqWDzl2TSRAdHmQDpZ6H5LZGg8VYiBq5gBYro7BloEKFyLSEatEptT0j8lhqCKwD1uG59mIOFzmPfeBcivn0j6x+jDRGAA==",
"i:Blisterwood flail": "data:image/webp;base64,UklGRrIBAABXRUJQVlA4TKUBAAAvG8AGEIfiOJIkJ2JnxRcL8RlPNCe7a9xwG0mSIvUxg3Pnv3QiPWPXMIokSVEfP8/giT4nzDtdM/8xqfp+37Zz4TCAbffjJIf3+/bZUgL9g/5mWwIi2ZYkAnYgkn7F/18AAEn6SyKt5K+wTZLAIAEAXWIAAEgSATCAJJZ0AJAkfwHwCyCpDtnjtxUYkhSbgDEcbLPNksm2rrNlmczzKJLaqAaR1kbVqVlrVJ2aNmrWKGmtZo2SVHreqWkNEGvbNu2sb9uIbZs7drL7L+fj3XQQ0f8JcFDAxmG5vTqFAiFgGaCKFAmWdq4uD1ZaeeSo3N+swgaLZRSJlfWLs8slqFSRI3KzeswukGujKFysXq+vr0IJJI9lrM3x0v4m0ECSx3Ly8Pj4+AhH27NLiA6SJ/Lyl8mk0tl0vz9AzBSRJ/L8mwCIA4i15jQ8vSZjSEKSuGsW0STz+Y1kW7Ypg+Qp3t4/AY9SQZKn5eP35+sD2+SQHJFRydSQHFmjppdDDsxeDYXicFhBDsv5QrURrlkHBaLbRpKDMt9Dcli2hkgONYfk4Ej+RzksAA==",
"i:Sinhaza shroud tier 1": "data:image/webp;base64,UklGRjIBAABXRUJQVlA4TCYBAAAvFcAFED+hoI0kZQ6eQcP7t/YWyIbitm0joz4C9NlJuv9uSdS4bRupsZMec/f+/48NMP8BxvWf2kd0CU4u85hJTOI0lxnFKLGKMaRa9mw0PhqDg4/Gm8bibKPx55vv4sAgEAqBEIgxQOgKhELSPeAwANC0oe4K1N3/P3ECPSGi/wrbtm1sCEn3vOJRDADPC4MTZ/ACl4JArwSbSjtJ0hgUYYmu5+8RGEpkRCwrMGQhM2JOGnb/E791cuzxE0MtNv04b5dKVTGuU6jNCERc5EEkR2i7hoiWMJYiQF1XVBKFYgSLGYmG5VRALGrKlysUMW1GrEvcru+MQnQY6xrH4zOjKJf7uhjXK1auyCl4xPm6wVAu3vs4CD9R/RCe/0YP/NhQ9Rgfyzw=",
"i:Lunar helm": "data:image/webp;base64,UklGRuYBAABXRUJQVlA4TNoBAAAvGAAHEAfCJgDbNmlldTIpf1T72pWMg3HbRo6E8+Vc0fXfw9WQvjOzgXEkKW44dpGNRPmnZV8WVjX/UWgnFiOzhkHHoKNHes3ZIUQCCSQcV+MirpKpuIiTqJbMSUlUkopkfAaM8ufE0MuFYXrl8WMXoqXoCS2ghRBFSxBAAAFagFzVOAjeOzknJVFJf5F6XKF1bB1aomB+Tl8Sxef18pi8LRTrtZu5dPn/ZIAY2bba5ollZmYM247xS4Gf339ZopRwb0T/J8BkSyqLA77nwrGlEAL6nuvQphRAkIOSC2EaUnQOeX15ftrvthvXoW1B8ryFAfc7bDerpU0LkqMEhAF9D+vVcjH//ZOsMmr1RrPVTvv+E51VrdUbrXan6xaqJtqdbo9ukcPx44Bht8f+wFnMv0Vn3Q/H0+cQI044w/xXtMni9fwgE/HyK1eFoe8pklG85Bez5D3FhUMuC9wuaUC8AuI813OlFHjJeF3gclalwHN9MloDMTLkclYoh77nekG04TqKfyTt/ECa46kNGcXjqcAQ54eCllLge67z2JIqGoxJMXgoaBgJfE+ANIxFQxQ0DCmARoJRfyAahqLBJADKYwdRfWgYkmBeSUDDFJedaNHgf4oGwf8FMwE=",
"i:Chaos talisman": "data:image/webp;base64,UklGRsYBAABXRUJQVlA4TLoBAAAvGUAHEC/CNpIkJ7+z9/UeCVAETJhYuFqrNNhGtq3kv3O/ZEgH9B9QFLG7M2wjSXIyO4sw8VUCJEb62Kpq/iO5rKtVLkZNebCvkmYlzayyyr4sCVllCskUyL4gjESBwg9AEcpISAgEwoQEgQkkQiYQSEQOA0xCsgCJCJVVsqiyRWeX68TzYGhf74d9ee0b3hfz9Phe9M1tn9HWp+/H9+P/8f04j9+6fN4HBoixbatqHu7uPNzjwd1J+q/pP/slnBPRf0Vu2zayMzpObV7x75AAQH/CU5ICPoHUGl/oPvpoAEhSb1w75XyO8sgnKII0zkiMGtVSPpOMRQSetpDAsFWvLslUPCyC1iDeu63Gcr5kOhETwX8z7pL4GHfkMjCnVyD+aeXnrd9eksylEwERNLl4/H6Pe4piNuXmazb07tQqRR/pczYddGS9movZIK7yJDzG/Y4spaP2f8ZDkrPJsNOsFZIhSVp9o7RoRyJosy3WKmiPw+uPC3JDmgEAGnhpCEtIQwehK2jGzQRBQ/80WAEaZ+dkYUlKkntV/M3cce+nEE/guId27A9x2ZK+ZhjwEAjS6SBJ6g/oU86O",
"i:Mith grapple": "data:image/webp;base64,UklGRq4BAABXRUJQVlA4TKEBAAAvHgAHECfBoG0kR5eZ60ehsj8gj+t5KGzbtonl7h/W/ze0pxVQFElSU2wiaUAAZnHJFwnU/EeI8p7NbvqY7Eg5BAmLiWyzRIkExSSIIoRJkEUYDAEJsAiDRBJhmPO5Z+l9gGKMAeC94//fdy9AkG07bfMCZpkE/8spp9L+90jfXkJE/xm4bRvHjrDex7J9IsoGgHjZAIx1Gpexjoi91cA1nCP2x4ud2XAJyizPg51GOIeIEyOAg6zGOczeH0AI0P48YB0x51KIEZrU2MsBnaIsJW3btkyDGNg1UJYiTOGxkwOhxmaraXjKi4cgvXUipaZmaxDjtU1Z9XOr1ktvndnz0Ozrri2786wCzOrhj5fW2ry8MztkjKU7lwaU4aQgl73nh/fjs8gayGhBgPee+Tm1qLPmrKCyxE0eX2eNrKmEJZeordJSYW+1po2J2qIk4BpU51+tf1OHVBJwNOZzAMBK/1h6GRBzke2fr0/z/0aADPtjLp7xez/eRZ/I8VqmrvxU3n+/1ZsQ+FhV31S3QCbKLGoU32ziwl8q3yPEUwepFAEA",
"i:Magic beans": "data:image/webp;base64,UklGRk4BAABXRUJQVlA4TEIBAAAvEIAGEE/BIJKkRtQMWQUCcIB/LWiADzoYRJIUB2aXVwMkkYB/NZHxVzFoJEnRzMKhBNZy/r28AJz/CIHHWua6RbmYwASlKm2iAINSGjSEq0ECCwVIACEhAhEITPu8fP/n+3/PczvX5/8+3/9Z4wABgkggQKRjA9Fa0nslAhBk207bPDPbH6Qwl7X/Ddb+UrYQ0X8Fbhs1gbA3vwjJgPAmADnelIoqR5bycmzqMkdSGtu6KhB5PS2u6ZutKZZd0xmMx5mcHxtDpDh3Rsy/CzuvxysipoXVO5m+AGRZwGEhcV6ZfpCtrqzunAr9RisfWP3OO2H6hkWc3+28Cv8hM+jK3jsVNrPPizyeH587H3M07A03bPVF7s+XBVkWs4ubbfZIEzCJvDZpq5tIoiuU+KcA9MPYt3WchJABXddYUwVrsmAN",
"i:Keris partisan": "data:image/webp;base64,UklGRvoAAABXRUJQVlA4TO0AAAAvFQAHEC+hoG0bxrs4xh/d4Chu2zbOJpJ7PbtGn1UTSVJUN7O8GTKwgX89xPMfqnrXze//Y4TR7D0YIgkJq5uzSVCE2VGjAAqiCIgoBUAEQAFQCw0CgINIkhSpj5mZefx7vPuflhDRf4Vt2zYJ2JHxiOgJYRKowBj7BtCr6zymKKDocGyzP+Qw/4915XXU1hprYft1ZAEw/0fX5nEYuK//sc0eWo3gXDKYumsd34rm2ScDb0Wt9TBN1b2NBMExeyBca0fV9gkmtVOCcG8ttzM63E7J7Ox7y+2MKVM71oLbaThDAp1gyZlbBBwRigAA",
"w:Osmumten's_fang": "data:image/webp;base64,UklGRigBAABXRUJQVlA4TBwBAAAvFwAHEIfBKJJsJ1u77wc4csqukIsRCh3xJx2M20hSNN29+9z7MeZxyV5OFwkzSFVkK9Xl8hj4N4D9cxjIAKDzHzA5Fqnvlm0fGDdJSUpSJkWSSJKilPOOJJMiBAAEAUAqAAQiiSRKORngMxm0R75bup97bsnAviddT3FwhRCTRAkfub4ou0G6xhCXc7ja/9QPjh7gMJJs05rn923bxuYf3sfdECL6PwEyIytQxUFaDJCRvDlAluoYOcnayFMbeaA/tJC35h0HRasHCqfSAhkpWshKBZkmHmBqoajOZw7KdmuMQpGoN8colATezZZjtUxrdYdYbPuNrkO8Hs02Cic+3K5LywlAoYjjBYWzIzojx/pxx7PfPJ8PDOJTRg==",
"i:Broken shield": "data:image/webp;base64,UklGRvYCAABXRUJQVlA4TOoCAAAvHUAHEC/kIJJkV3kbiCq+f0E4ybD7EyLcRpIkKd01u3sRSJhw/tuFDtLP9DpuG8mRqtTrzet+d/nHcWm5mZr5J5ikqbZjhnw6n8Z1dvrKca0Oc3FYxXM25uQg0YBr5mlaG0nGgKpIwmNGykHSYZbMFEtaxZK5zBJSWrBEgMcCj5vWQpIZnGpWQEBgSQEBMUlmCg1gBDCIERDAoCFJMUtiELOkADYCS2LQAAYbwd8Tg40ANtgILAFWG2yWzHvAnBFTldvtLd18v3/N0MScoYnfc3O/P6SbJuZEd8yJ7mi6uYO7+0qamHuQRGXP/18TTTTd3JHdpbu5I7tJR9Olm3TXNL9/9/19vD9f0/lyvRwMELVtOyL9a9u2bdu27Wpmq7GN89622vYMvjei/4rctm2UKKPtrb9IGgtGRPSPu8ysnNw8RobuMtJSCOkZmTkFpeyvKSszPa2jZ2iwt7O9NTOvmKXqmpOZ0dU/Ojm/tro4NzPall2kB1PsGpqYX9s+OL26Pj/bmu2O68Dys3oGRuc3do8uOOJJoNvD9R4tLK9vaHRieef40iQQQByPy90JDSx3ZHxqfn3/4k4kMr9/fHFkMp+sqWH549NLa1tHomSC8PnFK6OCSCpY4dTC2taeKMlmzgTzvQSIJs6sCMWS2eWNTciAySxK94AMgARObRktLWPFDogk2R4AyJIFsqixYnkecAKyjUhSgMBbiUj9qKJmZRoeN9kBm0gPeAR4+iZVJ1ZVtzY96fNAtZoUAYBXS6ymcX12PODzulS8AsAL00isumljfiykpMMu/t4BzyxVI7HKht2VyVDQT267+Kbw/KQ61VJ/uDXf90PY45CgfaZDee3p3vJwMBDxOmVJFNTP9LK2+WhjrOOHmNsumXVPtQ8vtqe6EuGoxynpqvPwZn9+qC0Q9rrs7E+JWGPL6dbsgC/gdbFUI1QRO9mc9vrIkMTKGIg2Jj1eMiIRA5Jg625jnYjUH/3rP4IMSQ==",
"i:Ram skull helm": "data:image/webp;base64,UklGRlgCAABXRUJQVlA4TEsCAAAvFwAHEG8DIZIkx5G8449MCARDbzqLhttIkhTpmNTz37TT3gfsrnLUSJIjaW/t9/izWjJnO3L+4zAsv5+X33xlMn/5ARmlISSjELD+MRmSiTRkHckgAxoSMEkGIZkMCTJM8Nc/kAkyYIwFkAlIhCARAJIIIIhCAAiCAaIAAMB/fpBlHK4fZQxNHWMsGWOljHUc/4fzvDovq8u6Oc+r87R63Zvj9HBaFudx9XndFn4+fz/vn/P36bFfzvPq/dzO7xVk27Zt2tGMWRXb5rVta++TfXZsJ6vW/78f1C9E9H8C2DXs2S0AZpyHo/FkOgsXmNw4A05isVgilcmBHNA/tXcaOE6krdm8m6GFnZODQDZvW3Aztryz68uXKo5w+rO05UlV6o18KhrwnqdADtPrp/FaM18BsL66G3cxtRMo51ORMoiAzbCLmd1gJemPlkDMOAfZYWRuP1Q99UaKPTCOayC2YmB04SBc8/jDxS5wDJBD3/ji4Zk/FgwWOgCIiO0G/67tnfg8J6lC57cHsCOGZ5e3jzyhZKnR/fn6fIfTxMzK3lko03y4/fn+/LjUcJhaO/BEcq2HpwfD+NBam7CbP/DGCu2Hh640DENrUykwM3DoiRbaj3dCWk1TKQViTK9480+P97/PUkohhFR2DASSmdw/CGnI5+dnIZVp2hwfeyKJJ8C4kC8vz0Ka2m51/xwA4UKJ19eXZ6EvtQFmBkBEBKXEGwBcXmkQMTMRMTNMJUBEhOtLELuEViBiZtyA3F2CiK0gYtcgYnvi/yR2DQA=",
"i:V's shield": "data:image/webp;base64,UklGRnoCAABXRUJQVlA4TG4CAAAvIIAHEAfCKpJkJ8PcEQ3wi39hWMgZRDCOJDUODEh6ORfnn5Kf98kyahtJUibV0iKY9/InswiWyVXzTzBJU23HYOswn/qxZY6KcSVKBQ1ZQUfUoCE1aIiK32dFIBEDZ/22/9f5gQEJHgRiQIIHIjryD30RGSESiUSBdMmSOUSiAgXapxtWl2o6X1hdqul4YHWpThXCsm7jcjFAsG1bafOrcUE/wSFadzc6/1H1/wfNEO6N6D8Dt20b2VJ7e/7it7vKlvsXwDzwp8O9NwBukFXrzJ9Ph30F7GG+2Z1f3Tysri8vznfbzem/IDtPUhQsrwomKMrl9lj957agTmxTQDMtHnbdIF6lhQGJbKRZ3J/90WmSSpAQABZRUt6dt0Fcaxlq0cg2LW8vJci50okE0haXp+pAXCF2PEOTFgAiY5vLoUwcziwNU1gAktAALqc2qg4HE4de8vrYkCken9m8gdrW7SuTKuhNzISP1xc+muDts4H8jMHYTCoPeqOZQ68hXx6blK8vzw1bf2JuU2WBm3fx9Mp3matV7o/VL1b1DIBjWCQvj8aPJI00yGL5E6gDqPVq4tCKBZvXJ37oRJKWlW9XNuvBrCX59frxqS0aSMvcbjacjGaelM2XEUhSA4tsKrINeyNHCnw3ug0vQ3VgswuPehNHigbQESTngfzFZ27/aDDxhA4JRJJi54tQ1b7FscpaEm5j10SwCgz2N7L1KxaGTebbPS3C/lFvMJm1allXgbBN3D886Y0mjEeccAas8lDYSRZMTwajsEegqldZLOxkC2wA5D6CkHGW/yupAGzWqLO8qhWwhyQA1eoB0CEB",
"i:Mirror shield": "data:image/webp;base64,UklGRrwDAABXRUJQVlA4TK8DAAAvHcAGEMcnO5IkRbI8G45BhdNfPr570/n1dIAcSZIkJaLm2N03QqC/aBhPmAqIjSQpkjJr4e6eyX8z+adr/gkmaartGPjt+9nt5/TDnefXn30f9r1Z926/NvPEujbr3Mwz5rmZR/j9QPmHqqDgAgUqDwQLVAGBUUr4/1WokyBBKFWAkgIQprBcICytrCAoIpQ2BSlOSxsFQoNQhpQTqgxMlRip++9YfQBBZxerw8CIOn+6+vP69WISFlEERQRFDALRqltlOQ96jS3O1GKjDTZjIsoMIogIImJFQAhBaKVqpSjLoQiMVsI4okeMUVhmwUBAQkZBQRFBFaVQrcoimHHYbMBAUAGS0EVDqzYa8qmFogYwGqAqCkIIXbC6VUCohAJUVlGIKGiMoqLqICKIICIqiAhiRfUE1EaBqgFl/7Rq1aoBVXanWgEbARJU3rpT9ipnjYkICL/GXI2J959P9dvXs7RqNViuZyik3bZt7M0Tu0ZSN64b1bZtM7Zt27Zt205t21aar6/y/oR7zo3ovyK3bRs7gEdyK/qJEV5kODjCJxmQlkJEST5PGRlsf9PQS5wlJcTFkOGjLcL2hLfZ6EKRijFCvJ2MdCd8fNafSHPAlVAVcZ7CjJGWevrw82BZV3pwem6wmxI5x0tY7ZfH5C7+xOuxSf/sYz0WzwQQY3j4b+QRpd9/3fnbE1ebZ6d4To5OtRFluPQWDD74QchnJI2BIX7TdayUdYgVq+LEza/k9rXKtkIKYOLuLaeNctqKNnKcwkh3Vwzdo93ZzSQ74SrIn/ekpjiRqq8TZtibV62v7lLa+rj4Xfw4X3MFlIUp2qCwbwMKMqzcAuX3nwwRqCP5PmZeRM90rtPSizgPRBkhCtJlXfB5sIs8HdsUPonKgjYqIMLOXVSEdcxIPe+E6P6Pz0tCAabJ66iirgZFI90DW4Q5UHSj/QO+pjQ5xdHLVFVjE5v6YLxVkA1pyd8vUkkNGaCZ4y3gClmwfsceNcCVogKM0AhLXg5DX/0weWkZFoMzLukv23QYty3Zz9pwQPJPaVUG/K+aHOGJaw3PapK1m09sOSHM9UiSaeSTQw16kQleTpe1gKxYpbXx1HH2hmMkmt4XhDtGWcAcUMMzahcQ558GAR6oBgjrmB1Dg3DRclyDdC8VFGCDa2yts2ZZZ5lZB2wn5NDBY8Isx77kHqdIfydTL+J/lOymIoIcjvL+QmK4eqEBnDwiKiw4mgMAShkAEVFE4On4KICX46ugozgAAA==",
"w:Neitiznot_faceguard": "data:image/webp;base64,UklGRgQCAABXRUJQVlA4TPcBAAAvFAAHEHfjOJIkJ6Jr0D/89xNOTZ1ywnEjSYq0lbX0ZP+93MMquY0kSVKia45HBBX/zcEXUL/pmv91GIY87pvFf9N6mMa7db0a57d5eSiPvxpHgRjlUQzANJ3UOCAAMDAA03iCAQEABAAAAAwUgH8gCgwIBEBAFABACAgEQHngMfoQooQQ5QNEBIQoAKPHPF3s29Pj/9L5e1eP77KysrL1+tft9WNly8rIllFX76ors6yMujJl9fwtU90y6shUR8/femWZ6ujxWabO56NT9/cfYEmSbdrqa9u2bVvPtu331vy/zz773SFE9H8CiA1aJ3JYAyL1NcAdBPGCpYtyoQ4iQiw+5oEfJEimQOLwfrAMPg4kVGEBApYxj9MGIsKx7RfEoaowXrQJEIREcFjDjJB+AlTzcb8DuDEAJDBH0Gk1WE/2CEuCYa9zVEgEnCZErSDWeDLaOywlgy6z2gJiLWfT8e5BIRFwWewSFja3V9PNvVoxFfL4I1IW4Wl3Y2v/5OL24fHpUyZ2JpFsn17ePTy/fP39ibXOJDtXEuGb5CsK1nX94vL79ek+6JZJ3uMDCAi9ZiIeiwasConk2RUTGXZb5UzUpVBJJG/xkci83y4kjVa5RgIAxEa4k03obSYliBeLUSaqt/+A+LFRTIfeQP/F3jlA/weIHwA=",
"i:Zenyte shard": "data:image/webp;base64,UklGRoYCAABXRUJQVlA4THkCAAAvEYAHEA/lNrZtVdn7GZYSUwL9z1CNQ0roB2nCcSNJipRZc8zgv033PkOYilEjSUJqdwEX+HcIr5udf4UAAiAADQfUxXHVCW1OnVIG8CjBHAYYJZRAgAWRP2WCDFxyMSgGB0UI2hQDIpQQoqQh2kpAFIh3odQptAkECTIURUEUBZuAKBDaEMUUxaAgr1+MRbtyjOWNEKiU6XnUAZJQAiJEloWi2OYAyQikdRgQRPhfIn1WEAG5SEBBhL4ZAjI9XLSsAJFFoOV2ixRKQBbh/WXzWK/3SqGkK6+gBCgUSuDPBfwcsCj5kj/rd6mD+yu2l89hjJS2BxZlev3lF683z/cLEmzbNu1oxy7Htm2/csW2jRvb/rq/YjvndPUhXYjo/wSwLvi9gBuMAeG+Pt6AAcRGhQZt+X1wgg5SY6MjRte2A7+6ASpkpcXFjI2OrK4EfnJ1gCr7Or5qfHRmdXHF190RxIycjJTx8dmZmcWFZS9njdvMP83Nc7MzS4vz3i4aN1kdTUKIicnNnS8eGq3ZnS1CWMTE5qHvR4223M7qKWERYuPA7zOIkd+e11k9bbYIsX7g/6Yq7cpvrJ42mevE+kHAq6qsu6CxxmQy1Yu9/cAXVXlPYW3NkcnUMLW3HxjmBYbSX1TxV0p7w/TeflI4iKAMlFY8S2mvrj4OTYx0A0MZKFPJmv/HoQmeIIIy2FvxpHESkuwFYsZg379Hm5Q1x7t36SDVUL+GPN7N+QZiZvzor3y02qT9eDcPpGIM9t8/nF/I49NiEGv8HLy/Pzu/vPoVoMMYVu4fzi5TgkE6jGHl/iz7N4hYH9/LS1JAxEZRmg0iNg4Q8XuJWBcA",
"i:Mahogany plank": "data:image/webp;base64,UklGRsYAAABXRUJQVlA4TLkAAAAvFgAHEK+gRpIMOKnGTSxnKGHU9OEm+BObqKBtGzl39e4/EDf/IWkk+f/dLbuPWqwxUVGBohYtEAUFCADImZQAwLBtG0fn3Pde99/1Suz/CSL6z8ht20gKAnaWY18R/AEQlMEyT4Cw6zKPQw9AMNW1DYi5vBEm2cPMtaxt0rK/awOziLzbir8FN9mqLOm7UsS9/ruDv65a47/OvoeT6vqXZTvMvzqvJ7urz5U6k2QMuM+1UDiUKxzYBgA=",
"i:Pure essence": "data:image/webp;base64,UklGRigCAABXRUJQVlA4TBwCAAAvHQAHEJfiKpIkS7nKvgdgA/8S+cIEg7aNJF08cx+S4w/wJAdtI0mS4tofxvGneNL8t+E4+v1+fu/f5//c5+U6T+cezuuwne2cczj3sJnNbGY7G8JmZgwzsB0yZAAADGQIAUAYiICkAEiISESo/EEFKqECFaEEpRJEpSJIpVDCzMBAgm3taRv9ozbMzMwcsx1mZu9/MZV+KbOEiP4zcNu2UaIigm+PV9iiBr7t/2gA2OwOp8v1/nx9FwBztlhRjqfL7Y+3WAAkzZzOl+vNdrc/nm+PPz4CoDuQVMOazhfL1XqzwwDhVpOVbk4m0xkLeLhqdAZjWdV0w7RQsDlcKHhAsd4eDEdjSRSsdicGqkKt1e31vwSLzfH2YAOS+Wqz3el+C2arw/UBtBK5Sr3RbLU7SPhgstydKRDPlqs1JlyARFEmq8MNCETTpXK5ggKhKMZ8dwEC4VShWOLhZazo0/URCAQSubxIOEayYS33QMAby+a+Sq8/pDXbAAFXJJ3JYphgBpI5ma6AwG8wmaIiCindvmRNZnMgNvgSCYHgvVqdnqQbFhBi0xFnpDMoRNrujhVVR5/wnzsai+MQ71WjYzSW2KQ4/REqeC9GlY7+YMj9Oj+eMCPBnaJER7vTZRPh8AQQSQQ7Wb3R5H5Zto/TG+RPkUOXBSB82QA/Ll8oFqUdR5uAiJZtE4Bft8fj9QfDkVicT8UiaC79KlwLzQY=",
"w:Venator_bow": "data:image/webp;base64,UklGRrQBAABXRUJQVlA4TKgBAAAvHUAHEI/iOLJtJbrvvoc7rC3/cMiAlY67TxqMJEk2NXpaf97/aNjZfHAb27aqXP+uQOT03whUQOzk3/3PfwCwl+2IUjnNoEMU44qgmAcoFQMRTwX+f68CAA9+MPOpRiYmwtXmDVtfXMCDX5j84uhEiizI4hERzOIP4O8HqYq5MAvCwtFGUCgTkhBmyoQoTCkTJcwEmRIRYmRGIpu/dT8KV796sev1NH5Y+RKJYIULDJKCC1l+AOMzYhADF1LtYrYX11dde/dPq/f8UIuv75+a5ubzjV7faOz+Pn7y8ZMt+Th/AYJtW8ebEztpw1qxUdv2m/9sondnENF/RW6jRiBDt1PFK0xKtBXbKC5vz6S4fkghOHzdCSoxAcXzCFPQRUKrj4JqD0F2rdzu4mUUK8XWAC8zOGoLzKbHwhoaLlszwpFYqIvDC9PTzH9o5TuPUzia/wS8Yrmfmfc+RqnwITB+V71OZkr+Cx/aAHjumaJSv9jY3PteBogfJ5LJ9YNqtdrsjlni9G6/WGu2W81WuzOEZc6vbiZvAPi+/v3+8UkZ3d30X0AaexAY",
"w:Emberlight": "data:image/webp;base64,UklGRmoBAABXRUJQVlA4TF0BAAAvHUAGEO/hOJIkJ5roauSPwAf8/2KW1vLOCbaRJDn52t27e4QJqZB/MNJSloZi3LaRI6882H3thf5LukrumfMd5j8jpVXbyay4ms95v6q3ZwUr2IMIK0D7I7MFaMAEQBOATEjSKAQI6N7BhZHD0izQkIiAkgTKGnZAESGKDe1eMWfn+ZjSKig4RMRkx/HY80mBdbnFJ/f7iw1plXX9oumk/idwWNuSIf31GGvbNqs6/7TWVRlE9F+R27aNy+7egn7CADCKhmazCUCV94Eiw9Fcpd8fzF7kU7cXT1lpojVm1im+QKxzemMpPB3jYlXzqnOOC2UNvkZxkVhaT4CvYZwnJpIu+BpElQLRZiHmB6Xidv0KhDy/UMsvAE8CROR0CtUGHFc2bXZru12qe67ny1wvZ6s1cB1xNQEkM9YKxkhlM8nEfQ/Ies6ybCB9Oywh3hqD1CPIa/4QMlYAowEYAA==",
"i:Crystal shard": "data:image/webp;base64,UklGRmoAAABXRUJQVlA4TF0AAAAvBgADED+gqG0jNtebAO674Z2itm3gWM9vsQzOFLVtxAbbWwDuO/Hd/AcAAN+dRPl/scQS3gBFjSQps6vg+L53UsgI+9dAHiL6H4KAZAip6mO4bfuID+0TnoF4AgAA",
"i:Pyre logs": "data:image/webp;base64,UklGRqQBAABXRUJQVlA4TJcBAAAvH0AGEA+hKJKkBm7DCwcYw78AeGdsKG4bKVoxM7v7pwvKonY64HVLUSRJTd8R3hhI/p3xwwHzH8libV+p+A9K5B0DeQNCh2ggIMACBKwAxrr+5RzO4R3O4VzmfPo4Wp8CBQAQckkAgRRIBgiybadtfklMlcPoav+7lAzdwXsR/Z+Atqv0bX/B17fSRnaTb6W9g5HrKllrY6AnN4jR6ucbP9r6EEkGbpDjYcoJMZCRAEB68yFr6syMFHsAGQneKLmumMmS0zADIJI3ct0wlTxmH52Wa9uyNsVglWBB0LEW5mEM3hqtLp8yEAfMZC25T8E7QwsHDytokPNEhoopJ2hDC+cZGJkyg3fS5PR+3gOnZAE4eAbGhAwgdVf8zt3xFIaRCXmcOKh/r0dgPRzTMC+Xhenv/QjHmZzy6kJidJjfz1C7soJ9dEauxLG+nrfjgCOSRHJGfcu1QY4HhPOIGSCRYvDSX9kA6WeShWRGil4AXIetJyl15oTCGLwA175tlDpPJXsBriTbnlJzFFxJtr0FINn+kyT2BAA=",
"i:Vorkath's head": "data:image/webp;base64,UklGRigDAABXRUJQVlA4TBsDAAAvGoAHECcFOZIkV1Vvz0ODQ1iMVZzhrsVU84URbiRJcpTpXjQ2/38YPpbWcrogRJIsK5rX/bgxhVF0oQADN7tvque/CqrxuL0JESKJgBAQIhJAkJZEKghEEIQICEEigEYCQCqUEqK7pRBCKZ1GEIIgFaKkoBQIKkQBiBICIEoAhCgBokBAiAIQBRAgCsT/64Io+u/Np1uz6cZl9uf5/vn0QgYCAtVCBlVLBhXoQqBqZFA1MuwcZZkmZomHnKZBx+b8cnu+ifJJo3Fl6KC7EdD/Xp9/3W1Z0O6ss7zzr3t5Zfl8/50vd7fNw359UZ5qWI2pLJMn2yabZWWzrYZZMtmGrGyWWFYWDyvJkJTMFksss8RDLLFkSMoyJCUZElsssWRISjIk5cmWsh32Vx349WSQaNu2sTcntl3Gtm3brtvYyU31x7Zt3Cf97pcvj7BPRP8nQGqJXx8Z9GrwySRhBHq+2YYQBAXMvXON+ZaQwsIt2ZhzEgmNlUO4McvgEtJYs/8n4EXwto3ohpAMW/aOpzgCIBnMjEBzh9hvCnv4RhYFxB0czhCyIBlu1i6pPxQOzHxzfHVxergXkEWAp5m9e96z4v4h5J3X3fXFyeHp5eZskauNnXtU97CGcefrdnF7fXmeeHxy5uLIDm5ROT9JKI7Pri9vrs4vD48Orm6uL88jsrpIsNTi5vrq4uxof+/o5uJ0e2O1sPMXCakFKqqO94CdL9jaXF2aMxEgFAh86x+2zby53vN1Zd4ETJFglgqvN1kJm1hbWWqo2l5bmjeNTpFUAl6peQkb60druysbB9vRyX8nSLAGPq7vs/ISOGV5dR1rG9vBocXfSUiFkwc+xOR3ZTR3cAwvLvyfHp/US/RLSkjPrC4Y6mtqaawJSpkem9BLA+I+Z9cP8kBtW/PqnOnPyLheJiHlqaeXe9DYsbayMPvv9+gEKRhAZQ/3Dzz19jStLi/Mmf4SBGsQ1h3fq0Vdw/rqcnlZKQlmqfLvC+tLSW5vXVtdJq1gqQvvvI+ZeFxmXiShlC842l5fWV5amJ8jwdIo9AVL40JfGgUA",
"w:Soulreaper_axe": "data:image/webp;base64,UklGRmIBAABXRUJQVlA4TFYBAAAvHYAHEL/Btm0kR3vavXtvwu/g++/qw8veTx2sIkl2cjd35Mwn/p1gBgl5YRhJkpI/fdwhAdInMSLwvZr/MKPbttvbUZeJWRaAmQtEAP9ayoUpaQgRzmpBrvMhgRSe+3H+LX2/X+G7L59gnTcES648GKHautG2rVIWRjtJQYL/C1IYupoHA4EzTwUMGDBgIHCSYJEK2DIN6n54XjgO9wsAMZJt09Z8+9nW4X34/iv/1B7+2RlE9H8CdBZA5cm79w8oJqr9YZso54LLpUCEHEKIlGAyYuGrhnOFpvOqxnLhQvL8h+PYg9Vy4av4H7784TNtZpVbrxZ+m/4jTtevABeqf52lj0RKxYZtgFhKdNrj0QgVBxgaSGI4xkJMa1iIJ6OHazAQ98M2BuL23kTcPoOBeHndYPHmmhaCjonoDrAQoxEYiMlojYEIrW8MxM/vIxZ/dzcWAgQ=",
"i:Raw swordfish": "data:image/webp;base64,UklGRvwBAABXRUJQVlA4TO8BAAAvH8AGEPfiMLJtpeHci0MLkQ7TcKpwv1gTjiNJkprtGm4v8ADPcJu/bmnV7TiSJEeZrjl9+IAT2IXfvLXsnn+CSZpqO6ZoejyOdvtJux3U84xq1TRRtXIaiSaaCtBcgDY2M/A48jAQ2N41uDAQAADKYYAAAEgCAAhBTQgAQUgBEIQgCCCxChJLJJFEKhZQKUGJSCKJQd8/pkQSSXz739QiiTimRBJJJDE50iwuiU0psU2xKRHb9/Nxvi7+/effv2KbbJPt/7fJf9Xz5vN9u9+uTucZIEaybdqa9f1s+9u2bds7/zj+vzgZRPR/Aiwo5pgsbsinkAuKmW9Hua8f/g+HQjoei0Yj/b3dXYRB6e3l9e3t/ePj87MPhVGv1arVSqXeHHxK9hCMWrMzNDo+OT07Pdp6jqMg1Fqd4Ym51fXN1fmpkcbLAIHag8Njs4vLq+uba3MTw7V35I/20MjY9NzC3sra+ub20vhQJUGA4dHxyenZnR2Are2N2cHnCODFyNjZ6fHRzDiSBLAyVi3n03hdnJ+dHB8dIpmZSfzuHgCSx/kfkOx/9o+RJPM4PT0FSeZ1eoXMm7OzcySZT26RD84vLpDMN4/IPLm4vESygMjP1RWSBZZ5cn2NZOFzc4tkLu6QzCH3SObyAcmcIpljmWMA",
"i:Tortoise shell": "data:image/webp;base64,UklGRqQBAABXRUJQVlA4TJgBAAAvHMAFEOfBoJEkRbMk4+7fvz2mmbXBqI0kR9UT/gtl+fO6fD1i3LaNJNnJlLDv7b+++0pm/gPouldjLQJYJwdelgA5BEBLAmRK0JkSoCxBZ0jQFRJ0WgFGiJKIUEAZCnjKByJCAaZ5mIdFiStUh+iBsfmn3MfLphHATW6cIk+/m1wI4CZP23nCPxHoK/Tv/5rBYRtJijTPzMzMzJx/XL/bu/8h9ET0X5Hbto1sZ/XYX3x8EtDnPwlTmmBM/xsky4ym1DjyexDmVTXHDDj0Y5AiquBaxZcy6HLVYj6bjkfDDErATRV0uqw2j/frGTcOqjipg46H5WhzNtzjUXWbNED79Ww62TRuhiSebFqg4Wg8ny1WzfLrybtz8jOZG6pZ29yTdKwA7o6NerVczGsy7tBVa8vugGQ0lWA0jMDwZbtHcrTEIpSPDLowjLY7oFRQgxokQNeKVAA12BjIrva03WzUWfvCAqwQdM+iDYMiNg79nv5oGfV9eF8VMY32WRhwoZCwYtOcBHwhAxSS0FjyXP0HCshz/eeJ/ok=",
"i:Toy ship": "data:image/webp;base64,UklGRtwCAABXRUJQVlA4TNACAAAvF4AHEC8EN5JsV9XOHLQGE4v8Y8NWX5yThoNIkqSou5ofDXjAvyIMcP/NuI0kSVK6amaxAQ0X8N8kRKR/Zv4j4uO8OVKWc1sOF4upLKejosWoRVqNpQZUWkU1tAoqMqUig6IYGRUykNL7w24s6/lwQBEiA9H/oLXCCFAJEUAgEAE+iqlVgyQAIsBW0bWmRtdaL4cA8FaIntfT1Opav++/W9+hBoGAEQZqCHjFgAFIFYQ44kBCCxUSGGiNhxS6xMKBIkb+iIGFpRD/jWN6wF+M1uhP9D+w/utnerVfXvfL32fdjysMhfQxvdJjFPkXLA2ItCZ/4UeKlgZqAhw/72GQIABw2jYXMrvMzO14hcC4zOR5DIaMDWNIx5h/Tz43X7iL6L8Ct22UjI/hF3UiIkBSbyzQ3NrR1WRAw+VgY3N7b9+y2zpbmk1dg7TZcRSEjut9q9aOPn+FDGFzPT9Zj/lfjao+QyYVj9AxPHI/OmFAUQqo1sh3gigm+4W1z3vbcFzN7IaRtXd9jVeWaREwITsuecSRfWt7bfn1+lIfIOKIg6SLgwfW9sbLnVd5CRL2LZsXo2TRx7G1d3t3FfLJGLCZzxiazXH0JOBndw62AL0cRHzJ1BRZsuhuTG+f3jjEDwoOX5ZKpi6FwcPYfv70/s30Uu89Ko4akkcfXOf7uzf3bMD09nQXRwypRibRr58/Pj1KB6LiiCn3dHd2tLf9/fP7SyH1kxlYEACZ3XPizF2dHflUU2WmtUWhq0bXeZqfbdWVQg696IXieGtLkzlmXLty9tyspsr5LGTqcHFhZrSluck0dDZY11QREZXi1IjA0DViJkUWEbFwanIYRVUjVZGlQg5TPDE+lKApKrHEhXwWU54eFYioMIssx8yQEZyeHB1MoiozNsIfeXJiRKDjYUjwB8B/BvqTKAAkmWM+pl9EGc0lopQRZQgo1VJvKJmGLQQ=",
"i:Saradomin cape": "data:image/webp;base64,UklGRhQBAABXRUJQVlA4TAcBAAAvFkAHEK+gqG0kZ/YKj+P/O3zTaCiMJBnauyMf+Zd4hPAzFEKS5FzyOIxTesN3S7PzH5B/pbEtUIHKVYIScvl19MPvM+A5zOcH9y1IQJAiRgIUEGvbbdtA3anu3n9WggfgCP8JEf1n4LZtIweCum++4pOWedUAf/+SyPly/zKl+bYJ+0lj22kUF6YML4eMHYABswrGfCDL6HxyZtG2C6Ekps5dnxydzSloqd0TI6SGJwHtvYMsm9x75iXyGdjmjaU6t8RWSVXOYZG1lKog6T/X5q3R9QPe95Kz7oJo5n1/1u3VHRp/YoP766mH0v8BrPG8X9P/ocqQ7o8t/y8LA10HUgXm/aGKKAA=",
"i:Dragon bones": "data:image/webp;base64,UklGRtwBAABXRUJQVlA4TM8BAAAvHwAGELfitm0kSY6uWLPW3uefo0aSHDk4GXX+5Qic47aRHDm3Yp3375v/uM7hOv3//+732c/P7/ezy5ydnMvJNttss8tshG1mjBnYZciQAYBzPSFDuG8XwiACkgIgISIRobLLEFGBSqhARShBqQRRqQhSKZTQCVSUSkGKTpLKvZPt5Hk9AYJtW8ebd/pq247zK7bt1POfy48mM4jo/wSIP8h6+aizpkkXWAMVxyk0xsCKyIRunkJGutz9wPc/t0cnZzePr1E7V5/8/H227CcIJHg/vsWsTCnrGPfjqk0gUQW++vnoW8wywy8Xg1ICDSR8zEbjhtMBjJcb+vnIB4HoNCqFYimDgnF8wjD7hqqI4Bbh9T0UMbMV+JiN+52GYZioiPCxXMxneI4HnUa1mEtZyWgoFAqFQYSOZ72UdZKR16fb68vz06ODvZ3d/cPjZxMRssb74+XhgXvf3RkRUFWEyPPN7vGRG0gXm/0p6i8ivNxt7Z/iVlXylfZwjgTlYXMH1FNEKNV7kw88PQRQVfGn1hrOv38/J90aHqKqEphmt92s5Z1EGPX4P1Un/vZ0d3G8uszrw9nB9u7B6pJXZxsAurLzvQ3ULasGVGWtqireAA==",
"w:Dual_macuahuitl": "data:image/webp;base64,UklGRjICAABXRUJQVlA4TCUCAAAvGsAGEJ/CNpIkJ3tz4gEXj/xt8iIArFdpMG7byNHC9uV8JVz/XaRm7p89gNtIkhRpqvuYTzv/TXjDUF2a/1Dis2wq76BbqBNZB4nS2/irbypUWSgoE2XBZVQmBkmcolKcQRKlh9zMKORKbnKe1RpQBxnqQLvjb0Y1XewophvDx9kOnFJ5D0nlhiRzg+YAlMjNCQggUIBAAEBxAAIAGgCAARBAIACAGAAAkEXnakfv8dKvakW1HPpbbIcZxXL4zwQSZNtWFWd3eJ92w/0r7q4Pj3ty5z+ZLzCEiP5PgATjl+vibjO5AlfBOxeLq0UbH/4wXOdc1Ku58lGtVkc9CLm7PRd1Nm8ggud5x+yoUydA4JzQuWHc57rH3VYXmkG4diKReOshItyei1oXOrEAPOdLQusOiOAeD1rn+0rF8LnOJ63flVLgHQ+JRG5kGAbic+x0MvGmFHjOIaH16zgeRwKxzPVyoQxwDwmtF21AAsEyV/PuzQdgv3t/GyiFBOLapqlLbcA97ra6bBhIIK59NnVlGIvhnkzTLI/jSMjXb6e9Lg9iOJ8t0yy3QcJhtVyOBgq2m9Wyr1QEfv34Pp0Mugib2XJsGEgov3//3G4mIHzUs8kwjkQE9g8TRDiuxoBEJ/GAiPD+9PPf/4teEBHen/j5F4lO6hkR3p4R/lyUeEJ4fbpHBLnk/RHoN5ArMmtx0uPmNdhMumz0tHaVxbgP0zFyTUAE5IoA",
"w:Imbued_zamorak_cape": "data:image/webp;base64,UklGRvoAAABXRUJQVlA4TO0AAAAvG4AGEK+gsG3bFjO7VdtGUnSAl/xL6ZiiFbdt4zDtyvP2H/bmP1T0vr/oS99LEBoCrQYACYC9Lf/TWms9W45kcNhIkqO8f96bW8g/Vu74XTLoieg/I7dtI6lgl7l2+olPdFSKD9ir+G6Y1mi8bej0qgh9NfptXPZhrCJf0bBOx9kGWDIY1TW1i68cCcwLKyQCyFaVO5cBD9JjcANR9yXJ5ldujcAgLazi5imuXAJL2yp5pKLbEuKZKJVHQYB0Y7dMjumloi+E3HuYyhUkcK9v/gF5dfsh+cREKZR4SROXYr+mACaIvwVm/nomEQIA",
"i:Frozen key": "data:image/webp;base64,UklGRhICAABXRUJQVlA4TAUCAAAvFcAFEJ/kIJIkSamcXV6vGEUJFn5sOGgjyZHKc/eZ4wN/Ao8hL8RIkiQ1lRP8fmIuhmAA6NfMf5Tn49neD663mzFO54u9HaxtwN6PZljbwd4PAGaGMIwBMDMGAWYGhAEpDIoZMDMIGIqBoSAFCUpQICkUOJ4y62ofDmYGCMMMhVIERfxnMUBRWhQkS6OJBSRKSP5lSouQNVEktWooSa0aiUKKpIZWUGoFpUhqiaRQPr18vr/+/3//1vP95fX693g+3R8Pt/sdhDXA2sbaj9Y+ZgZAQaDvwdrZ5xSk2OsKELZtO9ZKfjJne2tGrrkZNS/b9ux3trfvF6O3Ivqvtm0bRoaROiVfEBgBUZKgDEpySwMfSrCkY0sHqKgHeu07S0woiszisq8XDaCy+SKe3QUh4K1e9fqjMffaNBfw0egJJ+NJ87yIBbi44gzF0plUYGNKAAgTtz2RxH42nXIsTvCgMC7bIsnc0UE+9f/5dcGBgrgZjCb3jg/z6fu78zEeG2hxzhiIJl9fnh5vH67PrsY5DKCi3hqQvr0+X950tTWZ9JM8JiDQ6AzWj/f33+/TbpL6GrGAxoxB8ffzczLYR6dSBAiBdlapkEulwxjEgAgY1arw1FaVAyIIAI1KIaPT3txYV11BOysCIMPIUH+PpLOVCgXHRgAFACVU+AIEdCGaCIwQfpcAAA==",
"i:Steel gauntlets": "data:image/webp;base64,UklGRqgBAABXRUJQVlA4TJwBAAAvHoAGEL/BoG0bQRf3nsfxp/kkGLVtJDi4cXf/B+UYtW0kOHhx53Dc6+b/DA3nPM7p+z/v+23n3rn3bLPNNtthYJsNZgO2U8AGAAAjwi8RRiRQEIBCJAWByh9UvveqGBxGkqwqt+9/3PnOF9zd849NHxnsRfR/AsQqSPknTrcHSGvYbI/Xu15gbb3ZHs56grG1XG22e9UdbC2Wq/Vqs1aFpdmcOl2vlgvCznQyHg25mBNGrQzzLB3ofDaFEYso0iSOyHwCYwNFGgevHMPIW/Cr0Gv3PZJ+9g68P/FZ0Eaj0+2p9qM3mK23O+4PyvVimkLAdpMdstt/wSAfz7lYrnVcpLHmEIN6U1uqnTdBkhWjyWw+Tf1sBhoVVGr1hmrrTTeIk7QYTYrQ12IBIyQqVa2x3oIQzZ5PRlkRh76XjN6VWK5oFUaFaHXItpcmUeCF6QRCEm+NColanayxE0eBx7iYQUiat3xFiS7Jdqh+P0hHC8iveOu0fPa9OIfRX6ivcJp9rxekMGIZTqPT68NYI5x6qwsj9kFS/0FVVf4I",
"w:Barrows_gloves": "data:image/webp;base64,UklGRogBAABXRUJQVlA4THsBAAAvHAAHED/BuG0bycGJz7xndhW3bRtHA9nOMUBfRdu2bSBZ7dz/P+02/3GK/3t24xzylZYcJbao0JKGigxq6JEEBkZ83f/txZnu0QkEACeyskmnkwEEA4BkAQAMAMRGkhRJuTizPbzP/H/Y/ru4NO9BRP8nQNfR/6SjHspQC6UFg0IFBAaYGtxIBdcwNfiW0FdQ2jH0pKmXrkqeorHRGtNWmUN0Png3NlUeSowheKmjzCnG4MW0NWBOKcZKjKbklKKfTLcBKKx4yTnnFMT0DQvs0GINiznHUnKKzg7dAsYOZ4YeVAHmuSQ/mRGUki1RAAy6hMvP19vz49MzOXonMiEyoWv30/fXx8vzC2UxWXHesXX5+f76fH2lrIiI4G3L2mnxTik5x+CdiPN+RNdZLzmnFIN3zjmP7uV8OuWcUwwheOdA913+fnLOMXjnnEMPcj3/fqecgpPJAkful9NPSjkFL9YYwz7ldjn9QkkxOAE9yu2CKqtakRv6n+hRAA==",
"w:Piety": "data:image/webp;base64,UklGRsoAAABXRUJQVlA4TL0AAAAvHUADEEdApgEhhP4x9DAlzC2Mgkg2qPdrKZFaMohADyIBCHPc90JVDXBCmf8AAERv9Wahz7FEHXmD29a22+ZxAz5YlDQAod4jmHiA6vQHcOzzrz07OURE/ycArAMia0SrExarw5JI0mgkuaTlJOmyWJokdWlJ7p57Oxd3X1K0kzRfOH2kzgKW5J6zSnFfEhDtqE955FkHCwCWp89Z5eNDQpX+mh8fjUsj2tNF+WChwpJII5eEZrR2aIFtAAAA",
"i:Quest point cape": "data:image/webp;base64,UklGRtoBAABXRUJQVlA4TM4BAAAvEMAHEHfCNrZtG2/v836kIpkm9N+BKowmhBThNpIkRbqqPmZ49l8np96Elz7CVSTZrlLTLxE+UQA2kIBqhCQZGeafbICisPqjFD0uB+Xxtf/2tnnn3R9q99fZSgatWqz9RoKSjJJRQi1HiqIDAVEURdHoQMAogEZRAAEDaBTIdwBRfquBKBCIooFANEDCaGaQBMEESIBEnu/Z6C7uz8n1vzufR4AY27aq5uTGBXf47oK7E5dvt/96+Ly0ENH/CeB/gpkBETyAcXuFSyjcgRjXAM6AOkDEjJv7BwAoSiAiZmbIz6VWs9HWQZwLVypVW7US6NJkoNTU6iOIc3H6m9hlrVEQOP4ep7opixx+9uu5K4nsv3fLqS32tZ2PzZ7I7nM9HRpC249VGsWpyOY9jZIkLjzh0luUJFkWd0F5x02UZFmcdgTWaRzHcbmdB/e0nKRxnJZrF8LXxTiw1XblWQMzw1zNF6PAVtrVZxnEDGs9nw08S+/WX3o59mY+CV3LkFsvnRxnOx8FrqmrnULLBDPc2XTgO6auSoWGBmJ4s3H/TJEKdfnMn436vm1oilSodi0wFtNh6OV021UQMWajvmcbnm2oEoiYGaJEfE6izAw=",
"w:Morytania_legs_4": "data:image/webp;base64,UklGRqgBAABXRUJQVlA4TJwBAAAvDUAHEA/CKJIkRb3de8zk38WZOQv3ZCYTDBpJUjQ3c8/s39irYKY9hm0jKdJnnpn6r+07YP690/wnECy6EbyxKEkOkCM9ILXHoYOZwCPG7PjMZTj/T1KVrI+RAiSsdyT5pRAJUiSRQEISElLIOJCQQAoJEk4UoUNUlkiRJG87JNreLPvsNm940QyTMzjn+zmDucwDDpL4aaZbAqc5/QswgucC++EzgFjbttLozosbDl+wH+LuGbfXf1d8eojo/wQwM4OZGWzHAgAIFpAhIioJlk1uiEhYcJlXy3lBSlpOpiKjSZBlXQpJFEehZWkSqTMlxRCM82IqY5GlQvbBuM6NiqNSJ0kMxs98KSIvlWXog/E7L0Xk5XORuAPg37JOk9j5Av6rIvbdVES+8w38VQvPG6WJ9NpghllFI0dL5b7UZut4jKzULpgZlfHHeGrh1Ri3sINPIXq2j7cW8B5MGkwL9yzt2nYbB/cs92rY7qXTeZRmbDsWIzyL3LEdlIvXae43aB+YFqIhDQFTgOs4ZDFgyqY8AcoGBsAMMDMD",
"w:Fremennik_sea_boots_4": "data:image/webp;base64,UklGRtoBAABXRUJQVlA4TM0BAAAvG4AGEJ+BtJGkHLuXoOnfUOijaEJB2zZSLymB40/j0L1SFElSU8we6Y9/N4i6ADX/mbRnHmnZbrDopwN8ydKWZGlLsrUPSDK1j8pXAwBRUQBUAGrWAEABAgAoQBhYAAAAtOauK7e8H+amfDc7zAmAINtW2+YpxJExhkh01Gt6D/vfnJDGS4jo/wTEw0C8OeAVbgRYfSvAO6OV4kgA2AMer9frVUuTANraIoV5nu/S4oSIwWrlJFJPT+vUbyQF4J3VSmqOxNvr8zJ2tf8UBI/Xy+VyPp/PgmAz9i/L0Pjym67LfJd8KHPELcYmGFmKX/LytE59E+z9J0NMo6+sKth/9v76vIyNL7++yYH31mvJsmzsn+eukuInR9xbujpoRjKMbTCyYH/ZkTY4U55IBvS105KRA6iCVSU/EQKMXR30EUyV85LneZ4DfRO8zEmWYYPXrnJackopBdoqmCI/EcTES1c7rRilFGh9sIrv4eN5Uya6Nlgl6IG3oa2cLjmlmKeuspLvYXzuG2+k4IyuU4LR/IS4GYa2ckoWgmN5SgiaIyb6vvFWy7IA5nVsgxGMIqaxHzEuQ+Ol4GzvKIa5t1oWHPEW/RSclgXiTZGO+wA=",
"w:Ardougne_cloak_4": "data:image/webp;base64,UklGRpwBAABXRUJQVlA4TJABAAAvHQAHEJfBNgDbNIqs4oRr//+PWXmDcRtJUmamehdC4IXIPzx+e7UYRLLV5v/PQRIHVUD1LyoG6Mz8B0LP36mQJ0GCOoiRgLFKGBYCLFFcR8hJvYRdfbuzG7v7duXnQsACcAiQIA41aSNKOEyHoKniXcW/s3w6u/NpsodjC6YHHOJIk+P/Te8n8NQX0WfdLQwQY9tWWj00Hizu7vKl/+Ygk/foYJ+I/htI22Z7HOwm/h1rQDXKz/ZiavjbLZ4j54Pf4/x5ubsdhP7PYXrRDeOiEfp673ejoUZ940av3eGsXbdnHOBHet9v18PpbEPFCz0fAGPVghBoeAHI/FulaobEUiWyBFIpoRmHUYiDVJok0AmjoGQLaVN6LBOkdlCJvwWaUkfNrJKINOKrMdBUiRKkWWrj8QE+yGLmAVkioc1oWDgIpayUN5fjIjf/XzMLQeugoqTNwFh3xFqBUE5Cu3BYSylWMJU8UnvYrOPSqjJMHXYIHxR406GM24ZXqozcSCxXgaaq8x1QgyRmGtd7SxwI",
"w:Desert_amulet_4": "data:image/webp;base64,UklGRi4BAABXRUJQVlA4TCEBAAAvE8AGEG/BqI0kR96cF8fx/x+zOx5sJMlKxTPcMkJS7n81vivbSJIawenzCQGTDMg/JPViq+Y/qPoZ0/bitqaZkJAEEglJJBaRvV8HGRSIIWcpIPM8/OAFuwECsgwMMGxkwAmZhAwpktQCEOfi+fz3IYD7ZcJnXj5wP3zgfuQ+AIJs22mb+/XDzFTmht7+9yfpK0uI6P8EqAqoGTODGFiRCFaHEpiZAZaTYTmSyAyE5SgnM6OAykRQHSopokpqSI9LTekxCdw95o6E+4AaQ0eS8EGfEoMhKjLo98joBwS9LhK9PigIHeiColxG4/FodLsR4P57nk4nl+v1SuD96+d/dj6v1ijIx+f332K+RGHeXk677aZBvD4d9qiV5yNqB9UBAA==",
"w:Explorer's_ring_4": "data:image/webp;base64,UklGRpICAABXRUJQVlA4TIYCAAAvHkAHEF/jOLYVOrlcSHbZ238xjjU5Av6KcNw2kiN1q9ab9wZ+KV4G9zNV47htJEeaKfXap89iE9v0zdlqzP82UPV172qymnopO+bWMQeqR/Vq+qvpjxpIkA8B1SlCCPLRtnNp7ehEhxRSgbq07VxaqSAiSCElIimIpEK0iKREICKSEoEtgYj8COzqL4iu7u+XcdrYxia2tontSG2bWP8+bl0IRJ7ft3Ga8ddO69Tj7/EcKiOOghj/EWcBQIAAKAAAIAD4FMTwF7GXra4JAJANpgbHD4ivEyDYtm1GemXb+qiwrLZtm0Fb8x9A8JOeQUT/Fbhto2TrMcMn/v5n4H48q9XAbd9oIlmnEgcu2nr9gWCyUkOZQtEBAK9pwUTWUlIqswHwePzBaDJbMUq2NhRFKRUlYKbOzkWB53a2N9cV0zQWRip2cfXa6wrCmqJYpZV4G+AJpa5v9bfPnmGrNq2VBJuClebdg/ZxcjSZTMb9ZVMmXRt50nh+Oz0+3N0HmJ0MltY0JpBAHOJOjg4A4O8PZibDnqk10RY3mg08WQSwH96ou2QiWeMsFRCdsO4Fht3OioFshfAY9diXCp32yhoDTsK443Tn7ZYsG7IgDDCSnRD7kjS0IQ4xEhyDnkjGNuQRQTywFW51MZ3YaE0IEpPA0m86U1R+pm10pihuhDyM8/bFU5mn9+NjG93pd+3lJuSxJgAisfS9enTEeGPHxx/q43XI6/UCgDcZSd1qX4fMTR4Zfn8RyvmNglyNCPrngcMRHRx/KHeXBFX9WVJr4A9TbN89/nxu1GuVqpGinOj8q2Dv+JsSgpGREibzrj7dnMDzHMcJ4zkAt991YXZqNOuUcvydzqk/",
"w:Varrock_armour_4": "data:image/webp;base64,UklGRpQBAABXRUJQVlA4TIgBAAAvHQAFED+hoG0baUv2QTj+VI8EgjZSm4S7ByZhCtq2kXO3pHso3Pxn1BNV3/96Rk9UohKVAaqE6msAQCoFQAXQyAZAAQIAFCAaCWYHYO/cO9ll70CCbbtpJOkXBGxZkjnUNLj/NRYuIaL/E0CPAdAtANDr4HPG7VTHAa8Am4Z0miX10mYB8BQ+l6NEOzvJzW17klLxFPKxhzxMmvyWsgWHZ7DV6Pddq2PdUklTcMMF94AcTHzfqgTPZiWPOl3OI25QW4rKrh89K2tMRUfzwzgGEKFpVAveL3WtJceUNF6Nh2EcPQhtVdUQwtrKPzNVjelqPE3jIBEEoCTTYUm9/P766bH5a1qXVgEQEWGtbkZt/Y8E5qzis4aSQHfx87kvKO2vLb8/dzYGfn3v/ZGwm4H/vYrwLJkBDd49+liyniFZNHY36Rn7sRR7lEwCYLlYcoF5BKIGflRVQGiWShVx0d8I6EHLAQRtqdfEoZ2AaPERASDComnpZn2oIAD0IpJpUS+BGfROPElPAg==",
"w:Kandarin_headgear_4": "data:image/webp;base64,UklGRpgCAABXRUJQVlA4TIsCAAAvF0AHEH/jNpIkRaqpvrtn8t+ud4CkV5nRCMeRJDnKdHWj9ZvASDzXGuYctm3kSLvybLq7z1/G9/D9F3T5ZjH/20DFi93XfXIzobqNzagCyZpcqGZfQZIRE5Jpn+4/R83EyE6EKhpMWWT3+LtunL2GosklllhiIxCJJYYgFkFsShDEEBEIYogoFBD8iKjoLyhFIgqJtKOkTba6L87PxfW12N6KZ3c3fZUgMtSiQJASdtfdq92zO9otxz844RDQjkXHuCIZhskQSMIlAAHhFCCABDzeCwbH7/T8n2jH0LGFyRDYP/WPf/1pZZCubXvaNiozc2uH0SyyVeZ23DFTYUw6/7/J3BzC+0X0fwJsXkY9RszQE8RJcY71AA950ljuAR6ch9xbmWC3wf0755yoMDnG8uHe3cdKEFXGJwdZvvOLbS6IGuVx9LMcuHi0pSNJ5FWL4xM58ARb4P7LV6/fNmvuBLEuAKTa0tGLN+/e/zptVDZWwQALnWZmc0s8//n7z6ePH86a1XLR3Vhn4EIqjeMfX2+ury4/35w0auWiwyyBC6kMHX25fPb02/fA9+rV0gqzROAiJaJs22gR+B7atWVmOxERTQNGi6Fhoma99q8L+BYwPUWZiAeGRqd17M11E8H+ztIabSehU1gyInDnOxBIxPsHleoe95xCKQ0KpdUukQpa/OCwInXLyWRcqtScVWYJiYr81uqGW0z75gE0Wl5xpSPSu3Gw4e6JLBErQMurFrosp2YvcbWShifxMvlw/oJZImA724ujMIDvoU1Rc47BdmKbUsGTeHGhRU3jFZj9L/a2MiWXFhdmGyZoMJsTe9vZWocJm5VcBGxni7MzJmSAvSWAmREG21OA8gIA",
"w:Karamja_gloves_4": "data:image/webp;base64,UklGRpYBAABXRUJQVlA4TIoBAAAvHcAGEGehqG0jaSbp/m7+cJcE47ZtJCcntOc3swfjtm0kR2doz7G7353/rDXUmt//m+czdqWVVroh0jLxTQGECQMwAUz1AAwIAAwIhgb4CGayBQCABNm200b6LxyxLDRzw8zsf4MhzQ4i+j8B9AgiUHlY4IJigABOIJTBGWfgCDCUueMvwxkOVIYDDlecS9V1naJjxzLAn6HOKalTETigbeqc7KVMfUfXjH2ytyKEPKzL1CfLC/3rtvU/EH6XFJzV8oBXIAB4FnMTnFWCMzwBJKzidzwJqU7BKMFBRATU2Xmr7gCIiBCc966yxoAIzTwFZ2NuHTvjIfrKWGM0QFjmaYzexRgB0EMKzmqppBD43uZxSDF47yvxLEdfGSWklOJnW4Y2PsmgZym4y1UpJaXc16lNznkA9KzOMeur1kopKbelz94A9BpY+8Zd1POtzUEJiVeEfelyUEIIocQyDV3j9Vvf29AmZ05ccobn9C6+1r6OleLsfgcVxD522WsFgIpi77OvNKg0ntKn",
"w:Rada's_blessing_4": "data:image/webp;base64,UklGRnwBAABXRUJQVlA4TG8BAAAvGsAGEOfBIJKkODAD5BET07HJjwkGkSTFgRkgj5j4VxBVd1sM2kZypMvMVTbPn8zz2KL5zzDG7/uApGUqRw0AoqIAqADU4gRAAQIAKECYiABwQFQAaRlA7X0fgNj9HGqK61rue8vb/v/XK7WUXqF1GGkjpVbo3UbKSOkpo4sCYiTbpq1rm8/+tp1/XFd19s9gr3Mi+s/AbSNFGV7eg0/8jUUDEwWA4YBopqGDCFzHtgyQgB+w59pggkL6YSQDz6USJ0oGPijakyJRkaJ0oydXWd9A0kQWJRe5xCBClUVVW+bvzyBiLSqLmQijR30TYVhfnx9KMcUYX68vz6YhdVDc28uTZSpj2A8ie3951Cyuhv3SRKhPYFiNqkcNokYwM5oZ2lFDRtivbueL+dBQFhqE2s6XKzU01FWhiWhmi9Vm3TfMzo7iMLBb1NcPJ0kYM1+u27vODr2RuLy62Te0r3dxur27b6l/w/bi/B//0CRjAA==",
"i:Falador shield 4": "data:image/webp;base64,UklGRtoBAABXRUJQVlA4TM0BAAAvH8AHEKfBNpIkJ38zj9YZkL9HZnga4mAUSVIkumqe4AX/KpADe7KNJMlJ3cw/WkZA/skQCh7Wi5r/SC2u89G+i6nfcg000SSXciUqlUoTEEClACkAmkQAUAAAAACIIAAAMIxdBBAAgAgIgqDa1ufZv/+t9l39b5f+ok71v83xhOW8vqcxQKxtW2n0IsgX+J5k3N2t/9oGPtbBfRH9Z+C2kaJWPmb4xN9k6W9h6YyW5pRWC3OyMHTpK1rk4kRjhSWOd5F6NJuQ+0QAToCZALWPh7Oj0AqaoxZgZoR9tIpWmOW3bbTiKukZrnowfWS5MzTp+qhmYSKCd1aKMhCAUTdHVS1S5t0IFK0FBwIGbjuceecWoubSeNME7yhz30/HZ7y8vvNHwzVvmNmyouzw9NCRKbwio5k3zFuDllaZx0z0mW/Nasxf5+miEmqXgncdfE0CPeyr+ifHH59fSk4A3aWyNp23fvyJTNuMvDe6DgVzvsy0jRJTQOeu0NwzQM6PAp3YQqt/lg1aLaeBjlyhmC1n446bADr1hQRE33Vv8pOii1BIgZor5o7NvriJxELUzFsAQ1PZhe2wZtZfRWcnR/sUPKKbB6Cxzv0nVyOdAwA=",
"i:Western banner 4": "data:image/webp;base64,UklGRmgCAABXRUJQVlA4TFwCAAAvHAAHEAfjNrZtVdlf0AIYMvrvyD3SyO2cgzThuJEkRWrYY/9du/d5wHxdWW4kSXKU25k9NB4+P+djmNhai+nq+W8D0U5Pe6/5i01IsNf8CMQmRJLj5UiSPBYMYjOILZiNGAaxGRiL8QcGxmIYBLNh5LrbKisUFYoM2/OLQEAsx/uHQSSNuvGUvktkcjEw6O6XqkzDy4n0F9spNspM8xhgsw3+wFBhH8pYIRuyIQPZlIeO/VrVHRWojgp0V1VgPUenwfuvd9yRRBJJ+I+qTlWn6//qraIRjWzOBwaJ1ranbfN14Ha8MnPtcFLmcMYrjBeW7v8yJCu38H0R/Z8AGwiJlCRqYoot8O4BVtzAJOyw3r57PO/CWKzRBIHssHbD392es+yDQ36//9G6vmqd9YpVZ8GDWVrx/hHe00LRN+ubg8Gp/0QFMpLzbgxnHgbHlVSn2oMVt2mssAAjJCn5AqvswQhrnkXnJPFEec6kLHmWaKyQMK4wIvOFl755z7IjJIwrL15X8q+qvtkRQ44Txqxwukr2+rB8O4CxWPEImYQxPbc9GIs9Z9UnZJIoJqske4TlprOWImQSxuVnT6amox4MVsawXA9hwrLynKmyB84PYbAR9vxpOZcvVNkF3/+fIJthJCmXL7DaxZu/MNgMK0vK5VkoVsEDGmwFXGQzUUnSsXQiYXtEbgeVopIuLulfH5A7YdIFj+qND18+gkv/wo6zpQvxsFmrgzSY/QPuhlwekz8/N1H7+u0BljTYCxH56xNacA0tif00gYYgWzCuJOEgQKREwlDpMAGpVCgF",
"i:Wilderness sword 4": "data:image/webp;base64,UklGRl4BAABXRUJQVlA4TFEBAAAvHIAHEGfBKJIkKRVTvbEKwAAKUItKvvdlg21t25TeuucikstVoP+WaOA3wyiSJEWxvcx77ID9q7onc8x/EOTUW70IW14MqUFo8SMWhCEk+cTU9ykxVboIJZRQwpSoEgglQAQl6tqn933+93v/130e73utazaPyXedsWkxs8waCK0WEIVABAQIMAeIjSQpkvKuF2due4+ZHw/Gf/8eazyI6D8Dt40U7XqZDj+RgKRHBoNhBu63gGXwyY+AKtSkxEHWYIkjpuN02JBUddmByUW72W9BrLFbry4jP0voDvhs2xWuTQbDJ6uucq3LLOHj51t09Bfkj9cs8V58QRXntzr6OcOn51U/vtS62bsHx3RTDw3oiE21RPrqmC2+9E0PNApihEkfi3BVzrAfZpP+RfquCLMwBdRvDkITMFO/x6/QZP1B4+kMPU0AM9nPSXr83ZMAAA==",
"w:Fire_cape": "data:image/webp;base64,UklGRvABAABXRUJQVlA4TOQBAAAvG0AHEMfBuG0bSZp4ZvY+itn+y9qXg7ShoG0jx3c/YD2C5w9mM24jSVENzzwv/zgZ5z8gv9nWsVgzdY76G1QnuEJUKx8KDCt0ogMCCQMPhoS68Af75fzg4KXePqi//kWPQoMhvQ6/er+RQgRcgqFHEnQQwHUoL0mNCiqYoNLm/6sESLBtW22ba2b7SzIzidqoD35Ab/5DawRDiOj/BFi7gMHaRqeDDloCOjB00Aaw6hcwQxtY9LLo8oKhgybAnYYjoiJEM6x58RJml31rpwHw559Go3Q2/xkL3aUW7vrxJRpJcDp7rwdYTeS5F/83KGJ5X1KvsJrwXmW9pjUPJVPKbnWghdvkrl+Wi4RXAW1g1ViI97NeGl2ykktmhVUCngLJZTikQmaSMWdVoPQh62IZCP/Emehj42C/I0y9/yrIjcrn7GfMkkteARVfRql/+CiLTxPxst/BKsrtQ7dDcasglvc4//LRqEaRdqPy8JI7DyVV1fwN+x0UyqIbv64fAQkvI90c9nWmofCSPC1ECmINI1g1MA3CGY8j1XzjOBOqYygl7k94IZLTOk4JVitIxJ3O3st+GzBJg2Uiqar/1Gg8CAGrVzJHod4v5yO/YE1ByQ/JczuerGDN8T8xA9YyNIC1D1hz",
"w:Eclipse_atlatl": "data:image/webp;base64,UklGRooBAABXRUJQVlA4TH4BAAAvHUAHEA/CIJIkJ/wGchSAfxeIwcRH0MG4bSNHC9vjufSN9VyvV9QVkgPYRpLkZH5eY5F/hHh4+qDmP7qSXv1qiM6urEoqpEIuQEkFmZHZVE9Utm+f9n/aH3QmgxuXStC7byJC/QMv5BJ+/cobyvu4F1wz/mcxpPqUUyEOFGxRAGUDFImpK0CAUIgSgEAQokEIBCgAAIAEhEJOgXjWU7l//4d47ABBtm3T0f6K2x3btp2c+c8qeO/PIKL/EyDLKFQCwiAaD4NYIhrKdywSAl9pkHU+MyhEMkgAdhg3Eatp544NJi0kNpc2ssisjSR2Vx5NWHfRw+ZGEAQBJj0kAatGNJkAvc8ASRxn2RKADBmih0OjgMxZoCe7TNECI/QIBZCF3BN+y8giaSSJvzoyBn7yD/xnimb4wbiPADIFZIrnB3MHzttrI4tM8fzUJuY4nDf1WtUIz09t53EHTpsKyMhP7ZYuSKyRMf7HaOM5yJKY7TYeekQ2RluQffYoVBQm",
"w:Ornate_rejuvenation_pool_icon": "data:image/webp;base64,UklGRoICAABXRUJQVlA4THYCAAAvHYAGEG/jIJIkRfrOZ2b/2tAC/9w9mGAb27aNd/Z5yGQ60H9BepD+78FtJEmSUlVzv4SOAXiE/36wRMx/HTrN6+Vlv77xRk/Pw7DRRxeN/kN/2q36o+uBdPuAEAwOgnQZHAhBQhAE4ZCQPxCJA1GQkEgIEgRRkCBKSCSOlqCuEtT1Buqy6Xr0PKKQQiiRKNDFXzG6DtAbwGDM5nHYfipogiZoPlT+muD1oAkqaIIKmiwVNIUKKqhCE9yO5XmhCu/C80bV8n7xLjwO3A5U4bp/GGBJkm3aWs82Dq+P/Wzbtu03/+9zPYNeEf1X2LZtUznd21/8l4YA/FcIAcgkDbuyIcJZfQOaWtDYUF/7WbZCZwU9aEW+UssfVDoO4uB8FOmRypaNsQpo5Drm15KihbNGZubmJuZ61DE//JUpFrcLKw2oB66e28pOXN7f29o4ODw9v7y+ve8pvynNzi/MzUxFVi6lCFShC3ZG6q3CJ1pfTOK/cmhtMVOFv5heXdRrKmkQANHFCpZsyQXEUkMEIANwyk7OLS/Yyp/mdnT29X8UDNGpwsyWruVGrMnxaaU/oblif3d7J9D1Szj1fGbHMo2RYeTSSUXSXKGvu3OQmX8IJz7zkevYPDIzNTE6HAWmKwz09QgAvgtScMi+5xydnJ1fXt3cPTxK4mC/COCLcBwwH0ShZ4/Hvb5rm3pOlSVBZOZPwnGIwBiOAs+xLdMAoGXTSVXulmR+JxwPDY+Mjk2MDoWB77mObbGh5bLIIM1vhJ3No6FY4xNRiMBnDy50LcdZ3D690D9hd/Mw7izoKUTVNb64LfKJsLt1oJ6U4lg4vyhpMpWnqAY=",
"w:Bow_of_faerdhinen_(c)": "data:image/webp;base64,UklGRh4BAABXRUJQVlA4TBEBAAAvGsAGEG/BIJIkJzP7EQH4RDA+MuhgE9m2k/9u+JGaFqFYwg4aMECVGUSS1GiGKACHmEdC/DD/QfKyZBhFUWqUgjolEFEQAwTgV0dG/KRCAQgACcAgAQApgDhQ8BfAD5RQaiAkkRJkaM6VVevRGHq36Xte13Ud57Lvw7Z2cBhJsqrMN9xhcXfd/PPDjiKBiP5PgG0cT8YPlBE3V4MwNXBc5RfVPyn9A2iaEMMOFTiYw76AILNVbQgxRhoMBrz8yqg9a/UGw/FoxHer1aR3AQl/D0ddoN+PMO3y+U4XBz1u1zbESFJDImIymUxOo9kgwjx3OouQZ1ZSCoQYpCyr8/IbG71vEgBsNsv5fJ3zjbHNawMA",
"w:Toxic_blowpipe": "data:image/webp;base64,UklGRuoBAABXRUJQVlA4TN4BAAAvHMAGEB8DKbZtV9G66RGHTMED/hWhIHQ/fDiMJLdtlgAci7D7b0sVOGeDjiPZVpX/jnzBd2RA/vk4EeiO/8+t+Q/au6OTnWV0NFgGo7d2vSHNFms2rEmzKSnUpMnFBk9bfPxti5/y+r0866SLFrvVwdXKIislUaHSFDrqVUCCQqlZbMghLVFpEhSY4+hxeFBv3yxmiJ57xwD/mRm6mPHrokMvKP5hFzr8Q872CjpIkCDfngFCBFWAfUeaVU9alQkwSIAgQVIiTQ0kRI1iOXufHixfu8P7a79/AEG2bdPRjr7x0rZt2zbitHHnP4rU++/PIKL/EyCJEfPADWAGvm+vwArAAPfn15fZdt/N5fMk4uTn799XKnSsHCJCgrPTXy9WRWXnM4iwiw5wdhotKFXsKyDC9p4OpVKp9LWklIrDIA87u/s6ApvrawtKxWFPGMVqe+/gCJ3NdcudV3HY3amKzfrWxuGx1pPluSoe7erob3trVEtPj/d3aFi+68S8VJofn++18uvDHYhG4LkOz6Wzk4MLWoom9uriNEJLSYrtuzZiGNt3JxHD2L47hRjG9penEXMrM73GsLzZAcSY51iIaSx3IpeCOzmMmMabGcmlMDc2hJibGB5MYxwkRSRN",
"w:Abyssal_whip": "data:image/webp;base64,UklGRhwBAABXRUJQVlA4TBABAAAvGQAHEG+gqG0jpuvG9/hTPSBKG0mB7gOFI/TfJ0pt2zaMW8qY/2/NMP8BAMB3Bwv/b2e5TSVuc0BliiiiCKDGtu26ObeDe56y2D3ICec6FCpwRBL6FjTKEUrIokbiTp9qVIK7+aGGiP5PAACQJMqd0vWQtEJIWi+yYQOAb0nk+mueCrdKAPN/GfCWJQPpLDkzUDJXgs/boKQGQuazlkvSiHHTWo0tCo/7HLU+9guJX5oMWpEQoiF0NrRIeGtF8piethGy/CRSaHpmBd+o2AFcCXmJAb48MJeUCAD5zEDSUPSvLurmV1bHN03CrQz5njhpVPietBxbGULSZ7vCGXrPWAb4apENrQI+J1Gjj9pWAA==",
"w:Bandos_chestplate": "data:image/webp;base64,UklGRt4BAABXRUJQVlA4TNEBAAAvE8AGEGfCNpIkJ3sKrfOPgPDA409Y5OA4kiSpqTm5+YH/RmAcSDMbjiPbVqLDM1yW5J8KKRAIK5v5Mv8EkzTVdgxontdGgUTL0glAKh4CM7QMA3bjngzaYQATBsqNgTT1f3ElKshED9yUqKITZEJMHABdeBf+SxJ4/WRVbWQvYFXiDVbFqi6/jUuALIbpIapKZqzKQmkojMu47sjEPAdNRyru5xCV+ZdM4OmkfX/eSdbJP3wvjhuWAATZttM2L2iOTKoqU5nbcFJmhrf/BVn2dAkR/Z8AEnU2AiCJoWP1OzDBHXRBwg48xzIhDkcuSCKJROCBJMI0jmOD3SLeSGO3RtiRCBwQ2WaajkCDb0fC6wBbWRqDZvi2//sLfGUp2IyH9dcfvr5/DlvdLgAC8+MGAFjNQRKLMxP29maT51fUV6cAQOzv7c6mk/HL8/PF+OX90/dfgaLItVIySSIRBJ7j+B8mreT9ncmyLKAs8lwrKZMTUx9EVRa5VkomRwfLZbvHJ5lEl1eXnmP1QGxXRZ5rJa+jSASe06/tVGVRu0pMHZCoilwr9XR9/iYCz2vItVby6T6JRBC0UVJKeRMJ0VRqZUha5aqdZdCd9qgR/0K0J0gA",
"w:Twisted_bow": "data:image/webp;base64,UklGRngBAABXRUJQVlA4TGsBAAAvHEAHEM/BNpIkJ/zu3j2WVvnnBjb2S9Jg2LZtJNd2M0Dv23+uG+BuhiQFmESSJKn6mRi6S0/W+ZeyYP5jgK7XEeeyGOYhl1yKgkwuKqigwoCuGBXdQZoBVUYFGQ6AlgEqQHPgjwINDM0yD8imGNu65NrPK8byWPfzCUPCMMq+9/f+T0o831M36kYttI3aT9mohdIojdIAxEaSFEm5cMzMzHd9zzBf/pv20vR6ENH/CVCBIHegUscJkvqI3Im/UB2QJD6IpIZAnrzCYIV8eTP2w50T7wbH6WqLBx8Gk9NhuvTg0xDnKwMPvgxJkLdRNN+GhKAxjePHkLhQHq1RLL+G4FArjUCxBENkea/bbaJYgiGSNMsBxRIMiXQNiicYksiQI8GQEFMPgiF4UE9eiCIYYnGn1yuVowiGGN+obABFvQDc0nSA4nmHVqdfrjSmLs807w7nve4IxZMkjTX/ymMGyJ0RKpBGSgECFQgA",
"w:Zombie_axe": "data:image/webp;base64,UklGRkABAABXRUJQVlA4TDMBAAAvEcAGEL/BKpJkJ7wNpD/8G6RQ8OJig20kSU6OnUX6RED+geFpfV/FuG0bSY6VwXzTf2/bxX1l5z+2iM9YjnpCCJvBHuQkJzUJ2NFODgkgcAhBgENgSEaMAAJkBJDRoAJkEMgKMqjcw61U5Z0XK389b/N7zdJWfr7pAELBYCtIXS5/afN9pUg/bsmWbMmW/9OvDxxGkm1a8/zet23b2PxTezgpRPR/AlQYmRlShHS3V4T1eNpZrACyWPdHg3ZvOhkM5qQ49AaDTr096HTz9oMheM16rd3L2Y0QYUi53unPSG0niAhR785Qmhn4MaI1Q9ksiRNggPJxE9htN4XCEgKUj5tUUHHCErK8qhb+j6vpdUKW28XC74aK838fTd/nyfS5n03vE7LEDQtRAxXHcQOLABkBAA==",
"w:Noxious_halberd": "data:image/webp;base64,UklGRjQBAABXRUJQVlA4TCcBAAAvGwAHEJ/BNpIkJ1e/e/eP8jQmxEfweK/jYBtJkpOVCJ8gyD8zHpejGLZt4yhn6+573X+VX+gH6P/A/Icgvc+ZXOiTNVuwNUmQdIlJahAQOg4MWDACQ9Br84sI/D59XvEPee3+9/V6MbW2tBNS+BRTaudqEGLKCIPkeVarR9+9mWTICUlgQwwWJ7MN3KDNtGChNTiMJNu09tnGt22d/HP7PptBRP8VuW3buOy+rU+ICIQoKAkAuoC2Dvp+YXUBQJPRsK1qx3ZdXwGTUdiuI8vXNdNx2LYILOg2Zm0bovS0WYQu0DhK8ycIIksJq+5L0IV2sHxzusqzhwjqyGBu7ZRBCMeUcuDsE06HsqPy2FLunJtJucaUS045byl1BOiz8RyLgB73BUUAAA==",
"w:Scythe_of_vitur": "data:image/webp;base64,UklGRgoBAABXRUJQVlA4TP0AAAAvHYAGEEehoJGkBq7QPGAelR0dbCNJcvI/uy9diUn+qRANFhZViiNJSlhDciB30tTH/EcI2O/JDtlkUzaIZKOEkpQrSmghpBxEADmFswEComSAnAIAIEARAtT6UNoAEQBEAjSe5f/F/b75bufa8gg4jGxbaQ7uxAWH+O2/xNh/HUT0fwL0nY9yCzRN04YhLqBpu67r+8h3QdON07wsyyX2HNC0w8DHLPiPcwvonWsawm+cT+g7tyTw+e2IfoUi/E3od3JkySrEgILIQoSvJxZREFuIPI8wEGxqDCS2RgcbscZmbyNKbHY2osSmRcKdOMADdyJNyjsGdZUiQ0ACAA==",
"w:Helm_of_neitiznot": "data:image/webp;base64,UklGRuIBAABXRUJQVlA4TNYBAAAvEkAHEAfjOpLdtgEOoHKwe3D/jfkzJzy14bhtJEfqVvfs7rnnpXH5x3Rf76qGYds2jmDffa/7j/Jr9ZKz5z8s8Hxe9aPRlkpQQAskFyJadMiRWdSyg0UrKkSTzVZUYvmIymw2uq2w2Qkol8p6mgBkVyjqlwZFAEDzaUQCUFtqQJ5AEQBJ0ZknAAE5ANBGhSQqoYggB/ql0briCUBZiS0bAAeyCeh63R22x+Mlm2Sy/H5y2Mr2/wXJyiaJbJKVRZKySFYySUpWEtn+KiT5fYq/7PsJt9vt8w6Xy2LYJ4AYybZpaz3btm0b37b9V/5hHMQQ0f8JoAjqgiIq0EADkrFWT0AdVKMyAol2RasFkrgF1Wj2QeK03oJGvSzcvw5VOLoDSTymQdVFVfJc03l4BYmjTEfnCSRxHh7ovEhusiAhEscJyRMIdGqFbBK4AoUHYNzv1grZhAVPsjvMppOTejGXjBpeZNeL+ezguFHKJ6P2NwmxXMz2h/ViLhlzfeg1SvlU3P+p2G7W+8Oz68f3798/xW6zOjw7v7x//fr5V7gd5sNrAIgYDQqvw3oNkggaQYXTeiUxGVQ+p+1CYtRx20DBBCqCbpAk7HYdr8wDqkKgJKBBUA4qAQ==",
"w:Fighter_torso": "data:image/webp;base64,UklGRmoBAABXRUJQVlA4TF0BAAAvG0AFEFeBIJJtsPdHGv0LEgJB27ZN7U7hHEHbtk29zsh8/nPds27v/85OYzqVN0WEigKJGNEACQaQwMAXtgEPAJjFIDEA2LZtCO89Je4JUnLa/z/04AtARP8nQHyF38XPQLTkBfNytd4QEQF9A9ru9sctM++IeMtHXi+B6A0Ox9P5Eh+XI58+02G/XS9BEFyut/uDqtVqHJ48PB93vl5Oh93bc6BRquatUXLQiscnDc/H7fKmtLHOt0jW6NFZUuNgtBoHEOB8iInzxNE7lsE7q2UM3hoFlAthbRNhjoFU4hisqlhSDECccsHaZsacWBfKyRv4KAg+l7lhMbYyYzQgfoeGOUXtc2IOY1d9PaTS1pByHkTX5Au/ZiLyrg/bjEGyIu1sX6mzVMY6H6zpyzilnApWZXQfloYlV25Su76poTU65YI+9f3NuUTTeJpL7fv/D6NVjZmnVxfBz+IrAA==",
"w:Oathplate_chest": "data:image/webp;base64,UklGRgACAABXRUJQVlA4TPQBAAAvHcAFEOfBqI0kR1Pde/l1/IkdgUMxAQfDtm0c3Vm5773sv8avVnIB47aRhOxk9g740X9pfGnjZjX/EUnf+7W65tYUcFfsW3RFAXVF3qIvAssQL8bH3m7LALZo0x0dMT7qH8/6wMyCTCzDYEQyDAYIRpAZAZEMREACEgsgAmQcw0I2Iatp3/PJ75iIrqM9/uEXNcZj326AINt22ua/kKJIckhgTpmZSftfV62vwg4i+s/AbSNFXuY9eEWMFP8VSP4xEv0rktfEdSq7QB4Sk2d7lWaXKUZSKa1nMyLSPzwINUEZDzi9MMbMtQFqSzH36ExwQLddhbAsCgN0YULE08PtlXIlsL/eOlesFh6w1nkQd31xWlbALqxruxLCAmVT2Qk78/7m8uz4oAE6Y8yHEKIE9vqmcqBId3dX5yeHex3e3rQ274MVcHS437eLweHh/l7fNfXLqx58SSGmBfhVKEaio8ODg/6b1gAUgOl4eXl2enqWLQQAMgwAiOkYALJlIZknSnGjHz0FYEOBk5BiTG8vQMHZAC/JG60TKadjIgdIbrPFZpSkqKSYjoi2wIhSOlsBm8UgRYboeQUsPQ3a3n/aDVFgkXt5Dp+VCyn29qM0gyFmIvXuo/as2VaoKUYWE5FUaC3TAG2GDTBAX1P+H//+P/MDIg==",
"w:Torva_platebody": "data:image/webp;base64,UklGRuYBAABXRUJQVlA4TNoBAAAvHEAFELehoG0baUv38tc4Ho8j4aCNJEe6c/flyJ/MQXhEL7Fx20bSRPIc9cwe/6/2k1vMf9pQ91pmXXqacu6yXTSiEXMQREPRVyXwQJEIUASoQgEgAgAQEaAAgAMAAAQRATkPOQcj1LhfE9dW76vuw6fB6H0f+/8gQbbttJFef8m2LH1xmBl7GLT/tRl6CxH9n4DSBUoX3dIFyjByha4kIkK3JgxgrurJtFUNdwTRctPUhB5snF2ulGOtvG2FEGK+urPvwcH9OR+Mso51y1JKKTaLafurQmf69/f5tlo4a1gnKYWQq5BnP34SSoHfrzfrtfDOGr0RQkhBy6TZBRSsvWNn2kvwzt7/TZ2siCy3dSNQ4Nw8B279NcbH4znzVa1okoKzjUDB+3l3Rnn37fN1O24ms4WgHNxuu0EpBdacjfLeff98/t+umrqifDwohdKZpODsJOc8ScGxVrXw3rPuYNrhSYopBsda1RIxBGvGmJxC8JZN21SESYqeB/L1uE0x+N3uNE+VIODzGWynwFnWwH6z2uyUiloSEL0bYTQKnO3Vqu7hPt+BtczGqIqIgOCt6SnoOmfZmLWqBBEKAJSR8N6yWexTJaX4QPkqwnqx3BJZNhrl6xhbhgE=",
"w:Slayer_helmet_(i)": "data:image/webp;base64,UklGRuoCAABXRUJQVlA4TN4CAAAvFEAHEA/lOpJsVdkz996H25dD/hGRit89SBKOG0lSpKockO7P5L9fZ8VitcM2khSpu+6ZIQDKP6UPA3fveuZ/FSTfPXfaWNl+b0ob/JU+KCAapKWySs/Eief299yazfugMJAW2KQA2qAA2gxGATTAAFAADTDAADwYWZOecOK9dzqlO5zITKQGDPBYxAmpAbz27vB7ggEAAAAQqAsNEWDIggHAkAUjMFnwQJYQwGTBkAUjbP8nSxhhgMmCICQEIchkQRASMlkqAyEhyAIWgiwIQrAFQCYLMlkCqwwCJG+ucKJnkhVOyQonMqVXZIoVPmMuGeZSG3OBhdH6XO1zNwm20mbGkuv/pR8TVzglU5xwIqtkwglXOMVnZBUnMvHcGle5XK/GlxWDBNm2TdtZwbP9bdu2bduK+c2Y3/bp6rsvP01YJ6L/EyD+EeJ/4oSChBIUBXEOChzQC8dHh/uFEoK4VsEHcX56Ul5KCFypNDhUIq4ua6orCV6qNNqbKygQbG5sqCMG1Nrbawif6GBba0fdkPrq+hykj75eDsmOusnzixPYJJXGRqbmZ4a6eo5PdoIDIbwR1fPszftX8xMD/Ye7WiWwpHt07u3LhenhlmG9LsgL62dVncOzz1+/+7Aw3DJuD9RDYG/nvKJ9cHx67gXnpgdbMgK1dvDpk3iD7O4fnpyelP3d7S2BOoKpW+srDjt7+iXbW1ukfKKCQMrW6uLvgKCQMN1jKeUj+ntcYPLO2tIv/8Dg0DAZThkSFODnhsDfjeWfWQFBIaFhMkIGBwb4+0Fgf3vlY5Y9MDgkLDwiMtTf7/MPCGh3NxcdObKirKSiNiMz2P0dgkjTGTJy82R+fW1TZnJEwDe9lzMxOi+/gEWyOEVGhn75o/UypsdFZzNH5soUGRH81e6CIEEmxJIxjE6REfefDGYvkkhKJBOYmRJxd6+3+iAU7SlWUGfzpYxkC6iheChMpOphhCAECQ==",
"w:Salve_amulet(ei)": "data:image/webp;base64,UklGRsIBAABXRUJQVlA4TLYBAAAvGgAGENfiuJEkRTpmZvDfuNP9aLky3XDcSJIi9eLB6/z3kRmqMx3Xti1DeikYSsJQ/mtJxYzq691z5j961W7zo6KBUCFUKlEIVYh0qBAilQoRQhQihABVf78QChWgTQkhQClAbf4QCpAiiQgRhSTSRdT8/0RdikoAQIBoqACCLgWAogEAAD7XS/cvXf6K51ubv+Lx0vx+0lG8Xor7y/t4utx2w5rt19WgJqLnfjOozmpcDA9vw6k33c5efQDESLZNW/NsW9+2bfvfc7//yj+SqxNCRP8nQMEEKyLA7ORYr9HqHFwBhGBrfXluatip5YvlerO9cXAN4GF5Y2V+ot+u5GKJdK5QqjbGFzYOr5GYPlslfDJbKNVWHhCDi3MUHqC7+Ya4ukXRGV0gBnf3VmaeETNPyMYGEmtvdk49x8giJ6+eGxscviCJJQvsPyNP9ZhAP9h5RD6JxYvPz09j3t+RBJt7D8ifytrv55cx5h3B+s4BKCgz9vfjMbC6uXeEQhIvf34Z7//69sEJCk3ez2X36BRFSH19GeO6DifnKCrf367rOg6XyMb3t+MgZOfDQVY9DrIMIJs=",
"w:Bonecrusher": "data:image/webp;base64,UklGRqYBAABXRUJQVlA4TJkBAAAvHEAFEG/CoG0jSbPtzL4kjj+ZY/PfdWgwbiTJyd3M7hngx5v8YyEb72GXYSRbTeC9T8bQgGP/LdlGjp/5Dwv2NsxcRS/RSEl2q+9XLQtSUIECBFGAQgRALLuc3Krrj1bbc/EGV7U/VSUDOQAqEIxQAqCoiAiuRAJJvXoAAJCwEAwXQgQAAKMkZ2XPk0PQqKNVe6FRFW/Wzj4ejuPxTgt58z4vuZL90huZ+k3J1P995I3s930fmXq/j0zJlexneYIIoV4vGSkMEGzbOt7EdtrYNmvFxvyn49zO4N6I/ity27axmaLH9YujJANJweV+twnD+PM7OmxCBnj+Rm6XrAYiMyLnDrvXI7eADT+/x1MnHfJ55bYhRmMX6aSfN0jyjqt63C765Dkht09B46Ojk+Tb92T5vlrz2WwC7vX6Ndd0VIlGYhYzkI95lOwVWsmIEkCm8zSbZItJKLNFOlXrkhklwSV1llNAAjKeNs5R7iwOfCFZa/RVZjWnOEKsqSgN8ySqWFLnLAtFJFnvDF+yIElnGuhf2pIEu64AAA==",
"w:Dragon_hunter_lance": "data:image/webp;base64,UklGRlABAABXRUJQVlA4TEMBAAAvGwAHEK/BKJIkRbPdvXuM/vWQmnsynwk2bhs52pFnU7XV/u26+3+Z8x0Yto2k6HZm7pmp/2a+hG+E+TX/acE2vdK0mlzkoiQQyIWin04EnIAiQgAo8skDBkDIocJ21/+JcsC7V7UMgZAlziEvz+TIKBQBkNQQMJIYBgZAALTjAAG6YzSeExuc6/ss52Xeb9M0O74fIEaybdqaa/vex2/bf+Wf3H9v/Qwi+j8B+kfkhw9snO+Rb25cwLr7MbH5fDj5QmaWKUJm1qsWWYHVKkVW9t1qqUIPdw/PY1cjL/ePT5c7E9NQpQE6nD/Hvi0SdDjXT68vbVM/d032iw7n+epimNZ3dXlz9oGO+YZuyYu6CEFHI5HleRUjL3me5++2LMuyNxNlHgOyclpEyM3tFrmZY2SGNEJmkqpAZmIiZCamQHaE7AA=",
"i:Amulet of fury": "data:image/webp;base64,UklGRiwBAABXRUJQVlA4TCABAAAvEgAHEP+AIJJt/P/uv48M+ncRRAqKsJEkqQ17u4d3Of//GhG5SpmaSJKiZZ+I1wH+RaACI+Qk8x8Ryn228M87xresUtmjFDKzCwhJSiIzKNBkAglYkqAASVIpZATs3uu0IwSu8N/zfgDEtpEcSbqpc+Nn98z7v84/zeudTSGi/xNgPoBNAzmXCBO03seytHwFj5pyHY+v+6jpAl7Gfa69xDMOcvm4L+2AjKUgc/l8RvSWtoxxQWb060w5Ou2yxZqQjHs9TPSIzLgVtNWuzpqQuazl4CzXiZHQWz9P9IjMjHqaqMi5pYmC7J1xxqHkrUfBjRF5xnr5+3n9Xi5Itsn3KPH/jGRz4YVkczUEZDtKQLtCQLYL7QkhINsJaJdJslk=",
"w:Berserker_ring_(i)": "data:image/webp;base64,UklGRrYEAABXRUJQVlA4TKoEAAAvHEAHEE2QTdqmSNotEf0PUsjKwxYK2jZyogNw/GHu8Y+ETNomTMH8K5yEnQKCEkX/gyO+YQYoOTMCAYpB0cjZtu2YnPcbz7d2bNtOOtu2bVZ2mzaVbdu2bTvLT4Ng3tm/cMdO3thJZ3wxG0mSJCmSpJ6Vs8x7HPr/uxavw5jpcmRtW/bkup/P454v44ZTu1T0rISKvXjFUDJUlLCITCrc3Z1P3u99BARF/o82AQQh3IQGoMLJx2eolMfdf37QZMxLNgO/0SOY9hiN30Ebo9QJRC6YCoABPc4uanB9Xpz3N5S82ScWgPq4+0dxiyiVkLuSABIn1PVICwxo/eOy2lc3ocL/+4gSP4Jsq1Ll6jAaBhklEpGTua8XvjZRYmW/3FH/7pZIPvjn6j9eweQwrqd5aAQ0kUhmyGgQTBmjIlekyCWxEAMJBG7BcUHUfqQwrv7jOa4H7D2dtO9s2v7Tljm9bWeXhM1po37sAXWKkgwSIxELJzCS6OvUdU/NcYBrBly37DkrcS1wzXHNEJmEEQ0Ej0SvVVIp/V6XRZhfPHuiEIk8uSFybmq7z8F10mUiB+t8Q567lslo4rZOAX3oiiIcLZl7osBLKe7ek9c5L8+5rPhDaCXlr7vSSxEAkEmKqY7GrOh1hNFQIjK8usG//8t3of/DskKXp2X5fVshszTEr7no+Y4AJLizrmOOJGDMwdQ1uBfh6Fi4Gz5T3GRWPtVWHr/Y4PZtH7LTjJgtpebuyeTeajMipxAoyLVnpNklBkBlM7cTC7cY9yIsEkbGnYzSE1PFb39mL3wCb4PFPcaVs4KdsxH/FoISBDU6kSDJ6BA4ky3dkUhcY3QQVhFhwsk48BVjjLmJqPsNN9EWR3kJbMxZGxEs8W4uOIF3v4hAigADALaycAO5IpCRJwNAXzElpX9FirxmFu20w5OzEhtnB28twRJLl/kEfiRyBQ62cLrtZBJKxs0IgHUhWpDMW2Zuv2UeIiu5byM++SekuQh5YFlr+8wJzox8xjEAYAB6ff7CWlg57e24g10QT6dI3oLjKtk1VyFMzavGR8pfDmcSBDC3XQgc+OB+N8ZVokjfUinMQ5Q1e1LkveS+SeaHNgyD4+PPy47HnNCLu76qt59QQVXZKBUNx4t4YiYEqAbQRQxk5ZwCpy0VhTFxPMcDzVDouZjvnjsSOENw527aYNHPq3xhZmj6mHjzsaOHOzKkwxfHVAo08GarZWu7jAt4jpZAI3jAeyGgWPO8obFVjMZFdMxjQ2STZTtbo3m8jFLmIOKWZXuTV3Ih7bWwJlgQ5d1bRm7/4xou5mmi9y95b5i32/Kwj76iY4510T4zaK4ytriNc0bE/BcodeIoBDJ+Hx4zboeAFDQcx/gveG1nqGR9+8RRtaNdZBGJIgrBYWCFVYXnkGAIhMBIlJOvOGKHba+LNIUOtCTp+MVQc2yJHozQMxGcFAVriQLWwiNyYiBaGni+rWN0hTZQNZzHbgjwAgQ5w9YYWIgVLluCpPD8OZY3ZYvYKq/jpiU0IhBOtr4Da/D/bEJ4TgArpeyFQqQgrlYspfCAYX0HH+ICAWCNlASf5SJ7RA0XwEBX4RA=",
"w:Amulet_of_torture": "data:image/webp;base64,UklGRuAAAABXRUJQVlA4TNQAAAAvEQAHELegOJKk5AR33pd/YkThxKFGtm3mB7n7o6RU2v+MPVlARm0jSc29/iMDMYT03w61eDf/AUBTJj6ybrPbozkaSYVzapeKFCDCmtPVg9THeCAFUQQHCMJGS976/hfFODhsI0lS6u6A4v+h84+V3bkVEUT0fwLSBVIHlQrYhA4WaaA0VaFBmvhLKagkWAgMcAQJuu1hh4xDNwPIH2wGkF+UBpaaumsFP9/b7ag70plf99tl745UntfTYUdKj+tpIatI7f04jZhWnU9kxTzPKwKQKg==",
"w:Amulet_of_rancour": "data:image/webp;base64,UklGRkYBAABXRUJQVlA4TDoBAAAvGEAGEE/BppEkRzNzNrsLveNP7gD881DbSFKzeEiJ6L8+Qu8Zt5GkqGuWf5h/nHQw/wGI2JTyIkJABCDp4qXMa082stqzxpMOUsN/Hn5+vM+McsarJB3/IGk+9YuYoJOcFwsoIAF8IyH6QmEMuGEiAJAAv1ACQgCxkSRFUtbhXPcxM2P77+HuzL7egoj+T0BkKYyGqJAyVAwFSBL1kkQZUY8kQQ2SiDyq8hcBEpEhiv8H8d+CBkhERjQgCgQVqiLqATMbAKhK1ELb3IduKZlViFo67u422iwXEzOTiCx0ZrP5dvW4bcdmRhT0zObr1eN1u+wsmVHk3nt9vrfLdp7MjEzQdef5ud8ul/l00Gq3yfXceX+v5yOeEhB5Os77d9jDIKUeUdJzfqcDDBMQxXT4naCfiMYEREAUAw==",
"w:Ultor_ring": "data:image/webp;base64,UklGRvoCAABXRUJQVlA4TO0CAAAvFYAHEA/lOJLtRuHNk7SLh/xjIRPu3Lw3+sIkAUmSHEWSFCkNn/H/j5ozM9Oi2mHbRo40lufuc//NfEM55/+dnf8yDEyX46XB99RksJCnDTlIAoF7fqVOIoBAgAQKCAQkICCRQEAKSCSASEAiAYkUBJCkRXh8/aWbCHPAgtOMuYW5hfjvciYkKdO2ShsWIc4kBMRpTrCx+tt0vYEjOQyk64xydwAAESKHE+VwU/+a8+Pt8fWx9ov622j2sImn5/vncnmIvxLzqfff16i3UlqjbCFklllmJcAkR2+hB1VWLACeFqwkB6CzYOFhAQwA6C1ElZqpswCGAwC4WwAAAAAwXAT+SS5gOIQAAHIBAOSwDCBHCpMLGITTbiOqtOqiKVFNa7rX319UiSqtSjRdVBNVosrh56tViaZcLker1Vr9aQBBsm3Tzv6Kbdu2bdu2+W0jtp0709yHnyFE9J+B20aKPMt0+ArCH8D3NIjbwOvB2oL7hLvno+3VefeuH94O/pHwcv/8ThMvADi8eaBphy8hOtjn96Dt9uGFNyEpNszfK6fj6u7hhTsNIDEhMsg3t7P99vlob22BAiLC/BPaI0MD8/Dy+MqG2dGegoKo2D9ewCvLN7W/k5sfGxcT5fczMiR8ejsEQAiOtnPiE+Jiov13NxZHhOCeGB6XGB8bHRys1X0s08TOkTHxcXExwZFGq1P3sT7BSoiOiYmMig0KCTPbLU6ddHOOSYiNCg8JCaAAu8Wol64MMmLCgwOCAlgPTJNLuTXBiArx9/HmPrDdaf2YY6T09XvwfRyVWb85CYLk3gEJH716d3GMKkrpE/NRfO4uDVMlXb2e3Bng+HNzcYgqK+5OF4AVH1K59ONrRkSVl9ZVZ2akpaamSeUKhUx6PAVCaKqvrczOysxSKFVqpVK+O85S0dxYU1VYqNZodXq96mOD81laW5oaLs5OXU67SSvfXQZhJ+qSclgNqg/wvR3q/MRpM2vB/7+CHTwtAgA=",
"w:Ferocious_gloves": "data:image/webp;base64,UklGRkoCAABXRUJQVlA4TD0CAAAvG0AGEK/iOJIkJ6pRyBeGYjUuaFgBd04wbtvIkdfeeP9r9Pq9JnKa2WUUSZKUmu7hfGEM/xoQcMOw858gTvPCASxZs1BBI05E6jDBLVHhMTX8lDhSicdksr9FM8qIBwJCExIBGoyELg0QrEtNcBelICCU/othSlOJMUAozKIoglIQDAEiswkkgRiDUiAMogwIMsQYlAJx4XW9r2xlv2/rsVvWTfKSvSRv8jZLXnL/ZCtP/yR7JfvMy6rJHZdFTuM0gwTb2tM2+tyoJqlCQ5mZmXlmygza/1rk384sIaL/Cty2UTI65vuEbwTw/y8Qup+iG2UBoF2CGl0mlLFZxkG2VQNFN1IbyxtQw3UBMMbiOOMUV8gCkiqiICzLuBAc8BCOK2cDIC5iyhVFWVb1EVzmhNG2oK2CSWNdk7g6hrJaKW0djGuIZ5Q21rri9PIMXEqptLHQtmF4Iqg21h1fXCLmIqC1MYQHosbuHp8BLKhSWhPr0I3doxt4RCwWSpMyqncTMysb20eAD5rnb68vAECIh+4mlte2j+ne0o/3t4+P9/c3qtnj2Pza7plUhHzn/PP7/R2ehsHH+Y3DC0Gy4wubJ9dfP79t+MDE6q5xKOExMrV+8Hf/z20Llon75S1VENdLQ5PnDuJMyDkFAx9IPvZm/+Wvz0+0ibBwsSpkQYqnRienF/M8b3WzUOBFpkmmlyTpylIeUZgFt8zEghD1knR5Za19IwrMQIJXjQJJOr+CrscOIOt64uj/U+D7iQcA",
"w:Dragon_boots": "data:image/webp;base64,UklGRpwBAABXRUJQVlA4TJABAAAvHYAGED/BoJEkRXX04N/Bu8RZGwwaSVJ0MHAn4iy8f2s4y6BtJEe++v/8uTy5KzP/oZVO2JwLhpmCPsAkCIJMgEA3JgDQAQCYDHQmJtf1q4r7Xt53qYokKpG6kkiu/z+qroTkAMRItts2jzkiAyTlnI3+SwT+/2whov8O3LaNJHnumd3VwNlP5BrU5BpJQ1JoakByo5ExlxDGvmubWdAY+rYBlhLCNA5du0gaZQHWEuIyl6VfRY2hB7aNMM9zXYqFpDEA55FSDME7a43W1MIzC+A6j+rhXNVQdxbAg4lUlLqzqBvyFuQ1HFAoC7uJjOs6iaezBjnjPGLgd3Iuy5mid0Yr5MwWZ7Xab9Z9oTz4QqirNWqfB0qSFrIP/l+rfWwp4TrCX/0k5+PHaDUiE3zh+89orQlHfP38NXqQeHn/NsYwnl7evqzpGe48nl/evq0xhJOVQrgTwXkerDOBg5ZiOWRhsEaJJni9wXMOPkuVg+PBEYZBwPPL8mgQaMECfDgIrM1NggwdqR9CyD/wRiQD",
"w:Primordial_boots": "data:image/webp;base64,UklGRlICAABXRUJQVlA4TEYCAAAvG0AGEP/iOpLdtjlEOX+5A9fg/ttSAMA23Ma2rVRcRUOIGFIqolIaogX/esVxI0mKlE3HjO9z4Pw3baF6d/6DwjKtqHGvQAlKuALdg+ECBAgQOAMBnIwAA4YyYMCAYJyiB4Rc37LbyCZFXdjc9ZudbxmXicYeFIygMwoCRtEpOGMnYIxTSAGg4LZyS8nxe1BIl02WLzqlfTHR2qW9rZSydv1HZW1CymZlYjoyCjsN2ia8wopVqfS3FQgNXNN+D3ihUOQ0mxz9lz/Tcnvvxb8oOj5fk21i8R3bZ7h4081v/rEiZL0Bida2p23z/ZaZsTwsw3grM7eyqox5++//NmLZ7R1E9H8CuDf4AbGG+8Pp8kNsnHaAMQyLGxjDJRYwBC9erUgFxsLl0tUA4E3btlJZwMLLdXBv1O24VBrfXm+MumBoCimlUtr+8lVKpcDMGKGDUWZxGPjPb1spldIOgCuwoSnTyLPbVkqltBaYPxuZGE2ReBOtlEppbdPyyhW4x/d3W3tNmadx6Hv0d+MMbMb0j7c7R7rO48AV9Ov/ymWvw7pKQ6IqCz2b/n2cB5uxdZhmkUXi5/udg5M/evXSBGxu753EnkVTj+ZmZ35rC+Bu1EWW7B/6wjo4KorIFSQODGiqPI0DzxEfDo6SJHIEeUddqOoyS0Kf7m42d46jIBg7Nnwu0zQObs5RZrvHvuc6FvkGxuMnT59dAHWRRgeuIywigI3onKzyJPRsi+jmBjwQVZbFgUt3NxcAD/qUx5F/cQ2A7xHd3B8=",
"w:Avernic_treads": "data:image/webp;base64,UklGRjoCAABXRUJQVlA4TC4CAAAvGMAFEO/iIJJkV9k3u/+TkzH8K/gKyHCHDceNJClSTlXt7jH4gP4bdM/7M86sHAmA5BjVVS07Ovmb52eOmaky/yHqZbsRBmXNNghpyYAcxuQFACkgmqUAygAhlhpIBgix0kBiSFRbIorZon/z5E+d2UX/iYmfalbNqtmvDjVGD3TqtjINdSZi+kM1G/2a+mFdoceY0mzBgsgWRLFQCiIsFiFChGVySwTRfSiP59P9Ur7161bO+jqz7PZISbkZAUwb03/V3NMWWM53v290jetpZzdfcSAWREO0nS0AYgAAaRtInfhCqnR1d3d377z+/xttbCdE9F+R27aN0j108ise2gLqehgXcGPMIWvcsAHgIRyHnkSNALcw4ZSymkS1WoeTskbI7HHjLnoV0HCtcdIN24WASouQVQtpSNJlpWg0ap1tq+86228BSTMLZp02dHmY64mTuD9EsB1C7TYzGvcFUuM4boYZxq1P349hoCfd5yvsx1pAMdMPuO1md8blwQyjBYDp5itABJYpZsZ9gmEAq/tkvNl///zKrLuY6fvdZrMaMB5t97tqQQ6l7J8fAQ/joMIvlN5r1SuxJOvIbY5HIogOCqsZtGv5aFxmLSNFExdFSoAK/VazWogmZHZ82NXLMss6KEbF8tkrkViC51/qckJ0ZEMpCHnlyTr97vM6waDbKEcTosUSLEEA9ELW77RqeQUIDQIHFt1aORLnaZvNOG3LtaJ+4/+RT2CU2wc=",
"w:Ava's_assembler": "data:image/webp;base64,UklGRv4CAABXRUJQVlA4TPECAAAvF8AGEB8FObbtts3nfQjKof9C1JFWWmYBeHBoAnIAtokkSfYyUxP72v6L2FIYDi07jCS3bR4PwDnb/TfgXtxLjsRj/usQsOfDTvoPOWfKIPEXmMFquACATABQUDopKJwAkU4MCpdWX7vhQiQgUjhESicZTJGAnIIQxS8wJuQIQkYiRIjiFxgTIkQEQcM/pWnInXK6Mpoqg1RHE1IIwgIjUYgIs4CgqZM53U8+n5/ZbVYbJS/LqMEto4YKsFuvwZYuQjR/P+zmLnZzy7TY0muw5QuYXezmFrtkgC0N4C4ZYLcGoKQD6NIAsrjFLqPEXToASwO075cOsItLRg8uGf8/Bhzee1IQHXLr4cx6sJIzSQSdSItcVhKpDKYWUo4EHSREkCCtj+b2vrLl//68bi7nswYYVT4/X/3rJy4z9/1FGkEaQRpCGs6lhOspaBUiIALyEgwStW07rGom23aNWiu77Wzbdm3vbNuuf/KJDv6/fQjfF9F/RW7bNszovLWveHsvOPzPgDt4QwB458yI23sO7sgDx7wrChhj7Nzeq2AGigySiELMyhJvzAiikWBRZAlEAYM3UjH9TiXmA/hiVUxj2HpK7IfMj4Q6/fQ5zqITItZXQv3S+Ht10zRPzoCsbEUSo1eXFqISlyaIGQKcdfTc2M8uLi2vzM+NDdMQfvRDL2IXdiKODvWosEX5N9hl7LS1tjSNjQyweI4PtkVGxwiiBCMA6sM2nT/HAwVRUp546xDWEnUbKZO/gkSZv3x85Y/6agju0Lwmg3iAy4vnl4ruah1SHL2CIhFFS4JY0F5FcndZ6Y/BuvgkayHBnF2kn9fO10zMLyHqtz0GBxMFhMKyUYC9DZqLo0GQY4qqxkZzvnJvlCvnc010RNhBec0Y5G0y2Li6+UYGhoccVtZPjOyvMdjauV8H+IcFH9U0TowWc2/ISA+vv9/7m47rzqCslMnGxfvPeG/zSUMVYiXz14KTz+/x/pbTqWmYmWX/ZmCFqRAA",
"w:Infernal_cape": "data:image/webp;base64,UklGRkICAABXRUJQVlA4TDUCAAAvGwAHEBfkNrJtpzn3PjxEhPTfEoVIkf9Xpgk3AtjGieSr7Gw8jf8zsvau5CCSJEXKWbhn/vev6N0w7cz/OoC4fw4cRTrFiQYihHSKk6egyZL0ChQEYiATGcRA0mdHoC10aihoKOyCJkwUigCBMEDi1Pzz5qAM2QkG7jBpjncicBaJtOCmWM0AvK0A3ETEdAAiIlLAwoLCRsRGpECBiNdFI1sXIgX+BwOS/ikMNJz3z03DC2BiWnD5r92iu6438+8Cw0PTgEHkTroDJy0HVnhghwtMkDBBgiAqK3fRV9dV01XTTTMsk8rqb5hO36vjoR8AQZJk01Y/W9+2bdu2bffFtzVb/xd/BxH9nwCxFYDYjo+XJ/wH5B8gIoAteHyDCPRn2IDMx8c3AC8vNkBV815evz4/PiCWUdHn0O7vX98/IJaxpWRPVlXcna9CLKO736Npg3d3dxCrwNSxmt/prlm7gVgE/FmziqKkDzcszVgAhsp3yLCipO3eEGIaTnKkJcjiJG9ZKiGmwSFyg8XJPae5y2MucyBzZoYGnCxIkCOjEJNA3UBb79gVi6KuUZKm4GdjKKN2hmTr+uhCTy/EGNxoK2gj60PkiI9FvRBTSuHitJOHC+uhERfZZO73/qj6YMhfWX5QvDLgIsTUAx5jvN5uIy/nQkMQ89h76AioJyMkm0O0dP+glfZtzsQjidEBiLXbi4mzkvmUokqIDT/f94/K/jhpx5/6WVe7Yk3w58MDALEbEBsBAA==",
"w:Dizana's_quiver": "data:image/webp;base64,UklGRiACAABXRUJQVlA4TBQCAAAvG8AGEBfjNgDbSIks8UN1WzAN+zfUtHR5pKzhNrJtp3lj8eS2BUqg/4ACVIBGsfd69zkOwDZOLCnlBSuwBbvwYnqe931Z6vxHI3wtM/1WVA4nH+hCKuVUJrJJUWlCUiojKZFKlKREIehABlLZShSCAJUgQCGIkAFCFKDLTR6+mPlrO0q/fc3nz7i3rD9jPHt/N1QMKqVMwAABqpxqaUx0gQC4gAkMz3bput8F0V9t/Q6Ofu8YFmQkp33c+p9vfqejHNaCSEYQgSXNEUlLWiKcFkRgRkuE04LmCGcLwtGM5gijGX/rb0ZbsPX/W/j5bDsGiJFsm7bOs23b+PazbRv5B/F59s9g74j+M3DbSNGsl+HwFVdEZIh4BSaGiVycEJiJErlEAIh9zeWgFUsQBShH0JooHvgOMEQ4RPxVwTbQD4hKoABWsCpAMQMFlaukEygkIiBdVaBWyGChEyBaNOrNEYDZ0Go2GfTz1fYs5GLOD7vNajJO58vd4RPyeF2tTm+QTafCkWhMxOVxNdvd/m0pH9odTnxed+P58b5ULAS3+5OYIY+nTk/Zm+Ritf4klTD8m++99kp3mdl8udoexSjnePNcag+9zHS2WG72cgVv0oO1l05/NJnOF2sV8Q/71Oz0huPJbK5mVwRotLr94VivYVc+n/dS/xo0GbSgr+33eVwOu9moh/1fHvdX2Ez/+G8RvzIC",
"w:Dragon_defender": "data:image/webp;base64,UklGRvYBAABXRUJQVlA4TOoBAAAvHAAHEF/jJpIkR6rqPmne8yfzNJ7E23poOIhtW1WO3PtxdwhBCJrShkLO/c9xJEmOUtVz+nuA/07gDI5oduY/gJc9DGWi7iKJZJDopCCAJjWjBrW4kRhqAArDVhck258RQgRGAE0JQwhCNNgwgIYSwgBDICAC/zaYEUALIqkJIEwNNGSoITKQDNEgCIlGxnaZLLN43hbnZHEtbsivutSlLvxmdVlzEZW6rDmh+/j3w6//+9Xf1PDeftw+pyhaBxnnaBeF16clY+lmKiLpaMQ2WCyDSaS6YMloxOPx8Hp+fN5f9+fd674CBNm2TUe77dhsM07atm3bZ/4TCN7LDCL6PwGqI8g+ODqxBWF/t8OEKoz0hpx+VDvrVDmPhcJOo41KcHQ8EEJ2OD65uDlymsBmGaeHh9f7oNo5Pt0COD4+vtpDhtw/PD6dnJycnp4e7CJDvs+A5dxEzLm3jYx+kXhf+v93riFTbpHE6///v3PFTEii9FK2akESxfTww933zzoVDZiezA5GvMDV1dXl5SU1MTOZHQ00Ir72dwFUK12TmX53AxIfO8iQoclMn6cJCV6RIWNTmWgPSHy+vZgwPp8KtiGJZ0Ami6l4KypHxiQLfy3IMsm8qxlZJrHQAbI2146sMwuyjg/VE9UT",
"w:Avernic_defender": "data:image/webp;base64,UklGRkIBAABXRUJQVlA4TDUBAAAvHAAHEHfBOpKkVMcK8gf5JwrPJQnGbSQpqu6ePfhx/oEuSG3bRo4u4drbf80vL/z8ZyDHX0pL3oIrqBwAygFgcwARZXCXM0gZ+SyMYRkBWTFqgX4VlWk2jILVBNc6ZUsFIAoWtILVH/Xssx19Xes757nWOvoCBNu2nTTn80AEbJ9iemLveuc/P1f+cwYR/Z8A+QNyBzPDCUrzQRJl6YQhUT1BqRiSRFWZoVTsCctohlKxPA+I9qfKkEeRw+97FVAywYqiKr/f2oBEklmzrwpbBASRJDaHqsgCECP6PxmsjnkWwjTGiFJhvc6z2aRtY0Rpm49hBm3btiiZ3ecwgbYFlMz+q5/AFOTJX18jIVdWXY28WT/GyJvtfYy82V1GyO88Qu6c5sidK8idG/Lnhvy5o1eiVwIA",
"w:Scorching_bow": "data:image/webp;base64,UklGRnABAABXRUJQVlA4TGMBAAAvGIAGEE/CKJIkKd01w22CF+qRCHuaYNBIkhS2534l2MG/EsIMYR1Jto3Zud6C8CV0WbLmP3Xlc9+yTXJMkLJNQsOMNgSydJ3TMmYQ61yBljbLPoBA29ogUQECgYxArsg+UAIZuQIEeuvxf6Wgpkp+NVCqpIpR/1Lwva9iKFVSxSguBcVVXOWD8rmfiwUU7ooRRiKiyz1AFtwUXYAYybZpa55t27bN75V/Ru//f04IEf2fAAlkmXILS6JmC4pPXo34Gl8/6vVGowH8T7AY3AuFYjEY7vA/iXmPdDrjK+aMxPQKcXciHsJEjO+8es3E8ImEI4CR6L8j4YlgJHqfCKffxvryjXCFwUQsbz8Ib7UJ/E8s7ghHNl9pdPmfmPURsWSmdDcRkwEimhqGjcRqCJHVLGQm1iPYe4I2zpsxuAMWxGk7weW3IY7bKb4wFsRhM/O2rYj9evFmR+xWD0timytiR4AAAA==",
"w:Elite_void_top": "data:image/webp;base64,UklGRkICAABXRUJQVlA4TDYCAAAvHUAFEIfjqJEkR5qK6gGw/wN3/BF4T8JxJElSM1Xdiwd8MQ7/36BbbiRJchQ6ZxatLN7H/w3sk8T812FNHvvbzEHXieyas7rj2bTphn/rdzVbE8xCNw0tTTMnr//Z87t7fndmdv+22/vnck1Ox0dLLcq0VNbv4j03ew17G6aFRSC7g8CYtrYRIiAIIbOGWQWQSAhCYjAAiQEiIQRDjEIMEmAEQAgCGAFEBIQAjBAkxP8IwQg0xSCAGIjazudXU9pSaSa35wKwbNs2He1bp27uSe6LrTKSlG3btm2c/n+GTYjo/wRIWQAQABAAkGoR97ldIFIKPrerDhUBaP77D8dbOruHxsJxn9tVD6AMjKamxoZsJj00NrMYCvqTHiKlUAKWjVbZTDqQnF1a2/Ynkx4PEZWC17FWUza9s7Y0t7y+sTTlSaU0ESkUJbxsNN0fH+9vr69srM1PjvQW2GgiiCDqWMvm4+7s4vToYDeyujA90tfFlg0RBMzGaHq/vby5PPv+OtpcWRwf6GZmo0lBoLU2+u3u5uH26uT84nxrbWq4x1qjlIKIoPj18eH58err9Pdwf3tupA8lpSyenx7ury7O96YmF9YXxvohlePl8f768vw4mhgcnZwYhFSLh7uri/PTL8519w111+D+6vLu4fPHFPK5XEcNrh+vjq3jsFbtba01YGZ7fXZ0sLelSSlUZe0jsympqToBmI0xuhiQ6sGxRMLrONYSpBbRaCyR8DqOVTURVCgVAg==",
"w:Crystal_body": "data:image/webp;base64,UklGRrICAABXRUJQVlA4TKUCAAAvH0AFEK/jOJIkR9mu6UPzJbAG/y3STI8bjhtJUqTJ7D3G9xly/pu12OW4kSRFKhg4+LFH5789o+vq+Y81+P760m1xmi7Dbje79AWOGezyv8JxnzatHDxZOdmhSuzgGlDMQIkdwKrEDmilgFUJWGHbND2/lMR0SyIp6ZaU3ksS6ZhEuny3I0ck0Ynpko7/cfzW0vlLt3T5bUfn7/H/EaQBwpBQQCRpCJIUhlSZECSwBQgSJAREIRUJWJAASUBSEChDkISEJkkSgiAgFQmiDMjZViTd+igzYA74zscE0pGOSdx+D5Qt2/VzB4m2tR1z86Qe/d/8dmzbydi2PbWb9r3/tQbpJUT0fwJoJkBzAvR81GKYc2cP/2FUjmweu9wejq1tbF09D8CHXHBr4vFh7fotgPng9biGnXRw3cMxn2/vwskcC5iGSYF5XN1GJRt5YP5AYOfsVmKOl5ikasK3vRpY3zvutJu5dCwQ9q3unlyXQ9snN1fnp4f4WIhGE/G13SPbtu1kLOK/4znXu2biYe/49PAAhK/lSrkY3Dm0bdtMxh7vRIF5HP1yZHVzdwdEhC/1WjW6fmjblqGGEneiyHOu1/V42H+3MUH4221k/Du2bepxn5T2iwJzo54OPqyDpsLSZIHpmpoOMl6uBL3MAU0WGGiGLgsMlqHrlYyQS0o8B+iK6JjDUAQGrCwvLnWbVUsVOGDZ0l7OoUleEJYXzfF43CzkBdeEzM2AqQocCEtWt9nSm+kI/w4EQ2SzDFWcWBw266a9WHjceg2CLnnnYiC877QM3TBrof0XEzL/BtM+/8qFQBh0TUPXNCO+fQnCp9+p+xl/fpRAhGHPMnRNVTOrr0B4+pnzzXj6npsY2ZZp6Jqi+EGEf99KoWkEgIgIcxIRAQAREQA=",
"w:Masori_body_(f)": "data:image/webp;base64,UklGRkADAABXRUJQVlA4TDQDAAAvHYAFEO/kNrLduMG8D91y1y7T48jj2CEpAfDVhNvYtlXlcs95340M+s8ohR7cIXO5T3AbSZIi1fYc34PEb+Ubi+qLzLww/2niXiYdLrAi4zEjgeVmyEQCY8EFnsQKhACXGQUOCQrIuBMoi5qgrDSjLwiCGtEZWICO1AARxJ1BjVSAg5oxzwGH6RUwD8GwOakYnRZkSioGFaOKiWQHwiFARAARBUAqIoAAEQAcIIMTAOC4kxMbAsYSAFNhPMNzEbS3F4YMqIiIqOBVRAb8MyKDFx4VcHqkR3qERwSQ+gaKMohGMO4gChQHXtXMNm70efC+lTIG+fcm+fKRqawPNau8jCzMeen+24qr6YIMAck7BIS/Q0DwDoGlHxMvDKf/sxrJA+nbUGDM4Tk8g9nA4T17TYyGajJAnJnh13FbLVizd53NvVOSITrM4zAEnP796d8vg4Rt2463eWrbto2Y7YzYtuatZvDV5tzvv/bLm2w/4Xkj+s/AbSNFXuY9eAWLCIjsv0LWy4DD5YH/CMdHFAm8Wafbe3pyv8fs0TtE6jo59XqCvgOSiD8X5eLRHkPpHqWM1W6bjQT9GebEgvlYOFCYZIiAJULeXDQUOCf90ZusDndhPnOLuLHJaTRZbA4fmR7+xvRmuzufgBtJrGg0mCxWAjzgb6lS+Cgnn4mnYxIrHxn5oSCht2+gV6IURApzGDLE6+ukokh4JpeIS7i1KlYIY4U5e8TMOpRLY9HxKbJ7C+PLv3gak70wJ7G5jSV1OsRZOjaRYecL/brC0xhtRfm7tKhOrwvTnzgySVr6WF1+CetbC5L5ovzCWpkitkfhx/BURvenqtICwK2dRamQZ9Rr5/ZSgN+Hp3PPIN2IM3t3gO/f1dY9UfIba4pyEFhQiKJE9u3z3h0Cjr54/uapWKUzWh15HKU4BEgoLy4AfEW5yJtXaY2OY8CG/q7WtTIg5XJeS/k39Op6LmzzADYN9Xa0kBmzByx80BttwquL+ZOj+33A9e7BnvYMd5y3Wp3RciG0uE8P7wm9ncSynSSwCM9UalpdhdTuPjpM62hrTtuJE17ys4QjYGErTncg218PWUPGNVgE",
"w:Twinflame_staff": "data:image/webp;base64,UklGRkIBAABXRUJQVlA4TDUBAAAvGoAGEKfBKpKkVsuQ4yce8O/pWcjBBttGkhQdLFkHzxm89Rl/gGwxi1EkSYp6cNHHHvkXhq+F+Q8p2qsqYaQIj+kcg0UFiQYAMAgcCKkEywCm2QHsOrrv6553+r7pezqyaarb9y/vu2xdtviy17/3n0bzcsRqlhgLXkR0irbxoDw4s7CQmnQl+pZfQcQAzUhIpiRy5KyKp/s/cIkwOIxsW2ke7u4QdyEe+i8vNx3cH9F/hW3bNinYvc+Y8CR/rJWOkFEmYYO5KbLqW7CkMC+VIQBqozDNFogyTUZhsuyRyGdZqWf5EuqbZ5fNdr2q5LcdS7k8KETK+/F8PSmFHCGvw/f9GfbYVz6FgUtOUMSeHxBkRyRRFmUiJrJMWBjXMDsizrFwirA/jqSJK0hYlhNFUQpGCo4A",
"w:Trident_of_the_seas_(full)": "data:image/webp;base64,UklGRjQBAABXRUJQVlA4TCcBAAAvHsAGEIfBqLZtJd9t+D86ogT9g9DC/V5qMIgkqdGSQQQ+UIwnXHzOP8U2kiQn82gwKXySIP9AVBBa7zL/IRSO6jjlrDKuZKwSRqnBt4IKWonsa0mVrjem0du2zXM/iP0YMWLfK0Cu80SM/PAJMfxCDAh++d7PPM3wy/d9+jbRDi6j1ISNUB7KwcSEjXAFLseUg3QwEYAYybZpa67xbNt+K//0PtbJIKL/EyA7KCijOWGWCB/METNcTFaIBbLNACGw1f0xYjjH1KhjxGCDrDBZ92C2Rk443J7fSXe6R06unzziRzk5v7MI2TmSRiggaYQCkkbID2mE/FRphPyUKchPmSE/nDLk5/7JkJ9XkSE/10eK/FweCfLTnMfIT6uzRX7aix0KCSgkAA==",
"w:Trident_of_the_swamp": "data:image/webp;base64,UklGRooBAABXRUJQVlA4TH4BAAAvGkAHEG/CJpJkVfeYfk6Ov78v4IeYMRzYYCNJtpLvODkZ9z+PpeTu+t5+xpFkK/kfdz+SKBGREgFwdLd9W/MfIPStqm2mhfRhL2L4+97NvhsIIJ7EEwOQPgIiCAa9z+/7fwJiKCAHVeKJkU1Jg3eWEPiGavG9v+t+/D9ouXLONIYOHzm0MiillTzArYNByIKZkIBBRKC/AUHgLx6ReHyKmN77RKD3fWR18eIUQ9c0fYK87Vz5/tdzX5gB9CCLjndKV/isVVKkOGMxWqnLhtaGvouBMmHfAwZgAAJArG3btLO+bdv58c+NbWP330+0S4jo/wTIjISsiFd4x8E6iyV8eDZY8sangxWniMKXgcj8mTVy28gwmc5eiJfR/xlfQyZd2jWQOriKRdP5E/RvivvZ78fIUKtUa/2dM/R/ur3BLYAc/csb5KV+AfKSPEduEsgXfAQeMBGe7pEVwuMdstIJLZBpdIjMNNvITKOOzOwNkS0gNy9HNrY2kW2F/MgP",
"w:Eye_of_ayak": "data:image/webp;base64,UklGRpgBAABXRUJQVlA4TIsBAAAvG8AGEFfCNrJtJd8lwy2kA+i/FncIXR9tuI5kW4nu5T7DIQDy/yISsnB3t123kSQpUi3vgcramXa2k8T8/PMfCEQU/EU+oC5xbnGuMaYxpjFmEU2R0oGfw5iCUaOkIDgJYf3/GCWJoiakx7jBmMGYgWBxnrfjXXxF4vv/7PtqHnvwexHhALYvOADTB/rwDIgBVEJdUDZOW5MumFI8C5stMQOYYJzQvpI8aKKHndAB7hWy/rAB2YUl/igVCAPqPp4D8CCVNca0v6lwMjBKBBXKDE7WPDT2awOIkWybtuba9z5927ZtrvxjuiuEiP5PgMwAMsP52dEeHsqT04vgypUfXwfBbYinPLy5v3tARmCwv/v88uqgbep69v1tHvVnPDzYL2OYs0xWg8sChPrDaHP7Kc9z1J/xuCqzNAX1p1nbyNMkRk7q9Z0YkKfaeoyRl8kWIC91FiEv1DHIy/RUhMwwSpGZ368/ZObnYwmZ+fhfQGY+/xeXXXz/L64gLzOTxRXkarsE2bo88gmQHQA=",
"w:Tumeken's_shadow": "data:image/webp;base64,UklGRmQBAABXRUJQVlA4TFgBAAAvHcAGEA/CNLJtJ/e+8MmgkPjfM4VRAQpcznWwbSRJ0d7Ngp7Jgvg/n4+ErEPDcSRJUpMzs5x/ngSeYCd24c0pzX+Aog9/z0zXgLx68uMql3ZbGDemTdZO/v6UNmTCJ7gw89/5hdGAYAyaxjfAqDXaInMjDdIgWmL4nM8rz3/TG2J9SWKJpJHmbNIWBY/h2phSEAouRYAARaFHQVqw8Hn3IsAkmcD/JzlS0pR62JB6jdv192G4ZoDYSJIiKY+Wjnnn+J6Zmb/8N+uhxoOI/k+AzCAB8kL1HCqbPhaSJLnnoPf17Xs5unkDuW6fkg/kYb9TfUhA3GGgdvHw/IjEGfo/7d0rfjxcWU5Px63m3vGkDMjRKOcMt+swWzhIAogf9X+SKfLT/UR+uEZ+GmkRgXoGsnOZIz87t8hPWKIYBfJDgfwMAvJTz5CfUYn81DPk5/odxTh5jSJQTA==",
"i:Ahrim's robetop": "data:image/webp;base64,UklGRmABAABXRUJQVlA4TFQBAAAvHEAFEOeAppGk7P9e+B4L+HdGTYcPBW2kMM8eNvDvDAmQqAkANMHtp387MjA55j8APtMmynOwmU2InCHBOkaD/0oT0a9hlA+kGCosRYCgiChRmMoipJmpSGZ3ByC2jeRIqtvZ+f7+r7Hrz+Sf57i9ECL6z8BtI0XJMtwtveIzEI2f7wSk8YsGALAiq27cwp+/+SyoYq2si+7cIw+x84QBviDBORcbVewEM4AF5/jPQAZSZR6jVpW9nreIbjEwcN3I5NU+0MVUsYGOJA86X5hgelQsah5ikUiUeQBVgOs89+s8z2O/wTesPJ7NyIjs1cIM6jBYl1hclnVBm/W5FgZf9eiyIdex88n98AeQEgWmiSQL53HyVfNYSdpSLdRB+x6LaNaiKOT3O+cKw8LV++jR76J7eKYb0i8/F1knmyp+qr/NPJh+pXcvd7AYU/0MNI03i/kA",
"w:Virtus_robe_top": "data:image/webp;base64,UklGRhwCAABXRUJQVlA4TA8CAAAvG8AEEH/CuG0jRwOP93Ls/38txlnvhSYYR7Iq5b0HuF/NxfxvBmAwfwEZt5Ekpbd7uM9oyD8h3rtAD5r/NJTrfQoM+oAUnRQdeqAHLgFG9OAmfwLIxUUJEEZu4hKIKkA2gchdoAKiGnBLrL+6fRQeGkB/ziCiB4hgVEWHHtwERlV0hmuxvbdoVamkStE/ebxUVjKpktJK/qJMmZSmYUrbf6jrozTNdMxk83FPs9GMzwMBPDtwggOMzEjfxUwMEmzbNiTppiLix1dFlG3bttl//tNJrB7CvRH9n4A0MEim/wuyQRLkIOibqzA2bzVI9E14fLi7La2clynKrEO2W5Ka0gN4en3lpRAZKNnSFFmHZPvtCYk4j5UkK51fXF7d3HXIXMp0jUTi37GTrHSic5mbPOs+f0bqqv4dejkr6ezCMJd0fV9kvQK5f3B0fHJ6dnJxdS3p0pq806sKVqJfeic/yClDZ1kWAxhMTe7t/vz+cGfL5hiJzvSKvgQnx0d3v76/NjdMBo4EW/QK1iBhbKTe/NSKyVpgHcq8C+erywvg5NhItf257sq8hYT1xeE3JOJscWLoFZNjvoqbXi5rg39rc0MvXWN1sODkWO2sStK0QT8abd41NVpl5NRYXUUG+rKDhPFaSCRmJkeQMDU2UlddtkNwajT2mJ8eZSJi8HJWJdtImB2vuwgykcSAiQSZSAA=",
"w:Occult_necklace": "data:image/webp;base64,UklGRjABAABXRUJQVlA4TCQBAAAvEgAHEDehoI0kpffk3y2DDUaRJCkaptf697Y6eO/YRpLkZMVrSf5xkQQmFlgw/wFYVVCQQEpIiB4KCbDhAFshw4IkyD7CB7r/r4p9eF2fGmdR8L9MO8Q6pc/eurz5yf+NQzFgFYGiMPqjTzAAECPZbtuccs4SgwI+JAN8/dcI8LuFiP5PgCRRlRuzGL8ZHAQD+IUMYwlJ4i+mDD7Bz1IGlwTRUkYYckJAIvhiLpLPkET28M1IfJHHkET0pYp5sKGSahQBFbnCDBFTbSg4FjbUMhKHcxFQJSAux+scLI1EmB+66xxLw8gvzw9dEQZU53Pouut1ETIae9+LR0KjzF993zdNizzPvm+a3c23LfbItembZnv6z2q92S19s+lkOlv4RF1e",
"w:Ancestral_robe_top": "data:image/webp;base64,UklGRu4CAABXRUJQVlA4TOECAAAvHYAFEHfkOJIkR9mumUPjBV/8dwAXMEXvbg/CCVeRZLvKObOHnJ2gAIlIQwxfL529bmNblZD3LnxnjNfcLu3VCox3BZz/bOHH28nmuLS4W45ptVuyNnKPrJS7lIVQikIohBIhKiNECoRQAUEhIhBCWRAgRBkEhBQAyIIAQAYBAQyADEIkkAEQwJRABiCBDCAQGAnJSACEAADCSCBLBWEAAcJCi9KyNq6/u75+za3ZY3SxR/nPbvb49+Wjb2WsP30rbTlTQqCvX+Xm0aqHR/No7uHR7FFu06V6zNHsUj3mKPaYXexSPYaL/TO2Zhe7je3H/npOT8v96vzZOj7T9irHV5J31iesT9hesb0kHW5CguT2b25xS1/ELW45vZfL9wISbds2HWmXbSu2bZftdndsW237fnO93FTyCRH9V+S2bSNXgE/dryB9BKSvoDvr6KutTnDYrJ3N9Y0FAD1lC3ZYQ6MTM0sbS3Oj4wPooUSmUPG57J3tzY3V5enJ0SE8qs6g0qhVSj6Xw9phLZSqjw8YLE6fTtspSjFvM1usLC3MjaFLp8Xm3jXpH2CGmJXKFEpbO6y5KdC4HHbPntNm1jPw4sl0rsDm8TZXF0Dx2uXwHPjcVpNeo4pEE6lsXiQV8kq0/9+8dDiP9r12i1HAD0diyUxOoUimyzSvggG///jQ57SJRaJQOJpI555H48kijT8SjsRwdftEJhUHQ+FwPF2GPxrPNNHh269kOouLa5Vc6g8EQ5FkrgH8+/q7zYDvP/++f9cGLjUKpkdjiVy5yfjzz9sWCJKZfKnaGMS5zt8hzjCIWCKdLddAEImnssVKHWZ9KML0ZCpfGUA4mkjlCyXArNfIBKwNmPw06UJtAGa9Wi7igRDg9PL+GWAMUKTSxfoAcHJ2/YSe6oKRYO3D4o/Z2ZnpqbHhIRCc3r2gOb19DoKVj4vf5h+YmZ4Yobh5Sj8//UPx6fMXdIXeTO/vTnqGAAA=",
"w:Deadeye": "data:image/webp;base64,UklGRvwAAABXRUJQVlA4TPAAAAAvG8AFEDdAFmCya/4EhZZEMGQBJnOYf38eAYWgJgASBvpnoCGv22P+AwDYWn3f2kMigBTbagQLHEBP+7xFDLQFwv4PQUAK8O+hBw0R/Z8Aeiv0pZAMJvmgLGBSfjcuiovijdIADgAmJRo8GjHRF7mQ4DK8/7PrMsAC4JiZJQCWM49btts8k+VUWMdKr5gs8NV7791W4HFWh/VzeedL5dqPZ5T5vIyI3KX6U/lyMlepRmWC5Sz3/dDtXmCBZ/zvXe51IRqx2tfu/p8XIjmxuru9JhMJTpiZ5bwQEQ2c2Lsn3ghwugHwCyleL0rv9ZWJiAA=",
"w:Mystic_Vigour": "data:image/webp;base64,UklGRuYAAABXRUJQVlA4TNkAAAAvG0AGED+gEAAaJn+BBCIIJ4ldGLIAk6mkkD/GGILoIhCgKP7fMM2O+Q8A4D+8KhGLOXXgqgHcunEY5PowgGoEngSWC4BKMQD/mMH4f8yNNAYR/VfYtm2TDoHtJ5IWZLpqlD/GofPefZaq73UW1/c6+a5xvp+ZyeP9xJWug4/lx2zj7fCcqtZvx/cSP63zw+bl4k42QrONZBtrlGRjY+90TTa+BslNk+01eifpxfU0+5A0g2sNmDUOAyIgKbbDQyFSQ83gESgiIq5ABCBp1YhQyHV5oMhk1dkrAA==",
"w:Rigour": "data:image/webp;base64,UklGRvYAAABXRUJQVlA4TOoAAAAvG8AFEDegkI0kOLkGC/HdSZzGKWrbBg4WwLnXMEwj1MA4f03EVUNF2/wHAEC1dh87x5tnwVVsq4EDDshHDBAwAKuAYCCZeRbq38O21RDR/wmgr0J/Cslhkh+DBUyDv505MAe+DDqAA2AaRIePIi50yiTBPKWP6ZoHLAC8u9sAsPj1atPq65fFV7TGtlpxWVBbMzO1F/j41mj97FJ7Ldupn1hdd54Iy6Uay15utr8ZWHxXpWpWLbCgLJ7MVbUm0YmttVP1uZNIPLaqaq3LRAKP7m67k4jowCNTL74I4KoA+EUD7zno+3gzERE=",
"w:Augury": "data:image/webp;base64,UklGRuAAAABXRUJQVlA4TNMAAAAvG0AGEDdAkG0zjAFM5P4+Z1HTNhJziNoX/pB+/8lAACI8ccEJqv9/mv8AAPj/srkRz04AqZEkSVIWg8w5AsESaHUTaFU0gGsA5Cf4c6hDWgYR/Z8A64ZNu8o/ZGDGdWaZwf3FROL+qgxcy/3LCWz3LzBIbPx9VTqufeXzS/RAPr+/r0qTOysPHtm4FlbyYKBB3dh8Vcxyr+RBkglzLdz4NB+Yo9btYTdLYlnXoxMJV6y1iZDCEkslP5FCmLlQGSlFMTNLREgR1nVJCBunotikh40BAA==",
"s:Agility": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4TFAAAAAvEYAFEA8QMQHzHwy3tW0r0cUzaMDacOuIkN68AmJ3mMncJRuKiOj/OGQEtgC8BPwU6hBS+yuRz2g8FNsV9TdwGHj4IgIVpgpZhMCD40BRAA==",
"s:Construction": "data:image/webp;base64,UklGRjABAABXRUJQVlA4TCQBAAAvGAAGEJegKJKk5u7IOXjgBf4N4SBbYRvbViI8cg/pjqZpwVnLdpRIktRcJCmQ4HkX/wcX7c1/AMCOJ5ialg2XiaaEs8LjxzjzRRV0UL9FPJ38Mx/YrNPaW2/fKIMBYmRbVZhLBMG/gf6rhWBKuCei/xPQvqtv/6ljy6z6B22kaKNPoRAtR6/6oEKKalb0B0FyXNWsDyo5geOqb6m4j6ucplTTYogpek3LjOp9LbwsJKDTuN7X+bz9AqhZx44d6n3xdBo2W4X9CPW+ePwa1P5UAdcTnl6ec00cjNqkSqgP7AdQgjzjegPsB+cB8kS9r479cB80Ur2vZ8CehkEjX887ShkoeGT5+X1H5EIu+Q/Lr/0zMlOW3RQKmQJzQ5nEcPlizQ4A",
"s:Smithing": "data:image/webp;base64,UklGRo4AAABXRUJQVlA4TIEAAAAvEoAEECcgICFTnlggAoEUh7LEhNnGsU1jzxO5+Q8A/tTZwEEkSYGz54ClMMAmBnIXAxTr3xT8a4jo/wSQeFwDJHmYth3H3LY7sP4q2xkvBtZXtWvnjqNqZ8XvM4/OmKIkBTA7KBEAiaYKXJvyYarGpSm345hZ9gDQpCw7LnrgNQAA",
"s:Prayer": "data:image/webp;base64,UklGRooAAABXRUJQVlA4TH4AAAAvFoAFECcgECD8v1mwYEdN2wZM+fPrt5koatsGavnzO/cckfkPAIC/xKcOGMS2KuXRAIYEfymgN4Ej/Uu5myCi/xOgo+tusx94izszb2wTeyVqknYSVRPSJI+q6itkqPXjCnTzADqQISkAKk3HgD1N5wuYXnFS72ixO+011yk=",
"s:Farming": "data:image/webp;base64,UklGRvgAAABXRUJQVlA4TOsAAAAvGIAFEGegppEU6KrjBzn410KFIzWRbDU///ITO7zg3wI1LtKYjSTj/5EakVQhmtK8fP4DAADeuXyE5BdndKQohr9kN+Pt17kNgFrbtmtlnw7O/jm4nHMNv4D89SfqfJ/FYZ/jPof7DVAC7nV1z2VQQkT/JwAmScTpPxOJqCcvlVgd0HIkFZIGBSnPP82iAOqqmj795vlEgKfHij5t83zSEuDjJOruj5t1VQC9lNVdM588VQHoI43qgwB4KhtuWwkqFt8F0IhcgtO/MMDWfWU+qW6PAY3lmgCgRp/yl6rAugaw+Z35mkSgpAAAAA==",
"s:Herblore": "data:image/webp;base64,UklGRo4AAABXRUJQVlA4TIIAAAAvGAAEEB8gEEjypxlg0EkQCBD4fzb/AfDWwFFt22pzQhJ+prESCWWGcWPim+iXUHivImKhZIUpZCKi/xMAaUTzmDTMddnyYHWzGw/kbtXDyM1K2xu7XzF2nkx+hVNPsl+xUU+0KA7qbfRfaOatGxNajZhU3rlG4N75xIPWzRqAXh8A",
"s:Mining": "data:image/webp;base64,UklGRpQAAABXRUJQVlA4TIgAAAAvFoAFEB9AkG0bGtj2CwRSnNEWCwTIEENOzH8AsOcNzmrbWqLzfR9SgHGr8kKMBvAOLCrQYNzaeJPvL06IiP4HMlEg/6w1Vq8si66unf2zuxcqSfbeAGzkOvDKFHCpPRMfZGd9iLuvEVy8mpIRLJAR4lWxqpYgvnSruAsv/+JVTwVWbYGQBhAA",
"s:Magic": "data:image/webp;base64,UklGRqQAAABXRUJQVlA4TJgAAAAvGIAFEC9AmG2c6mtKZ3UE2bapeszkMieQtNlSv8jrDuY/AE50+3yBg0h26+aJgZ5SBBICzSuC1hAc/mD8wRDR/wkAAKfh7MwrZVxQFXZqZZ68pbqQVDxwiZ23ntZJT0thJ0l5IG+ApXjoJWzji350wsmvpHd8mEZxjDHniExrSf8x38rDmplh3OQa8KUWEk6tFTQAzj0AAA==",
"s:Crafting": "data:image/webp;base64,UklGRpwAAABXRUJQVlA4TI8AAAAvF0AFECegoG0bNtTD6mxCAsIWq/y/oZBN2iRzzu39hfkPAOAUe/+AQSRbQe43eCcUkAYOCZihfyowQ0T/hQSJBr4AQCwgHm0BRx31AsdztHuRdxRk7e1F1g/oD/maawt5h1PsxcEsIpxwreO5ytfeUZez+Zzlm0aFw4J4CWR7S1YvnA0Ad5HpUSxi8bP8DAA=",
"s:Thieving": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4TDsAAAAvGAADEA8QMQHzHww2kWxFmh8RIgEpGLusIQUJG947NiL6H8vEaeV18iulHZHbjtRW5H+HGr/yOsGABgA=",
"s:Ranged": "data:image/webp;base64,UklGRsIAAABXRUJQVlA4TLUAAAAvFoAFEC9AkG0zgiGN6JaXJNK2GZ2X2bh/QScE2TYbxjjvfYb5DwB46sVdH0BoJMmRlM2gawyA20NwbwC0VAfADX8wazBE9H8CElIK9qUsewQS5bLtQQ3StlTWa0A9FciaglwB6UcAvOaua5cryIcdAK9JdnvscsVDqgNes4Mcu/wPyJPPPEk9tOLotnVeEznI7aeRK8rBbbs3eM0aoMfWIJcHoC2A1zOAbADpsYsdtTtNxwUEAA==",
"s:Slayer": "data:image/webp;base64,UklGRvQAAABXRUJQVlA4TOgAAAAvFsAFEEegJgAShv6RaAIfDVy/Ncg0IJz655FAC6cJQVEbKdBe/p/YQgIYgcx/AADw/1FRLPa6nWSoDZAjSXLj9HiwA/1Fx8KAC/lexMAAdQYcxfKt+dak3xA2RPR/ArCqgmUV969Lbp9+/Feyst8A3X/9K1Z3+y9Zce/7/ZbzPp2p6vXtfbcXwJllMZY6C57XGIMq4Iz5NcbaBAje8odYkBkQyPw91km9NDyWTJqZ56UhkzoDevOeqmQr6M3IPqM2GfqLkVqz9630l86TZGBYaT2ZibtcjK2ZhV7QXzqzvO+yHHA6d6oC",
"s:Fletching": "data:image/webp;base64,UklGRqAAAABXRUJQVlA4TJMAAAAvGAAGEC9AkG0zgiGN6JaXJNK2GZ2X2bh/QScE2TYbxjjvfYb5DwB46sVdHziIJEmKuh1MsyBgZxWwDrhHAP7dXPTxC4jov9q2bRillyn5Ai5BbEndJFKbMYu26Dls0ZIhOvMvxseJIiK+9EgAq+jR9/6i7z0hat2MywRIBc6IyE5HQs3Grev23EJtC0QdDr8EggMA",
"s:Woodcutting": "data:image/webp;base64,UklGRqIAAABXRUJQVlA4TJYAAAAvEUAFEC9AIEAR/n8xwAb7CLONU/1O44SObNIm6dj/3y2d/wDguRZ/ZQMHkSSF0Z4Dln8M3CkgiwEqKyHvXwx5DxH9nwCgkQwAYGUSQJuV2QFQquxEm7oyswdVeWVmzKOu4pSkUvXjllafsiyvTt1ausXGvfzZDID21wGgbT8D5/aPf0a8PQNvfmvbIw7aPx7bfsbBEwA=",
"s:Cooking": "data:image/webp;base64,UklGRpoAAABXRUJQVlA4TI4AAAAvEgAFEC+gkG0E6PyZXoNDOR01bRsw4Q+sBPovJgQCFMUg/4/YM/8BAPwfPVUtBQe17bbNE4PhEkgoyAyqAFjiD8YDQ0T/JwBMmOvpZmoz98MBDnc/bdBB9tSWaFVlj2joXZkZYWD3YALclT0E0PvKHgZYZWY0QWvo0bgXIav/cOU4VE10uDJ/cNdUQG0K",
"s:Fishing": "data:image/webp;base64,UklGRrAAAABXRUJQVlA4TKMAAAAvF4AFECcgECBDTgghECBTDiyooaZtAzaUUum75j8AoH8ZZnAQ21YQ3d+AKxRYGjCfAg6/fyl1M0T0fwIAVF7V37xCxd81p/PK7NGclzo1g6bQjLaC75b/YEBTA3zQqtS7BoBVo+rF2nnXuDuA2euMfLj6qtwpgOvszBOPlZV5RG2rdnaDu4a1M9eAlVXVdQntVKW0E4BrG7TxYGVAk6cn+NMvAA==",
"s:Sailing": "data:image/webp;base64,UklGRrgAAABXRUJQVlA4TKwAAAAvFoAFECcgECBDSthCIEAZa0iYhTDbOLZh7HlQN/8BAP9rowGD2Lai3N/gP/wFWAq4FEB+/1Jih4j+TwD/Mr4SeMZmpnGW13BxLmPaNFdQr2DGbcrA61JehfkE+LWGDPUAZhbAj804NgLPtgzqAcyhK2zjWagrqMuYw/Br41nAW6HeMYcBEv5mFvb+5mM/zGyGS/qMK8wz49OuFTqXAKnd991f46vWisoOyVwA",
"s:Hunter": "data:image/webp;base64,UklGRqQAAABXRUJQVlA4TJcAAAAvFYAFEDegtm0bNmWvqWNX1LYNVABVv8c2/jAnpY2kwLl7FRIU8x8AKCf9XpFaclV/4CCSJEmpAQPdcYMTEDBB42AN4F/GfRYi+j8BAIU4vaJm6mia6Xv63irgeSJ4HCG0KQdTao0ZK1bjQqW8JsVe6VlH87NXYRf/lFJKNubAO6cwk3TJgFayir2SZLvw7qPv+sQH2HYBAA=="
};
