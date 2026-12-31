<script setup lang="ts">
import { championshipStore } from '../store/ChampionshipStore';
import { getGender } from 'src/platform/tools/utils/GenderUtil';
import { getManagementYears } from 'src/platform/tools/utils/ManagementUtil';
import { getParamOptions } from 'src/platform/tools/utils/ParamUtil';
import { MIN_NUMBER_TEAMS } from '../constants/ChampionshipConstant';

const store = championshipStore();
const { data: championshipOptions } = getParamOptions('CHAMPIONSHIP');
const { data: categoryOptions } = getParamOptions('CATEGORY');
</script>
<template>
  <div class="row">
    <dc-select
      v-model="store.championship.name"
      class="col-xs-12 col-sm-6"
      :label="'Campeonato'"
      :options="championshipOptions"
      :required="true"
    ></dc-select>
    <dc-select
      v-model="store.championship.management"
      class="col-xs-12 col-sm-6"
      :label="'Gestión'"
      :options="getManagementYears()"
      :required="true"
    ></dc-select>
    <dc-select
      v-model="store.championship.category"
      class="col-xs-12 col-sm-6"
      :label="'Categoría'"
      :options="categoryOptions"
      :required="true"
    ></dc-select>
    <dc-select
      v-model="store.championship.gender"
      class="col-xs-12 col-sm-6"
      :label="'Género'"
      :options="getGender()"
      :required="true"
    ></dc-select>
    <dc-date
      v-model="store.championship.dateInit"
      class="col-xs-12 col-sm-6"
      :label="'Fecha de Inicio'"
    ></dc-date>
    <dc-date
      v-model="store.championship.dateFinish"
      class="col-xs-12 col-sm-6"
      :label="'Fecha de fin'"
    ></dc-date>
    <dc-input
      v-model.number="store.championship.minTeams"
      class="col-xs-12 col-sm-4"
      label="Mínimo de equipos"
      type="number"
      :min="MIN_NUMBER_TEAMS"
    />
    <dc-input
      v-model.number="store.championship.maxTeams"
      class="col-xs-12 col-sm-4"
      type="number"
      label="Máximo de equipos"
      :min="store.championship.minTeams ?? MIN_NUMBER_TEAMS"
    />

    <dc-input
      v-model="store.championship.timezone"
      class="col-xs-12 col-sm-4"
      label="Zona horaria"
      :disabled="true"
    />
  </div>
</template>
