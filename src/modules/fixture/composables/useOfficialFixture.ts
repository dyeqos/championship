import { computed, toValue, type MaybeRefOrGetter } from 'vue';
import { useQuery } from '@tanstack/vue-query';
import { fixtureService } from '../services/FixtureService';

export const useOfficialFixture = (championshipId: MaybeRefOrGetter<number>) => {
  const id = computed(() => toValue(championshipId));

  return useQuery({
    queryKey: computed(() => ['official-fixture', id.value]),
    queryFn: () => fixtureService.getOfficialRounds(id.value),
    enabled: computed(() => Number.isInteger(id.value) && id.value > 0),
    staleTime: 0,
    retry: false,
  });
};
