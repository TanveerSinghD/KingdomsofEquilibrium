import { useCallback, useMemo, useState } from "react";
import { DEFAULT_ACTION } from "../game/constants";
import { resolveTurn } from "../game/engine/turnResolver";
import { GameState, PlayerAction, TurnResult } from "../game/types";
import { clamp } from "../game/utils/math";

export type PlayerActionDraft = Omit<PlayerAction, "reserveSpend"> & { reserveSpend: string };

export const useTurn = (state: GameState) => {
  const [actions, setActions] = useState<PlayerActionDraft>({
    ...DEFAULT_ACTION,
    reserveSpend: DEFAULT_ACTION.reserveSpend.toString(),
  });

  const buildPlayerAction = useCallback(
    (draft: PlayerActionDraft): PlayerAction => {
      const parsed = Number.parseInt(draft.reserveSpend, 10);
      const safeReserve = Number.isFinite(parsed) ? clamp(parsed, 0, state.resources.gold) : 0;

      return {
        focus: draft.focus,
        military: draft.military,
        diplomacy: draft.diplomacy,
        reserveSpend: safeReserve,
      };
    },
    [state.resources.gold],
  );

  const updateAction = useCallback(<K extends keyof PlayerActionDraft>(key: K, value: PlayerActionDraft[K]) => {
    setActions((prev) => ({ ...prev, [key]: value }));
  }, []);

  const normalizeReserve = useCallback(() => {
    setActions((prev) => {
      const normalized = buildPlayerAction(prev);
      return { ...prev, reserveSpend: normalized.reserveSpend.toString() };
    });
  }, [buildPlayerAction]);

  const resetActions = useCallback(
    () =>
      setActions({
        ...DEFAULT_ACTION,
        reserveSpend: DEFAULT_ACTION.reserveSpend.toString(),
      }),
    [],
  );

  const preview: TurnResult = useMemo(() => resolveTurn(state, buildPlayerAction(actions)), [state, actions, buildPlayerAction]);

  const resolveActions = useCallback((): PlayerAction => {
    const resolved = buildPlayerAction(actions);
    setActions((prev) => ({ ...prev, reserveSpend: resolved.reserveSpend.toString() }));
    return resolved;
  }, [actions, buildPlayerAction]);

  return { actions, setActions, updateAction, resetActions, preview, normalizeReserve, resolveActions };
};
