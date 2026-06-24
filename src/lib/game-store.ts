// Simple in-memory game state shared between routes via a tiny pub/sub.
// Mechanics come later — this just holds setup data for the match screen.

export type Team = {
  id: string;
  name: string;
  emoji: string;
  colorVar: string; // CSS var name like "--team-1"
  lives: number;
  maxLives: number;
  shield: number;
  streak: number;
  score: number;
};

export type MatchConfig = {
  teams: Team[];
  difficulty: "facil" | "medio" | "dificil";
  rounds: number;
  activeIndex: number;
  currentRound: number;
};

const TEAM_COLORS = ["--team-1", "--team-2", "--team-3", "--team-4", "--team-5"];
const TEAM_EMOJIS = ["🔥", "⚡", "🌿", "☀️", "🔮"];
const TEAM_NAMES = ["Fênix", "Trovão", "Hidra", "Sol", "Mística"];

export function makeDefaultTeam(i: number): Team {
  return {
    id: crypto.randomUUID(),
    name: TEAM_NAMES[i] ?? `Equipe ${i + 1}`,
    emoji: TEAM_EMOJIS[i] ?? "⭐",
    colorVar: TEAM_COLORS[i] ?? "--team-1",
    lives: 5,
    maxLives: 5,
    shield: 0,
    streak: 0,
    score: 0,
  };
}

let state: MatchConfig = {
  teams: [makeDefaultTeam(0), makeDefaultTeam(1)],
  difficulty: "medio",
  rounds: 10,
  activeIndex: 0,
  currentRound: 1,
};

const listeners = new Set<() => void>();

export const gameStore = {
  get: () => state,
  set: (next: MatchConfig) => {
    state = next;
    listeners.forEach((l) => l());
  },
  update: (patch: Partial<MatchConfig>) => {
    state = { ...state, ...patch };
    listeners.forEach((l) => l());
  },
  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};
