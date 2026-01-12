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
  "DRAIN",
  "WHALE",

  "ALARM",
  "BLOOM",
  "CLOUD",
  "CORAL",
  "CROWN",
  "DANCE",
  "EARTH",
  "FROST",
  "GHOST",
  "HEART",

  "IRONY",
  "LASER",
  "MAPLE",
  "METAL",
  "MOTOR",
  "MOUSE",
  "NOVEL",
  "PANEL",
  "PEARL",
  "PILOT",

  "PLAIN",
  "SCALE",
  "SHARK",
  "SMILE",
  "SOUND",
  "SPEED",
  "STEAM",
  "SUGAR",
  "SWORD",
  "TIRED"

];

export const WORD_LIST_3 = [
  "FIT", "HIT", "SIT", "TOP", "WHY", "POP", "MOP", "SOW", "MOW",
  "SKY", "FLY", "DRY", "SKI",

  "CAT", "DOG", "RAT", "BAT", "HAT", "MAT",
  "SUN", "MOON", "DAY",
  "RED", "TAN", "INK",
  "CUP", "PEN", "KEY",
  "BOX", "BAG", "JAR",
  "CAR", "VAN", "BUS",
  "NET", "WEB", "LOG",
  "ICE", "OIL", "JET"
];

export const WORD_LIST_4 = [
  "FOUR", "FIVE", "LOCK", "TOPS", "WAIT", "HOPE", "NOPE", "SHOP",
  "MATE", "RATE", "GATE", "TRAP", "SHIP",

  "ROPE", "ZERO", "HERO", "TOUR", "DOVE", "NINE", "THAI", "LUCK",
  "ORCA", "SPOT",

  "WIND", "FIRE", "WATER", "ROCK",
  "TREE", "LEAF", "ROOT",
  "STAR", "MOON", "DARK",
  "FAST", "SLOW",
  "PLAY", "GAME",
  "CODE", "DATA",
  "PATH", "TURN", "DATE"
];

export function getDailyWord() {
  const startDate = new Date(2026, 0, 3); // Jan 3, 2026
  const today = new Date();

  const diffTime = today - startDate;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  return WORD_LIST[diffDays % WORD_LIST.length];
}
