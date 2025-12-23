import { Neighbor } from "../../game/types";

interface NeighborsPanelProps {
  neighbors: Neighbor[];
}

const attitudeLabel = (attitude: number) => {
  if (attitude > 35) return "Friendly";
  if (attitude > 10) return "Cautious";
  if (attitude > -10) return "Neutral";
  return "Hostile";
};

const NeighborsPanel = ({ neighbors }: NeighborsPanelProps) => {
  return (
    <div className="panel">
      <div className="section-title">Neighbor Kingdoms</div>
      <div className="stat-grid">
        {neighbors.map((neighbor) => (
          <div className="card" key={neighbor.id}>
            <h3>{neighbor.name}</h3>
            <div className="muted">{attitudeLabel(neighbor.attitude)}</div>
            <div className="stat-value">{neighbor.strength}</div>
            <div className="stat-delta positive">Prosperity {neighbor.prosperity}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NeighborsPanel;
