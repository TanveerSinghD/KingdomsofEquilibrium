import { describe, expect, it } from "vitest";
import { DEFAULT_ACTION } from "../game/constants";
import { resolveEconomy } from "../game/engine/economy";
import { createInitialState } from "../game/engine/gameState";
import { PlayerAction } from "../game/types";

describe("economy resolver", () => {
  const baseState = createInitialState(42);

  it("increases food when focusing agriculture", () => {
    const balanced = resolveEconomy(baseState, DEFAULT_ACTION);
    const agricultureAction: PlayerAction = { ...DEFAULT_ACTION, focus: "agriculture" };
    const agriculture = resolveEconomy(baseState, agricultureAction);

    expect(agriculture.resourceDelta.food).toBeGreaterThan(balanced.resourceDelta.food);
  });

  it("spending reserves costs gold but boosts morale", () => {
    const spendAction: PlayerAction = { ...DEFAULT_ACTION, reserveSpend: 18 };
    const result = resolveEconomy(baseState, spendAction);

    expect(result.resourceDelta.gold).toBeLessThan(0);
    expect(result.resourceDelta.morale).toBeGreaterThan(0);
  });
});
