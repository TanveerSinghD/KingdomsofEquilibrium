import { TurnSummary } from "../../game/types";

interface SummaryPanelProps {
  summary: TurnSummary | null;
}

const formatDelta = (value: number) => {
  if (value === 0) return "0";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(1)}`;
};

const SummaryPanel = ({ summary }: SummaryPanelProps) => {
  if (!summary) {
    return (
      <div className="panel">
        <div className="section-title">Turn Summary</div>
        <p className="muted">Resolve your first season to view the summary.</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="section-title">Turn Summary</div>
      <h3>{summary.headline}</h3>
      <p className="muted">{summary.aiIntent}</p>
      <div className="stat-grid" style={{ marginTop: "0.5rem" }}>
        <div className="card">
          <h3>Food</h3>
          <div className="stat-value">{formatDelta(summary.deltas.resources.food ?? 0)}</div>
        </div>
        <div className="card">
          <h3>Gold</h3>
          <div className="stat-value">{formatDelta(summary.deltas.resources.gold ?? 0)}</div>
        </div>
        <div className="card">
          <h3>Morale</h3>
          <div className="stat-value">{formatDelta(summary.deltas.resources.morale ?? 0)}</div>
        </div>
        <div className="card">
          <h3>Population</h3>
          <div className="stat-value">{formatDelta(summary.deltas.population)}</div>
        </div>
        <div className="card">
          <h3>Military Strength</h3>
          <div className="stat-value">{formatDelta(summary.deltas.militaryStrength)}</div>
        </div>
        <div className="card">
          <h3>Reputation</h3>
          <div className="stat-value">{formatDelta(summary.deltas.reputation)}</div>
        </div>
      </div>
      <div className="section-title" style={{ marginTop: "1rem" }}>
        Highlights
      </div>
      <div className="event-log">
        {summary.events.map((event) => (
          <div className="event-item" key={event.id}>
            <strong>{event.title}</strong>
            <p className="muted">{event.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SummaryPanel;
