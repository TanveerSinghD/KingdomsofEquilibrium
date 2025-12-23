import { WORLD_EVENTS } from "../constants";
import { EventImpact, EventLogEntry, GameState } from "../types";
import { RandomSeries } from "../utils/random";

const EVENT_CHANCE = 0.65;

const applyVariance = (impact: EventImpact, rng: RandomSeries, variance: EventImpact["resources"]) => {
  if (!impact.resources || !variance) return impact;

  const nextResources = { ...impact.resources };

  Object.entries(variance).forEach(([key, varianceValue]) => {
    const typedKey = key as keyof NonNullable<EventImpact["resources"]>;
    const varianceAmount = varianceValue ?? 0;
    if (!varianceAmount) return;

    const delta = (rng.next() - 0.5) * 2 * varianceAmount;
    nextResources[typedKey] = (nextResources[typedKey] ?? 0) + Math.round(delta);
  });

  return { ...impact, resources: nextResources };
};

export const drawWorldEvent = (state: GameState, rng: RandomSeries): { impact: EventImpact | null; entry?: EventLogEntry } => {
  if (rng.next() > EVENT_CHANCE) return { impact: null };

  const totalWeight = WORLD_EVENTS.reduce((sum, event) => sum + event.weight, 0);
  const roll = rng.next() * totalWeight;

  let accumulator = 0;
  const chosen = WORLD_EVENTS.find((event) => {
    accumulator += event.weight;
    return roll <= accumulator;
  });

  if (!chosen) return { impact: null };

  const impactWithVariance = applyVariance(chosen.impact, rng, chosen.variance);
  const entry: EventLogEntry = {
    id: `${chosen.id}-${state.season}`,
    title: chosen.title,
    detail: chosen.description,
    type: impactWithVariance.resources && (impactWithVariance.resources.food ?? 0) < 0 ? "warning" : "info",
    impact: impactWithVariance,
  };

  return { impact: impactWithVariance, entry };
};
