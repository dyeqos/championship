import { useMutation, useQueryClient } from '@tanstack/vue-query';
import { championshipStore } from '../store/ChampionshipStore';
import { notifyInfo } from '../../../platform/tools/utils/NotifyUtil';
import { championshipService } from '../services/ChampionshipService';
import type { Championship } from '../interfaces/ChampionshipInterface';
import type { CreateChampionshipRequest } from '../interfaces/ChampionshipFormInterface';

export const useChampionship = () => {
  const queryClient = useQueryClient();
  const store = championshipStore();
  const createChampionship = useMutation({
    mutationFn: championshipService.createChampionship,

    onSuccess: (newChampionship: Championship) => {
      void queryClient.invalidateQueries({
        queryKey: ['championships'],
      });

      queryClient.setQueryData<Championship[]>(['championships'], (oldData) =>
        oldData ? [...oldData, newChampionship] : [newChampionship],
      );
    },
  });

  const updateChampionship = useMutation({
    mutationFn: championshipService.updateChampionship,

    onSuccess: (updatedChampionship: Championship) => {
      void queryClient.invalidateQueries({
        queryKey: ['championships'],
      });

      queryClient.setQueryData<Championship[]>(['championships'], (oldData) =>
        oldData
          ? oldData.map((championship) =>
              championship.id === updatedChampionship.id ? updatedChampionship : championship,
            )
          : [updatedChampionship],
      );
    },
  });

  const buildRequest = (): CreateChampionshipRequest => {
    const form = store.championship;

    if (
      form.name == null ||
      form.management == null ||
      form.category == null ||
      form.gender == null ||
      !form.dateInit ||
      form.minTeams == null ||
      form.maxTeams == null
    ) {
      notifyInfo('Complete todos los campos requeridos');
      throw new Error('Complete todos los campos requeridos');
    }
    return {
      name: form.name,
      management: form.management,
      category: form.category,
      gender: form.gender,
      dateInit: form.dateInit,
      dateFinish: form.dateFinish ?? undefined,
      minTeams: form.minTeams,
      maxTeams: form.maxTeams,
      timezone: form.timezone,
    };
  };

  return {
    createChampionship,
    isPending: createChampionship.isPending,
    updateChampionship,
    isUpdating: updateChampionship.isPending,
    buildRequest,
  };
};
