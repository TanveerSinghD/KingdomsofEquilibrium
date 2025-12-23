# Kingdoms of Equilibrium

A portfolio-grade React + TypeScript project for a deterministic, turn-based strategy simulation. Game logic is completely decoupled from UI; the UI is declarative and reads state via hooks that wrap pure domain services.

## What you'll get
- Deterministic seasons with seeded RNG so AI moves and world events are reproducible.
- Pure engine API exposed through hooks; UI is just a consumer with no hidden state.
- Undoable turns with previews before committing, plus portable saves.
- Balance and content are data-driven, making it easy to add resources, factions, or actions.

## Stack
- React 18 + TypeScript, built with Vite.
- Vitest for domain-focused tests (logic only, no React rendering).
- ESLint with `@typescript-eslint` to keep the engine and hooks tidy.

## Architecture
- **Domain first**: `src/game/engine` holds pure, side-effect-free logic (`turnResolver`, `economy`, `aiLogic`, `worldEvents`, `gameState`). Types live in `src/game/types`, shared balance in `src/game/constants`.
- **Deterministic systems**: RNG is seeded (`utils/random`) so world events and AI are reproducible. `turnResolver` is a pure function: `previous state + player actions -> next state + summary`.
- **State & persistence**: `useGameState` manages the live state, history (undo), and last summary. `useTurn` manages player decisions and previews outcomes without committing. `useSaveGame` wraps a storage client (`utils/storage`) so persistence can swap away from `localStorage`.
- **UI**: Pure presentational components consume hooks; no business logic in JSX. Layout is split into dashboard panels, action controls, summaries, and event log.
- **Extensibility**: Balance/config lives in `constants`. Adding resources, factions, or new actions only requires extending types and engine helpers, not UI rewrites. AI/world events are data-driven and deterministic.

## Running locally
```bash
npm install
npm run dev   # Vite dev server
npm run build # Production bundle
npm run preview # Serve the built app
npm run test  # Vitest (logic-only tests)
npm run lint  # ESLint + TypeScript rules
```

## Key files
- `src/game/engine/turnResolver.ts`: Single entry point for resolving a season.
- `src/game/engine/economy.ts`: Production/consumption, morale, unrest calculations.
- `src/game/engine/aiLogic.ts`: Deterministic neighbor posture logic.
- `src/game/engine/worldEvents.ts`: Weighted, deterministic seasonal events.
- `src/hooks/useGameState.ts`: Game lifecycle (advance, undo, reset, load).
- `src/hooks/useTurn.ts`: Player action state + preview.
- `src/hooks/useSaveGame.ts`: Save/load via storage abstraction.

## Testing philosophy
- Tests live in `src/tests` and target only domain logic (no React).
- Covered areas: economy deltas, AI intent selection, turn resolution determinism.

## Design notes
- UI aims for clarity with quick glances into resources, population, morale, and neighbor posture.
- Actions panel is the only stateful input; everything else is computed. Undo is history-based to keep the resolver pure.
- Performance: UI components are small and derive everything from hook outputs; no deep prop drilling or hidden state.

## How to play
- Start a new game to generate the deterministic world state; every run is reproducible from the same seed.
- Review dashboard panels for resources, population, morale, unrest, and neighbor posture before acting.
- Pick seasonal actions (e.g., invest, mobilize, tax) in the actions panel; use the preview to see projected deltas without committing.
- End the turn to resolve the season: the engine applies your choices, AI moves, and any world events, then shows a summary.
- Use undo to roll back the last season if the outcome is not what you want; redo by re-running the same choices.
- Balance growth and stability: avoid resource starvation, keep morale high to limit unrest, and watch neighbors before overextending.
- Save and load through the in-game controls; saves are portable because the resolver is deterministic.
