export interface FixtureTeam {
  id: number;
  name: string;
}

export interface FixtureMatch {
  id: number;
  matchNumber: number;
  roundNumber: number | null;
  scheduledStart: string | null;
  scheduledEnd: string | null;
  homeTeam: FixtureTeam | null;
  awayTeam: FixtureTeam | null;
  homeScore: number | null;
  awayScore: number | null;
}

export interface FixtureRound {
  roundNumber: number | null;
  matches: FixtureMatch[];
}

export interface OfficialFixture {
  generationId: number;
  stage: {
    id: number;
    name: string;
    championship: {
      timezone: string;
    };
  };
  status: string;
  rounds: FixtureRound[];
}
