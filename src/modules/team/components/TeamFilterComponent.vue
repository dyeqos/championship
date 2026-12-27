<script setup lang="ts">
import { onBeforeMount, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useGetTeams } from '../composables/useGetTeam';
import { getManagementYears } from 'src/platform/tools/utils/ManagementUtil';
import { getTeamStates } from 'src/platform/tools/utils/TeamUtil';
import { routeName } from '../constants/RouteConstant';
import { getParamOptions } from 'src/platform/tools/utils/ParamUtil';
import { getRomanOptions } from 'src/platform/tools/utils/RomanUtil';

const route = useRoute();
const router = useRouter();

onBeforeMount(async () => {
  championshipId.value = route.query.championshipId ? Number(route.query.championshipId) : null;
  state.value = route.query.state ? Number(route.query.state) : null;
  management.value = route.query.management ? Number(route.query.management) : null;
  category.value = route.query.category ? Number(route.query.category) : null;
  version.value = route.query.version ? Number(route.query.version) : null;
  if (championshipId.value || state.value || management.value || category.value || version.value) {
    await fetchTeams();
  }
});

const championshipId = ref<number | null>(
  route.query.championshipId ? Number(route.query.championshipId) : null,
);
const state = ref<number | null>(route.query.state ? Number(route.query.state) : null);
const management = ref<number | null>(
  route.query.management ? Number(route.query.management) : null,
);
const category = ref<number | null>(route.query.category ? Number(route.query.category) : null);
const version = ref<number | null>(route.query.version ? Number(route.query.version) : null);

const { fetchTeams } = useGetTeams();
const { data: championshipOptions } = getParamOptions('CHAMPIONSHIP');
const { data: categoryOptions } = getParamOptions('CATEGORY');

const clearFilters = () => {
  championshipId.value = null;
  state.value = null;
  management.value = null;
  category.value = null;
  version.value = null;
  router.replace({
    name: routeName.teamMain,
    query: {},
  });
};

const searchTeams = async () => {
  await router.replace({
    name: routeName.teamMain,
    query: {
      ...route.query,
      championshipId: championshipId.value,
      state: state.value,
      management: management.value,
      version: version.value,
      category: category.value,
    },
  });
  await fetchTeams();
};
</script>
<template>
  <q-form @submit.prevent="searchTeams">
    <div class="row q-col-gutter-sm">
      <div class="col-xs-12 col-sm-6 col-md-4">
        <dc-select v-model="championshipId" :label="'Campeonato'" :options="championshipOptions" />
      </div>

      <div class="col-xs-6 col-sm-3 col-md-2">
        <dc-select v-model="management" :label="'Gestión'" :options="getManagementYears()" />
      </div>
      <div class="col-xs-6 col-sm-3 col-md-2">
        <dc-select v-model="version" :label="'Versión'" :options="getRomanOptions(5)" />
      </div>
      <div class="col-xs-6 col-sm-4 col-md-2">
        <dc-select v-model="category" :label="'Categoría'" :options="categoryOptions" />
      </div>
      <div class="col-xs-6 col-sm-4 col-md-2">
        <dc-select v-model="state" :clearable="true" :label="'Estado'" :options="getTeamStates()" />
      </div>
    </div>

    <div class="row items-center justify-end q-mb-sm q-gutter-sm">
      <div class="col-auto">
        <dc-button :action="clearFilters" :label="'Limpiar filtros'" :color="'secondary'" />
      </div>

      <div class="col-auto">
        <dc-button :label="'Buscar'" :color="'primary'" :type="'submit'" />
      </div>
    </div>
  </q-form>
</template>
