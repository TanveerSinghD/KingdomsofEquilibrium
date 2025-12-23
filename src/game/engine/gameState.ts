import { BASE_EVENT_LOG, BASE_STATE, MAX_LOG_ENTRIES, MAX_MORALE, MAX_UNREST, MIN_MORALE, MIN_UNREST, SEASONS } from "../constants";
import { EventLogEntry, GameState } from "../types";
import { clamp } from "../utils/math";

export const createInitialState = (seed?: number): GameState => {
  const initialSeed = seed ?? Math.floor(Date.now() % 1000000);

  return {
    ...BASE_STATE,
    seed: initialSeed,
    eventLog: [...BASE_EVENT_LOG],
  };
};

export const getSeasonLabel = (season: number) => {
  const seasonIndex = (season - 1) % SEASONS.length;
  const year = Math.floor((season - 1) / SEASONS.length) + 1;
  return `${SEASONS[seasonIndex]} · Year ${year}`;
};

export const pushLog = (existing: EventLogEntry[], entries: EventLogEntry[]) => {
  const next = [...existing, ...entries];
  return next.slice(-MAX_LOG_ENTRIES);
};

export const clampState = (state: GameState): GameState => {
  const morale = clamp(state.resources.morale, MIN_MORALE, MAX_MORALE);
  const unrest = clamp(state.unrest, MIN_UNREST, MAX_UNREST);

  return {
    ...state,
    resources: {
      ...state.resources,
      morale,
      food: Math.max(0, state.resources.food),
      gold: Math.max(0, state.resources.gold),
    },
    unrest,
    population: {
      ...state.population,
      civilians: Math.max(0, state.population.civilians),
      military: Math.max(0, state.population.military),
    },
    militaryStrength: Math.max(0, state.militaryStrength),
    reputation: clamp(state.reputation, -100, 100),
  };
};
