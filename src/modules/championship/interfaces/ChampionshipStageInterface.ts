export interface ChampionshipStage {
  id: number;
  name: string;
  type: string;
  position: number;
  expectedTeamCount: number | null;
  roundsPerOpponent: number;
  matchPeriods: number;
  periodMinutes: number;
  halftimeMinutes: number;
  slotBufferMinutes: number;
  minTeamRestMinutes: number;
  winPoints: number | null;
  drawPoints: number | null;
  lossPoints: number | null;
}

export interface CreateLeagueStageRequest {
  championshipId: number;
  name: string;
  type: 'LEAGUE';
  position: number;
  expectedTeamCount?: number;
  roundsPerOpponent: number;
  matchPeriods: number;
  periodMinutes: number;
  halftimeMinutes: number;
  slotBufferMinutes: number;
  minTeamRestMinutes: number;
  winPoints: number;
  drawPoints: number;
  lossPoints: number;
}
