import { useCallback, useMemo, useState } from "react";
import { createInitialState } from "../game/engine/gameState";
import { resolveTurn } from "../game/engine/turnResolver";
import { GameState, PlayerAction, TurnSummary } from "../game/types";

export const useGameState = () => {
  const [state, setState] = useState<GameState>(() => createInitialState());
  const [history, setHistory] = useState<GameState[]>([]);
  const [lastSummary, setLastSummary] = useState<TurnSummary | null>(null);

  const canUndo = history.length > 0;

  const advanceTurn = useCallback((actions: PlayerAction) => {
    setState((prev) => {
      const result = resolveTurn(prev, actions);
      setHistory((existing) => [...existing.slice(-9), prev]);
      setLastSummary(result.summary);
      return result.state;
    });
  }, []);

  const undo = useCallback(() => {
    setHistory((prev) => {
      if (!prev.length) return prev;
      const restored = prev[prev.length - 1];
      setState(restored);
      setLastSummary(null);
      return prev.slice(0, -1);
    });
  }, []);

  const reset = useCallback(() => {
    setState(createInitialState());
    setHistory([]);
    setLastSummary(null);
  }, []);

  const loadState = useCallback((nextState: GameState) => {
    setState(nextState);
    setHistory([]);
    setLastSummary(null);
  }, []);

  const derived = useMemo(
    () => ({
      populationTotal: state.population.civilians + state.population.military,
    }),
    [state.population.civilians, state.population.military],
  );

  return {
    state,
    advanceTurn,
    undo,
    reset,
    canUndo,
    loadState,
    lastSummary,
    derived,
  };
};
