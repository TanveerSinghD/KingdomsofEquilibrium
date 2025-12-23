import { describe, expect, it } from "vitest";
import { DEFAULT_ACTION } from "../game/constants";
import { resolveTurn } from "../game/engine/turnResolver";
import { createInitialState } from "../game/engine/gameState";

describe("turn resolver", () => {
  it("advances season and logs summary", () => {
    const initial = createInitialState(100);
    const result = resolveTurn(initial, DEFAULT_ACTION);

    expect(result.state.season).toBe(initial.season + 1);
    expect(result.summary.events.length).toBeGreaterThan(0);
  });

  it("is deterministic for the same input", () => {
    const initial = createInitialState(99);
    const first = resolveTurn(initial, DEFAULT_ACTION);
    const second = resolveTurn(initial, DEFAULT_ACTION);

    expect(first.state.resources).toEqual(second.state.resources);
    expect(first.state.population).toEqual(second.state.population);
    expect(first.summary.deltas).toEqual(second.summary.deltas);
  });
});
