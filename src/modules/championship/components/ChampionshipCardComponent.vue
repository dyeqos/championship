<script setup lang="ts">
import { useRouter } from 'vue-router';
import { championshipStore } from '../store/ChampionshipStore';
import { routeName } from '../../team/constants/RouteConstant';
import { routeName as routeNameChampionship } from '../constants/RouteConstant';
import { routeName as rounteNameFixture } from '../../fixture/constants/RouteConstant';
import type { Championship } from '../interfaces/ChampionshipInterface';

const router = useRouter();
const props = defineProps<{ championship: Championship }>();

const store = championshipStore();

const statusLabel = props.championship.state ? 'Activo' : 'Inactivo';
const statusColor = props.championship.state ? 'positive' : 'negative';
</script>

<template>
  <div class="q-pa-xs">
    <q-card>
      <q-card-section class="q-pa-md">
        <div class="row justify-between">
          <div class="col" style="min-height: 64px">
            <div class="text-h5 text-weight-bold">{{ props.championship.name.description }}</div>
          </div>
          <div class="row items-start">
            <dc-badge :label="statusLabel" :color="statusColor" />
          </div>
        </div>

        <div class="col-12">
          <div v-if="props.championship.name.description" class="text-caption q-mt-xs">
            {{ props.championship.name.description }}
          </div>
          <dc-badge
            v-for="tag in props.championship.tags"
            :key="tag"
            :label="tag"
            color="primary"
            :outline="true"
            class="q-mt-sm"
          />
        </div>
      </q-card-section>

      <q-card-section class="q-px-md q-pt-xs">
        <div class="">
          <div class="text-right text-overline">{{ props.championship.progress ?? 0 }}%</div>
          <q-linear-progress
            :value="props.championship.progress ?? 0"
            color="primary"
            track-color="grey-3"
            rounded
            :striped="true"
            size="8px"
          />
        </div>

        <div class="row items-center justify-between q-mt-md">
          <div>
            <div class="text-subtitle2 text-weight-bold">Inicio</div>
            <div>{{ props.championship.dateInit }}</div>
          </div>
          <div>
            <div class="text-subtitle2 text-weight-bold">Equipos</div>
            <div>{{ props.championship.totalTeams }}</div>
          </div>
        </div>
      </q-card-section>

      <q-card-actions class="justify-center">
        <dc-button
          rounded
          :icon="'mdi-shield-outline'"
          :color="'secondary'"
          :action="
            () => {
              router.push({
                name: routeName.teamMain,
                query: {
                  championshipId: props.championship.name.value,
                  category: props.championship.category.value,
                  management: props.championship.management,
                  version: props.championship.version,
                },
              });
            }
          "
          :outline="true"
          :tooltip="'Ver los equipos'"
        />
        <dc-button
          rounded
          :icon="'mdi-pencil'"
          color="secondary"
          :action="
            () => {
              store.setChampionship(props.championship);
              store.showUpdateModal = true;
            }
          "
          :outline="true"
          :tooltip="'Editar campeonato'"
        />
        <dc-button
          rounded
          icon="mdi-cog-outline"
          color="primary"
          tooltip="Configurar campeonato"
          :action="
            () =>
              router.push({
                name: routeNameChampionship.championshipConfiguration,
                params: { id: props.championship.id },
              })
          "
        />
        <dc-button
          rounded
          icon="mdi-calendar"
          color="primary"
          tooltip="Ver calendario"
          :action="
            () =>
              router.push({
                name: rounteNameFixture.fixtureCalendar,
                params: { id: championship.id },
              })
          "
        />
      </q-card-actions>
    </q-card>
  </div>
</template>
