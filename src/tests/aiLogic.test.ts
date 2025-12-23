import { describe, expect, it } from "vitest";
import { planAIDecision } from "../game/engine/aiLogic";
import { GameState } from "../game/types";
import { createInitialState } from "../game/engine/gameState";

const buildState = (overrides: Partial<GameState>): GameState => ({
  ...createInitialState(7),
  ...overrides,
});

describe("ai decision making", () => {
  it("chooses to raid when hostile and stronger", () => {
    const state = buildState({
      militaryStrength: 40,
      neighbors: [{ id: "h", name: "Hostile", attitude: -30, strength: 70, prosperity: 30 }],
    });

    const decision = planAIDecision(state);
    expect(decision.intent).toBe("raid");
  });

  it("prefers trade with friendly prosperous neighbor", () => {
    const state = buildState({
      militaryStrength: 80,
      neighbors: [{ id: "f", name: "Friendly", attitude: 40, strength: 50, prosperity: 80 }],
    });

    const decision = planAIDecision(state);
    expect(decision.intent).toBe("trade");
  });
});
