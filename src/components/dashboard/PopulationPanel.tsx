import { Population } from "../../game/types";

interface PopulationPanelProps {
  population: Population;
  militaryStrength: number;
  reputation: number;
  seasonLabel: string;
}

const PopulationPanel = ({ population, militaryStrength, reputation, seasonLabel }: PopulationPanelProps) => {
  const total = population.civilians + population.military;

  return (
    <div className="panel">
      <div className="summary-banner">
        <div>
          <div className="section-title">Current Season</div>
          <h3>{seasonLabel}</h3>
          <p className="muted">Each season is a chance to balance stability and ambition.</p>
        </div>
        <div className="badge">Reputation {Math.round(reputation)}</div>
      </div>

      <div className="stat-grid" style={{ marginTop: "0.75rem" }}>
        <div className="card">
          <h3>Population</h3>
          <div className="stat-value">{total}</div>
          <div className="muted">Civilians {population.civilians} · Military {population.military}</div>
        </div>
        <div className="card">
          <h3>Growth Rate</h3>
          <div className="stat-value">{(population.growthRate * 100).toFixed(1)}%</div>
          <div className="muted">Morale improves growth</div>
        </div>
        <div className="card">
          <h3>Military Strength</h3>
          <div className="stat-value">{Math.round(militaryStrength)}</div>
          <div className="muted">Training and focus boost readiness</div>
        </div>
      </div>
    </div>
  );
};

export default PopulationPanel;
