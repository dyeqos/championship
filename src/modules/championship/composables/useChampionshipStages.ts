import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import { championshipStageService } from '../services/ChampionshipStageService';
import type { CreateLeagueStageRequest } from '../interfaces/ChampionshipStageInterface';

export const useChampionshipStages = (championshipId: number) => {
  const client = useQueryClient();
  const queryKey = ['championship-stages', championshipId];

  const stages = useQuery({
    queryKey,
    queryFn: () => championshipStageService.findByChampionship(championshipId),
  });

  const createStage = useMutation({
    mutationFn: (payload: CreateLeagueStageRequest) => championshipStageService.create(payload),
    onSuccess: () => client.invalidateQueries({ queryKey }),
  });

  return { stages, createStage };
};
