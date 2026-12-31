export interface ChampionshipFormInterface {
  id?: number | null;
  name: number | null;
  management: number | null;
  category: number | null;
  gender: number | null;
  dateInit: string | null;
  dateFinish: string | null;
  minTeams: number | null;
  maxTeams: number | null;
  timezone: string;
}

export interface CreateChampionshipRequest {
  name: number;
  management: number;
  category: number;
  gender: number;
  dateInit: string;
  dateFinish?: string;
  minTeams: number;
  maxTeams: number;
  timezone: string;
}
