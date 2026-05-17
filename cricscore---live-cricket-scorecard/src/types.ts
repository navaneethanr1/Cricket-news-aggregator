export type MatchStatus = 'Live' | 'Not Started' | 'Completed';

export interface Player {
  id: string;
  name: string;
  isCaptain?: boolean;
  isWicketKeeper?: boolean;
}

export interface BatterStats {
  player: Player;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  isOut: boolean;
  dismissal?: string;
  isCurrent?: boolean;
}

export interface BowlerStats {
  player: Player;
  overs: number;
  runs: number;
  wickets: number;
  economy: number;
}

export interface Team {
  name: string;
  shortName: string;
  score?: string;
  overs?: string;
  playingXI: Player[];
  bench: Player[];
}

export interface MatchData {
  id: string;
  team1: Team;
  team2: Team;
  status: MatchStatus;
  venue: string;
  toss: string;
  battingStats: BatterStats[];
  bowlingStats: BowlerStats[];
  yetToBat: Player[];
  commentary: Array<{
    over: string;
    text: string;
    isWicket?: boolean;
    isBoundary?: boolean;
  }>;
}
