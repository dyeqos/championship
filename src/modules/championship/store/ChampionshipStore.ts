import { ref } from 'vue';
import { defineStore } from 'pinia';
import type { Championship } from '../interfaces/ChampionshipInterface';
import type { ChampionshipFormInterface } from '../interfaces/ChampionshipFormInterface';

const createInitialChampionship = (): ChampionshipFormInterface => ({
  id: null,
  name: null,
  management: null,
  category: null,
  gender: null,
  dateInit: null,
  dateFinish: null,
  minTeams: 2,
  maxTeams: 8,
  timezone: 'America/La_Paz',
});

export const championshipStore = defineStore('championshipStore', () => {
  const championship = ref<ChampionshipFormInterface>(createInitialChampionship());
  const championships = ref<Championship[]>([]);
  const showModal = ref(false);
  const showUpdateModal = ref(false);
  return {
    championship,
    championships,
    showModal,
    showUpdateModal,
    setChampionship(data: Championship) {
      championship.value = {
        id: data.id,
        name: data.name.value,
        management: data.management,
        category: data.category.value,
        gender: data.gender,
        dateInit: data.dateInit,
        dateFinish: data.dateEnd,
        minTeams: data.minTeams,
        maxTeams: data.maxTeams,
        timezone: data.timezone,
      };
    },
    clearChampionship() {
      championship.value = createInitialChampionship();
    },
  };
});
