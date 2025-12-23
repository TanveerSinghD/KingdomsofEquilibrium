import { AIDecision, GameState, Neighbor } from "../types";
import { createRandom, RandomSeries } from "../utils/random";
import { clamp } from "../utils/math";

const pickNeighbor = (neighbors: Neighbor[], rng: RandomSeries) => {
  const sorted = [...neighbors].sort((a, b) => a.attitude - b.attitude);
  const candidates = sorted.slice(0, Math.min(2, sorted.length));
  return rng.pick(candidates);
};

const decideIntent = (playerStrength: number, neighbor: Neighbor) => {
  const strengthRatio = playerStrength / Math.max(neighbor.strength, 1);

  if (neighbor.attitude < -10 && strengthRatio < 1.2) return "raid";
  if (neighbor.attitude > 20 && neighbor.prosperity > 40) return "trade";
  return "fortify";
};

export const planAIDecision = (state: GameState, seedOverride?: number): AIDecision => {
  const rng = createRandom(seedOverride ?? state.seed + state.season);
  const neighbor = pickNeighbor(state.neighbors, rng);
  const intent = decideIntent(state.militaryStrength, neighbor);

  if (intent === "raid") {
    const raidStrength = clamp(Math.round((neighbor.strength / 10) * rng.next() + 4), 3, 12);
    return {
      neighborId: neighbor.id,
      intent,
      description: `${neighbor.name} raids border villages.`,
      impact: {
        resources: { food: -raidStrength, gold: -raidStrength },
        militaryStrength: -raidStrength + 1,
        reputation: -4,
        unrest: 4,
      },
    };
  }

  if (intent === "trade") {
    const tradeValue = clamp(Math.round(neighbor.prosperity * 0.08 + rng.next() * 6), 4, 18);
    return {
      neighborId: neighbor.id,
      intent,
      description: `${neighbor.name} seeks seasonal trade.`,
      impact: {
        resources: { gold: tradeValue, food: Math.round(tradeValue * 0.5) },
        reputation: 3,
        unrest: -2,
      },
    };
  }

  return {
    neighborId: neighbor.id,
    intent,
    description: `${neighbor.name} fortifies their borders.`,
    impact: {
      militaryStrength: -1,
      reputation: -1,
      unrest: 1,
    },
  };
};
