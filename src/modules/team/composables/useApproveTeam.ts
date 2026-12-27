import { useMutation } from '@tanstack/vue-query';
import { teamService } from '../services/TeamService';
import { useGetTeams } from './useGetTeam';
import { notifySuccess } from 'src/platform/tools/utils/NotifyUtil';

export const useApproveTeam = () => {
  const { approveTeam } = teamService;
  const { fetchTeams } = useGetTeams();
  const approvedTeam = useMutation({
    mutationFn: approveTeam,
    onSuccess: async () => {
      notifySuccess('Equipo Aprobado');
      await fetchTeams();
    },
  });

  return {
    approvedTeam,
    isPending: approvedTeam.isPending,
  };
};
