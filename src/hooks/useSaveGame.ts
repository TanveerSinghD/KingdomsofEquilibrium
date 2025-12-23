import { useCallback, useEffect, useState } from "react";
import { GameState } from "../game/types";
import { createStorageClient } from "../game/utils/storage";

const storage = createStorageClient("kingdoms-of-equilibrium");

export const useSaveGame = (state: GameState, loadState: (state: GameState) => void) => {
  const [hasSave, setHasSave] = useState(false);

  useEffect(() => {
    const saved = storage.load<GameState>("save");
    if (saved) setHasSave(true);
  }, []);

  const saveGame = useCallback(() => {
    storage.save("save", state);
    setHasSave(true);
  }, [state]);

  const loadGame = useCallback(() => {
    const saved = storage.load<GameState>("save");
    if (saved) {
      loadState(saved);
      setHasSave(true);
    }
  }, [loadState]);

  const clearSave = useCallback(() => {
    storage.clear("save");
    setHasSave(false);
  }, []);

  return { saveGame, loadGame, clearSave, hasSave };
};
