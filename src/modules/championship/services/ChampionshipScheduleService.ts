import { api } from 'src/boot/axios';
import type {
  ChampionshipSchedule,
  CreateChampionshipScheduleRequest,
} from '../interfaces/ChampionshipScheduleInterface';

export const championshipScheduleService = {
  async findByChampionship(id: number): Promise<ChampionshipSchedule[]> {
    const { data } = await api.get<ChampionshipSchedule[]>(
      `/championship-schedules/championship/${id}`,
    );
    return data;
  },

  async create(
    id: number,
    payload: CreateChampionshipScheduleRequest,
  ): Promise<ChampionshipSchedule> {
    const { data } = await api.post<ChampionshipSchedule>(`/championship-schedules/${id}`, payload);
    return data;
  },
  async update(
    id: number,
    payload: Partial<CreateChampionshipScheduleRequest>,
  ): Promise<ChampionshipSchedule> {
    const { data } = await api.patch<ChampionshipSchedule>(
      `/championship-schedules/${id}`,
      payload,
    );
    return data;
  },

  async deactivate(id: number): Promise<ChampionshipSchedule> {
    const { data } = await api.patch<ChampionshipSchedule>(
      `/championship-schedules/deactivate/${id}`,
    );
    return data;
  },
};
