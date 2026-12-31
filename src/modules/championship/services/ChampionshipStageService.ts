import { api } from 'src/boot/axios';
import type {
  ChampionshipStage,
  CreateLeagueStageRequest,
} from '../interfaces/ChampionshipStageInterface';

export const championshipStageService = {
  async findByChampionship(id: number): Promise<ChampionshipStage[]> {
    const { data } = await api.get<ChampionshipStage[]>('/championship-stages', {
      params: { championshipId: id },
    });
    return data;
  },

  async create(payload: CreateLeagueStageRequest): Promise<ChampionshipStage> {
    const { data } = await api.post<ChampionshipStage>('/championship-stages', payload);
    return data;
  },
};
