import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import { championshipScheduleService } from '../services/ChampionshipScheduleService';
import type { CreateChampionshipScheduleRequest } from '../interfaces/ChampionshipScheduleInterface';

export const useChampionshipSchedules = (championshipId: number) => {
  const queryClient = useQueryClient();
  const queryKey = ['championship-schedules', championshipId];

  const refresh = () => queryClient.invalidateQueries({ queryKey });

  const schedules = useQuery({
    queryKey,
    queryFn: () => championshipScheduleService.findByChampionship(championshipId),
  });

  const createSchedule = useMutation({
    mutationFn: (payload: CreateChampionshipScheduleRequest) =>
      championshipScheduleService.create(championshipId, payload),
    onSuccess: refresh,
  });

  const updateSchedule = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: CreateChampionshipScheduleRequest }) =>
      championshipScheduleService.update(id, payload),
    onSuccess: refresh,
  });

  const deactivateSchedule = useMutation({
    mutationFn: (id: number) => championshipScheduleService.deactivate(id),
    onSuccess: refresh,
  });

  return {
    schedules,
    createSchedule,
    updateSchedule,
    deactivateSchedule,
  };
};
