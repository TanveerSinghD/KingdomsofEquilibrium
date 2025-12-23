import { ChangeEvent } from "react";
import { PlayerActionDraft } from "../../hooks/useTurn";

const focusOptions: { value: PlayerAction["focus"]; label: string }[] = [
  { value: "balanced", label: "Balanced" },
  { value: "agriculture", label: "Agriculture" },
  { value: "commerce", label: "Commerce" },
  { value: "military", label: "Military" },
  { value: "diplomacy", label: "Diplomacy" },
  { value: "culture", label: "Culture" },
];

const militaryOptions: { value: PlayerAction["military"]; label: string }[] = [
  { value: "rest", label: "Rest" },
  { value: "train", label: "Train" },
  { value: "recruit", label: "Recruit" },
];

const diplomacyOptions: { value: PlayerAction["diplomacy"]; label: string }[] = [
  { value: "trade", label: "Trade" },
  { value: "appease", label: "Appease" },
  { value: "threaten", label: "Threaten" },
];

interface ActionPanelProps {
  actions: PlayerActionDraft;
  onChange: <K extends keyof PlayerActionDraft>(key: K, value: PlayerActionDraft[K]) => void;
  onReserveBlur: () => void;
  onCommit: () => void;
  onReset: () => void;
  onUndo: () => void;
  disableUndo: boolean;
  onSave: () => void;
  onLoad: () => void;
  hasSave: boolean;
}

const ActionPanel = ({
  actions,
  onChange,
  onReserveBlur,
  onCommit,
  onReset,
  onUndo,
  disableUndo,
  onSave,
  onLoad,
  hasSave,
}: ActionPanelProps) => {
  const handleNumber = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.value;
    if (next === "" || /^\d+$/.test(next)) {
      onChange("reserveSpend", next);
    }
  };

  return (
    <div className="panel">
      <div className="section-title">Stewardship</div>
      <div className="controls">
        <div className="control-row">
          <label htmlFor="focus">Focus</label>
          <select id="focus" value={actions.focus} onChange={(e) => onChange("focus", e.target.value as PlayerAction["focus"])}>
            {focusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="control-row">
          <label htmlFor="military">Military Posture</label>
          <select
            id="military"
            value={actions.military}
            onChange={(e) => onChange("military", e.target.value as PlayerAction["military"])}
          >
            {militaryOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="control-row">
          <label htmlFor="diplomacy">Diplomacy</label>
          <select
            id="diplomacy"
            value={actions.diplomacy}
            onChange={(e) => onChange("diplomacy", e.target.value as PlayerAction["diplomacy"])}
          >
            {diplomacyOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="control-row">
          <label htmlFor="reserveSpend">Reserve Spend (gold → morale)</label>
          <input id="reserveSpend" type="text" inputMode="numeric" value={actions.reserveSpend} onChange={handleNumber} onBlur={onReserveBlur} />
        </div>
      </div>

      <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem", flexWrap: "wrap" }}>
        <button onClick={onCommit}>Resolve Turn</button>
        <button className="secondary" onClick={onReset}>
          Reset Actions
        </button>
        <button className="secondary" onClick={onUndo} disabled={disableUndo}>
          Undo Turn
        </button>
        <button className="secondary" onClick={onSave}>
          Save
        </button>
        <button className="secondary" onClick={onLoad} disabled={!hasSave}>
          Load
        </button>
      </div>
    </div>
  );
};

export default ActionPanel;
