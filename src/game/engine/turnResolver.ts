import { MAX_MORALE, MAX_UNREST, MIN_MORALE, MIN_UNREST } from "../constants";
import { AIDecision, EventImpact, GameState, PlayerAction, TurnResult } from "../types";
import { clamp } from "../utils/math";
import { createRandom } from "../utils/random";
import { resolveEconomy } from "./economy";
import { clampState, getSeasonLabel, pushLog } from "./gameState";
import { planAIDecision } from "./aiLogic";
import { drawWorldEvent } from "./worldEvents";

const applyImpact = (
  delta: { resources: Partial<EventImpact["resources"]>; civilians: number; militaryUnits: number; militaryStrength: number; reputation: number; unrest: number },
  impact: EventImpact | null,
) => {
  if (!impact) return delta;

  if (impact.resources) {
    delta.resources.food = (delta.resources.food ?? 0) + (impact.resources.food ?? 0);
    delta.resources.gold = (delta.resources.gold ?? 0) + (impact.resources.gold ?? 0);
    delta.resources.morale = (delta.resources.morale ?? 0) + (impact.resources.morale ?? 0);
  }

  delta.civilians += impact.civilians ?? 0;
  delta.militaryUnits += impact.militaryUnits ?? 0;
  delta.militaryStrength += impact.militaryStrength ?? 0;
  delta.reputation += impact.reputation ?? 0;
  delta.unrest += impact.unrest ?? 0;

  return delta;
};

const summarizeDeltas = (before: GameState, after: GameState) => ({
  resources: {
    food: clamp(after.resources.food - before.resources.food, -999, 999),
    gold: clamp(after.resources.gold - before.resources.gold, -999, 999),
    morale: clamp(after.resources.morale - before.resources.morale, MIN_MORALE - before.resources.morale, MAX_MORALE),
  },
  population: after.population.civilians + after.population.military - (before.population.civilians + before.population.military),
  militaryStrength: after.militaryStrength - before.militaryStrength,
  reputation: after.reputation - before.reputation,
});

export const resolveTurn = (state: GameState, actions: PlayerAction): TurnResult => {
  const rng = createRandom(state.seed + state.season * 3);
  const economy = resolveEconomy(state, actions);
  const aiDecision: AIDecision = planAIDecision(state);
  const worldEvent = drawWorldEvent(state, rng);

  const aggregateDelta = applyImpact(
    {
      resources: { ...economy.resourceDelta },
      civilians: economy.populationDelta.civilians,
      militaryUnits: economy.populationDelta.military,
      militaryStrength: economy.militaryStrengthDelta,
      reputation: economy.reputationDelta,
      unrest: economy.unrestDelta,
    },
    aiDecision.impact,
  );

  applyImpact(aggregateDelta, worldEvent.impact ?? null);

  const nextState: GameState = clampState({
    ...state,
    season: state.season + 1,
    seed: rng.currentSeed(),
    resources: {
      ...state.resources,
      food: state.resources.food + (aggregateDelta.resources.food ?? 0),
      gold: state.resources.gold + (aggregateDelta.resources.gold ?? 0),
      morale: state.resources.morale + (aggregateDelta.resources.morale ?? 0),
    },
    population: {
      ...state.population,
      civilians: state.population.civilians + aggregateDelta.civilians,
      military: state.population.military + aggregateDelta.militaryUnits,
    },
    militaryStrength: state.militaryStrength + aggregateDelta.militaryStrength,
    reputation: state.reputation + aggregateDelta.reputation,
    unrest: clamp(state.unrest + aggregateDelta.unrest, MIN_UNREST, MAX_UNREST),
    neighbors: state.neighbors,
    eventLog: pushLog(state.eventLog, [
      ...economy.log,
      {
        id: `ai-${state.season}`,
        title: "Neighbor Action",
        detail: aiDecision.description,
        type: aiDecision.intent === "raid" ? "threat" : "info",
        impact: aiDecision.impact,
      },
      ...(worldEvent.entry ? [worldEvent.entry] : []),
    ]),
  });

  const summary = {
    headline: `${getSeasonLabel(nextState.season)} outcomes`,
    deltas: summarizeDeltas(state, nextState),
    events: nextState.eventLog.slice(-3),
    aiIntent: aiDecision.description,
  };

  return {
    state: nextState,
    summary,
  };
};
