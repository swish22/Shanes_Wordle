export const WORD_LIST_5 = [
  "APPLE",
  "BREAD",
  "CRANE",
  "DREAM",
  "EAGLE",
  "FLAME",
  "GRAPE",
  "HOUSE",
  "INPUT",
  "JUICE",

  "KNIFE",
  "LIGHT",
  "MONEY",
  "NURSE",
  "OCEAN",
  "PLANT",
  "QUEEN",
  "RIVER",
  "STONE",
  "TRAIN",

  "UNITY",
  "VALUE",
  "WATER",
  "XENON",
  "YOUTH",
  "ZEBRA",

  "ANGRY",
  "BRICK",
  "CHAIR",
  "DELTA",
  "ENJOY",
  "FORCE",
  "GIANT",
  "HAPPY",
  "IDEAL",
  "JELLY",

  "KOALA",
  "LEMON",
  "MAGIC",
  "NINJA",
  "OPERA",
  "PRIDE",
  "QUICK",
  "ROBOT",

  "CHILI",
  "BLACK",
  "WHITE",
  "GREEN",
  "TOOLS",
  "SEVEN",
  "SITAR",
  "FLUTE",
  "DEALS",
  "POINT",
  "CHOKE",
  "CACHE",
  "MACRO",
  "PECAN",
  "CHEST",
  "DRAIN"
  

];

export const WORD_LIST_3 = [
    "FIT",
    "HIT",
    "SIT",
    "TOP",
    "WHY",
    "POP",
    "MOP",
    "SOW",
    "MOW",
    "SKY",
    "FLY",
    "DRY",
    "SKI"

]

export const WORD_LIST_4= [
    "FOUR",
    "FIVE",
    "LOCK",
    "TOPS",
    "WAIT",
    "HOPE",
    "NOPE",
    "SHOP",
    "WAIT",
    "MATE",
    "RATE",
    "GATE",
    "TRAP",
    "SHIP",

    "ROPE",
    "ZERO",
    "HERO",
    "TOUR",
    "DOVE",
    "NINE",
    "THAI",
    "LUCK"
    


]

export function getDailyWord() {
  const startDate = new Date(2026, 0, 3); // Jan 3, 2026
  const today = new Date();

  const diffTime = today - startDate;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  return WORD_LIST[diffDays % WORD_LIST.length];
}
