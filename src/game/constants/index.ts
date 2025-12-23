import { EventLogEntry, FocusEffect, FocusType, GameState, PlayerAction, WorldEvent } from "../types";

export const MAX_LOG_ENTRIES = 28;
export const MAX_UNREST = 100;
export const MIN_UNREST = 0;
export const MAX_MORALE = 120;
export const MIN_MORALE = 0;

export const BASE_STATE: Omit<GameState, "seed" | "eventLog"> = {
  season: 1,
  resources: {
    food: 120,
    gold: 80,
    morale: 62,
  },
  population: {
    civilians: 140,
    military: 25,
    growthRate: 0.03,
  },
  militaryStrength: 55,
  reputation: 10,
  unrest: 8,
  neighbors: [
    { id: "a", name: "Northreach", attitude: 10, strength: 52, prosperity: 48 },
    { id: "b", name: "Sunspire", attitude: 22, strength: 40, prosperity: 55 },
  ],
};

export const DEFAULT_ACTION: PlayerAction = {
  focus: "balanced",
  military: "rest",
  diplomacy: "trade",
  reserveSpend: 8,
};

export const FOCUS_EFFECTS: Record<FocusType, FocusEffect> = {
  balanced: { food: 0, gold: 0, morale: 0, military: 0, reputation: 0 },
  agriculture: { food: 0.25, gold: -0.05, morale: 0.02, military: -0.02, reputation: 0 },
  commerce: { gold: 0.3, food: -0.05, morale: 0, military: 0, reputation: 0.02 },
  military: { military: 0.2, food: -0.08, gold: -0.02, morale: -0.02, reputation: 0.01 },
  diplomacy: { reputation: 0.06, food: 0, gold: 0.05, morale: 0.02, military: -0.03 },
  culture: { morale: 0.08, food: -0.04, gold: -0.04, military: 0, reputation: 0.02 },
};

export const MILITARY_RULES = {
  recruit: { goldCost: 10, newUnits: 6, morale: -2, strengthGain: 5 },
  train: { goldCost: 12, newUnits: 0, morale: 1, strengthGain: 8 },
  rest: { goldCost: 4, newUnits: 0, morale: 2, strengthGain: 3 },
};

export const DIPLOMACY_RULES = {
  appease: { goldImpact: -6, reputation: 6, morale: -1, unrest: -2 },
  trade: { goldImpact: 5, reputation: 2, morale: 1, unrest: -1 },
  threaten: { goldImpact: 2, reputation: -4, morale: 0, unrest: 3 },
};

export const RESERVE_TO_MORALE_RATIO = 0.4;
export const MORALE_TO_GROWTH_RATIO = 0.002;
export const BASE_FOOD_PER_CIVILIAN = 0.65;
export const BASE_FOOD_PER_MILITARY = 0.25;
export const FOOD_CONSUMPTION_PER_PERSON = 0.55;
export const BASE_GOLD_PER_CIVILIAN = 0.3;
export const GOLD_UPKEEP_PER_MILITARY = 0.25;

export const WORLD_EVENTS: WorldEvent[] = [
  {
    id: "bountiful-harvest",
    title: "Bountiful Harvest",
    description: "The fields thrive, delivering unexpected abundance.",
    weight: 0.18,
    impact: { resources: { food: 22, morale: 3 } },
    variance: { food: 6, morale: 1 },
  },
  {
    id: "bandit-ambush",
    title: "Bandit Ambush",
    description: "Caravans were struck by bandits on remote roads.",
    weight: 0.15,
    impact: { resources: { gold: -12, food: -6 }, militaryStrength: -4, unrest: 3 },
    variance: { gold: 4 },
  },
  {
    id: "migration-wave",
    title: "Migration Wave",
    description: "Refugees seek shelter and opportunities within your walls.",
    weight: 0.12,
    impact: { civilians: 10, resources: { morale: 2 } },
    variance: { morale: 1 },
  },
  {
    id: "plague-ripples",
    title: "Plague Ripples",
    description: "Illness spreads through crowded districts.",
    weight: 0.07,
    impact: { civilians: -12, militaryUnits: -2, resources: { morale: -6 } },
  },
  {
    id: "diplomatic-gift",
    title: "Diplomatic Gift",
    description: "An ally sends tribute to strengthen ties.",
    weight: 0.1,
    impact: { resources: { gold: 14, morale: 3 }, reputation: 5 },
    variance: { gold: 6 },
  },
];

export const SEASONS = ["Spring", "Summer", "Autumn", "Winter"];

export const BASE_EVENT_LOG: EventLogEntry[] = [
  { id: "intro-1", title: "A Delicate Balance", detail: "Your advisors await your command for the coming season.", type: "info" },
];
