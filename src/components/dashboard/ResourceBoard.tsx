import { Resources } from "../../game/types";
import ProgressBar from "../ui/ProgressBar";

interface ResourceBoardProps {
  resources: Resources;
  delta?: Partial<Resources>;
  unrest: number;
}

const formatDelta = (value?: number) => {
  if (!value) return { label: "0", tone: "neutral" as const };
  const tone = value > 0 ? "positive" : "negative";
  const sign = value > 0 ? "+" : "";
  return { label: `${sign}${value.toFixed(1)}`, tone };
};

const ResourceBoard = ({ resources, delta, unrest }: ResourceBoardProps) => {
  const foodDelta = formatDelta(delta?.food);
  const goldDelta = formatDelta(delta?.gold);
  const moraleDelta = formatDelta(delta?.morale);

  return (
    <div className="panel">
      <div className="section-title">Resources</div>
      <div className="stat-grid">
        <div className="card">
          <h3>Food</h3>
          <div className="stat-value">{Math.round(resources.food)}</div>
          <div className={`stat-delta ${foodDelta.tone}`}>{foodDelta.label} / turn</div>
        </div>
        <div className="card">
          <h3>Gold</h3>
          <div className="stat-value">{Math.round(resources.gold)}</div>
          <div className={`stat-delta ${goldDelta.tone}`}>{goldDelta.label} / turn</div>
        </div>
        <div className="card">
          <h3>Morale</h3>
          <div className="stat-value">{Math.round(resources.morale)}</div>
          <div className={`stat-delta ${moraleDelta.tone}`}>{moraleDelta.label}</div>
          <ProgressBar value={resources.morale} max={120} tone={resources.morale < 45 ? "warn" : "good"} />
        </div>
        <div className="card">
          <h3>Unrest</h3>
          <div className="stat-value">{Math.round(unrest)}%</div>
          <div className="stat-delta negative">keep under control</div>
          <ProgressBar value={unrest} max={100} tone={unrest > 45 ? "warn" : "default"} />
        </div>
      </div>
    </div>
  );
};

export default ResourceBoard;
