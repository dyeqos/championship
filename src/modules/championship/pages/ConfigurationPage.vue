<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { routeName } from '../constants/RouteConstant';

import ChampionshipScheduleComponent from '../components/ChampionshipScheduleComponent.vue';
import ChampionshipStagesComponent from '../components/ChampionshipStagesComponent.vue';

const route = useRoute();
const router = useRouter();

const championshipId = computed(() => Number(route.params.id));

const validId = computed(
  () => Number.isSafeInteger(championshipId.value) && championshipId.value > 0,
);

const activeTab = ref('schedules');

const goBack = () => {
  void router.push({ name: routeName.championshipMain });
};
</script>

<template>
  <dc-panel title="Configuración del campeonato" :caption="`Campeonato #${championshipId}`">
    <q-btn
      flat
      icon="mdi-arrow-left"
      label="Volver"
      color="primary"
      class="q-mb-md"
      @click="goBack"
    />

    <q-banner v-if="!validId" class="bg-negative text-white">
      El identificador del campeonato no es válido.
    </q-banner>

    <template v-else>
      <q-tabs v-model="activeTab" align="left" class="text-primary">
        <q-tab name="schedules" icon="mdi-clock-outline" label="Horarios" />

        <q-tab name="stages" icon="mdi-sitemap" label="Fases" />
      </q-tabs>

      <q-separator />

      <q-tab-panels v-model="activeTab" animated>
        <q-tab-panel name="schedules">
          <ChampionshipScheduleComponent :key="championshipId" :championship-id="championshipId" />
        </q-tab-panel>

        <q-tab-panel name="stages">
          <ChampionshipStagesComponent :key="championshipId" :championship-id="championshipId" />
        </q-tab-panel>
      </q-tab-panels>
    </template>
  </dc-panel>
</template>
