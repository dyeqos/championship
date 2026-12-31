export interface ChampionshipSchedule {
  id: number;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  isActive: boolean;
}

export interface CreateChampionshipScheduleRequest {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  isActive?: boolean;
}
