import { clamp } from "../../game/utils/math";

type Tone = "default" | "warn" | "good";

interface ProgressBarProps {
  value: number;
  max: number;
  tone?: Tone;
}

const toneToClass: Record<Tone, string> = {
  default: "",
  warn: "warn",
  good: "good",
};

const ProgressBar = ({ value, max, tone = "default" }: ProgressBarProps) => {
  const pct = clamp(value / max, 0, 1) * 100;
  const toneClass = toneToClass[tone];

  return (
    <div className={`progress-bar ${toneClass}`}>
      <span style={{ width: `${pct}%` }} />
    </div>
  );
};

export default ProgressBar;
