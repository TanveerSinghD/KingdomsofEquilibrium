import { EventLogEntry } from "../../game/types";

interface EventLogPanelProps {
  events: EventLogEntry[];
}

const tone = (type: EventLogEntry["type"]) => {
  if (type === "warning" || type === "threat") return "warn";
  if (type === "success") return "good";
  return "";
};

const EventLogPanel = ({ events }: EventLogPanelProps) => {
  const visible = [...events].reverse().slice(0, 8);

  return (
    <div className="panel">
      <div className="section-title">Recent Events</div>
      <div className="event-log">
        {visible.map((event) => (
          <div className="event-item" key={event.id}>
            <div className="badge">{event.title}</div>
            <p>{event.detail}</p>
            {event.impact?.resources && (
              <p className={`muted ${tone(event.type)}`}>
                {Object.entries(event.impact.resources)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join(" · ")}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventLogPanel;
