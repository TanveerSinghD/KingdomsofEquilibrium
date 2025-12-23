import ActionPanel from "./components/panels/ActionPanel";
import EventLogPanel from "./components/panels/EventLogPanel";
import SummaryPanel from "./components/panels/SummaryPanel";
import NeighborsPanel from "./components/dashboard/NeighborsPanel";
import PopulationPanel from "./components/dashboard/PopulationPanel";
import ResourceBoard from "./components/dashboard/ResourceBoard";
import { getSeasonLabel } from "./game/engine/gameState";
import { useGameState } from "./hooks/useGameState";
import { useSaveGame } from "./hooks/useSaveGame";
import { useTurn } from "./hooks/useTurn";

const App = () => {
  const { state, advanceTurn, undo, reset, canUndo, loadState, lastSummary } = useGameState();
  const { actions, updateAction, resetActions, preview, normalizeReserve, resolveActions } = useTurn(state);
  const { saveGame, loadGame, hasSave } = useSaveGame(state, loadState);

  const seasonLabel = getSeasonLabel(state.season);

  const commitTurn = () => {
    const resolved = resolveActions();
    advanceTurn(resolved);
    resetActions();
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Kingdoms of Equilibrium</h1>
          <p>Balance resources, diplomacy, and morale each season.</p>
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button className="secondary" onClick={reset}>
            New Campaign
          </button>
        </div>
      </header>

      <div className="layout-grid">
        <div className="stack">
          <ResourceBoard resources={state.resources} delta={preview.summary.deltas.resources} unrest={state.unrest} />
          <PopulationPanel
            population={state.population}
            militaryStrength={state.militaryStrength}
            reputation={state.reputation}
            seasonLabel={seasonLabel}
          />
          <NeighborsPanel neighbors={state.neighbors} />
        </div>

        <div className="stack">
          <ActionPanel
            actions={actions}
            onChange={updateAction}
            onReserveBlur={normalizeReserve}
            onCommit={commitTurn}
            onReset={resetActions}
            onUndo={undo}
            disableUndo={!canUndo}
            onSave={saveGame}
            onLoad={loadGame}
            hasSave={hasSave}
          />
          <SummaryPanel summary={lastSummary} />
          <EventLogPanel events={state.eventLog} />
        </div>
      </div>
    </div>
  );
};

export default App;
