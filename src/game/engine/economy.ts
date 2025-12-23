import {
  BASE_FOOD_PER_CIVILIAN,
  BASE_FOOD_PER_MILITARY,
  BASE_GOLD_PER_CIVILIAN,
  DIPLOMACY_RULES,
  FOCUS_EFFECTS,
  FOOD_CONSUMPTION_PER_PERSON,
  GOLD_UPKEEP_PER_MILITARY,
  MORALE_TO_GROWTH_RATIO,
  MILITARY_RULES,
  RESERVE_TO_MORALE_RATIO,
} from "../constants";
import { EventLogEntry, GameState, PlayerAction, Resources } from "../types";
import { clamp, roundTo } from "../utils/math";

export interface EconomyResolution {
  resourceDelta: Resources;
  populationDelta: { civilians: number; military: number };
  militaryStrengthDelta: number;
  reputationDelta: number;
  unrestDelta: number;
  log: EventLogEntry[];
}

export const resolveEconomy = (state: GameState, actions: PlayerAction): EconomyResolution => {
  const focus = FOCUS_EFFECTS[actions.focus];
  const moraleFactor = clamp(1 + (state.resources.morale - 50) / 120, 0.6, 1.6);
  const foodProduction =
    (state.population.civilians * BASE_FOOD_PER_CIVILIAN +
      state.population.military * BASE_FOOD_PER_MILITARY) *
    (1 + focus.food) *
    moraleFactor;

  const foodConsumption = (state.population.civilians + state.population.military) * FOOD_CONSUMPTION_PER_PERSON;
  const foodDelta = roundTo(foodProduction - foodConsumption, 2);

  const goldIncome = state.population.civilians * BASE_GOLD_PER_CIVILIAN * (1 + focus.gold) + Math.max(0, state.reputation) * 0.25;
  const diplomacyRule = DIPLOMACY_RULES[actions.diplomacy];
  const militaryRule = MILITARY_RULES[actions.military];
  const reserveSpend = Math.max(0, Math.min(actions.reserveSpend, state.resources.gold));
  const goldExpenses = state.population.military * GOLD_UPKEEP_PER_MILITARY + militaryRule.goldCost + reserveSpend + Math.max(diplomacyRule.goldImpact, 0);
  const goldDelta = roundTo(goldIncome - goldExpenses + Math.min(0, diplomacyRule.goldImpact), 2);

  const moraleDeltaFromFood = foodDelta < -5 ? -4 : foodDelta > 6 ? 3 : foodDelta > 0 ? 1 : -1;
  const moraleDelta =
    moraleDeltaFromFood +
    focus.morale * 8 +
    militaryRule.morale +
    diplomacyRule.morale +
    roundTo(reserveSpend * RESERVE_TO_MORALE_RATIO, 2);

  const reputationDelta = roundTo(diplomacyRule.reputation + focus.reputation * 18, 2);

  const growthModifier = 1 + state.resources.morale * MORALE_TO_GROWTH_RATIO;
  const populationGrowth = Math.floor(state.population.civilians * state.population.growthRate * growthModifier);
  const starvationLoss = foodDelta < 0 ? Math.ceil(Math.abs(foodDelta) * 0.18) : 0;
  const civiliansDelta = populationGrowth - starvationLoss;
  const militaryDelta = militaryRule.newUnits;

  const militaryStrengthDelta = roundTo(militaryRule.strengthGain + focus.military * 12, 2);
  const unrestDelta = foodDelta < 0 ? 3 : -1 + diplomacyRule.unrest;

  const log: EventLogEntry[] = [];
  if (foodDelta < 0) {
    log.push({
      id: `food-shortage-${state.season}`,
      title: "Supply Strain",
      detail: "Food stores dwindled; people are uneasy.",
      type: "warning",
      impact: { resources: { food: foodDelta } },
    });
  }

  if (goldDelta < 0) {
    log.push({
      id: `gold-drain-${state.season}`,
      title: "Treasury Strain",
      detail: "Upkeep and policies exceeded revenue.",
      type: "warning",
      impact: { resources: { gold: goldDelta } },
    });
  }

  if (actions.military === "train") {
    log.push({
      id: `training-${state.season}`,
      title: "Troops Trained",
      detail: "Drills increased unit readiness.",
      type: "info",
      impact: { militaryStrength: militaryStrengthDelta },
    });
  }

  return {
    resourceDelta: {
      food: foodDelta,
      gold: goldDelta,
      morale: roundTo(moraleDelta, 2),
    },
    populationDelta: {
      civilians: civiliansDelta,
      military: militaryDelta,
    },
    militaryStrengthDelta,
    reputationDelta,
    unrestDelta,
    log,
  };
};
