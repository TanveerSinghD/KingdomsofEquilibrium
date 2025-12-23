export type ResourceType = "food" | "gold" | "morale";

export interface Resources {
  food: number;
  gold: number;
  morale: number;
}

export interface Population {
  civilians: number;
  military: number;
  growthRate: number;
}

export type FocusType = "balanced" | "agriculture" | "commerce" | "military" | "diplomacy" | "culture";
export type MilitaryAction = "recruit" | "train" | "rest";
export type DiplomacyAction = "appease" | "trade" | "threaten";

export interface PlayerAction {
  focus: FocusType;
  military: MilitaryAction;
  diplomacy: DiplomacyAction;
  reserveSpend: number;
}

export interface Neighbor {
  id: string;
  name: string;
  attitude: number; // -100 to 100
  strength: number;
  prosperity: number;
}

export interface EventImpact {
  resources?: Partial<Resources>;
  militaryStrength?: number;
  reputation?: number;
  unrest?: number;
  civilians?: number;
  militaryUnits?: number;
}

export interface EventLogEntry {
  id: string;
  title: string;
  detail: string;
  type: "info" | "warning" | "success" | "threat";
  impact?: EventImpact;
}

export interface FocusEffect {
  food: number;
  gold: number;
  morale: number;
  military: number;
  reputation: number;
}

export interface WorldEvent {
  id: string;
  title: string;
  description: string;
  weight: number;
  impact: EventImpact;
  variance?: Partial<Resources>;
}

export interface TurnSummary {
  headline: string;
  deltas: {
    resources: Partial<Resources>;
    population: number;
    militaryStrength: number;
    reputation: number;
  };
  events: EventLogEntry[];
  aiIntent: string;
}

export interface GameState {
  season: number;
  resources: Resources;
  population: Population;
  militaryStrength: number;
  reputation: number;
  unrest: number; // 0 to 100
  neighbors: Neighbor[];
  eventLog: EventLogEntry[];
  seed: number;
}

export interface AIDecision {
  neighborId: string;
  intent: "raid" | "trade" | "fortify";
  impact: EventImpact;
  description: string;
}

export interface TurnResult {
  state: GameState;
  summary: TurnSummary;
}
