<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useChampionshipStages } from '../composables/useChampionshipStages';

const props = defineProps<{ championshipId: number }>();
const { stages, createStage } = useChampionshipStages(props.championshipId);

const showDialog = ref(false);

const form = reactive({
  name: 'Liga',
  position: 1,
  roundsPerOpponent: 1,
  matchPeriods: 2,
  periodMinutes: 25,
  halftimeMinutes: 10,
  slotBufferMinutes: 10,
  minTeamRestMinutes: 60,
  winPoints: 3,
  drawPoints: 1,
  lossPoints: 0,
});

const openCreate = () => {
  form.position = Math.max(0, ...(stages.data.value ?? []).map((s) => s.position)) + 1;
  form.name = 'Liga';
  showDialog.value = true;
};

const save = async () => {
  try {
    await createStage.mutateAsync({
      ...form,
      name: form.name.trim(),
      championshipId: props.championshipId,
      type: 'LEAGUE',
    });
    showDialog.value = false;
  } catch {
    // Axios muestra el error.
  }
};

const integerRule = (min: number) => (value: unknown) =>
  (typeof value === 'number' && Number.isInteger(value) && value >= min) ||
  `Ingresa un entero mayor o igual a ${min}`;
</script>

<template>
  <div class="row items-center justify-between q-mb-md">
    <div class="text-h6">Fases del campeonato</div>
    <q-btn color="primary" icon="add" label="Agregar liga" @click="openCreate" />
  </div>

  <q-spinner v-if="stages.isLoading.value" />
  <div v-else-if="stages.isError.value" class="text-negative">No se pudieron cargar las fases.</div>
  <div v-else-if="!stages.data.value?.length" class="text-grey">
    Todavía no hay fases configuradas.
  </div>

  <q-list v-else bordered separator>
    <q-item v-for="stage in stages.data.value" :key="stage.id">
      <q-item-section>
        <q-item-label>{{ stage.position }}. {{ stage.name }}</q-item-label>
        <q-item-label caption>
          {{ stage.type }} · {{ stage.matchPeriods }} períodos de {{ stage.periodMinutes }} min
        </q-item-label>
      </q-item-section>
    </q-item>
  </q-list>

  <q-dialog v-model="showDialog" :persistent="createStage.isPending.value">
    <q-card style="width: 500px; max-width: 90vw">
      <q-form @submit="save">
        <q-card-section class="text-h6">Nueva fase de liga</q-card-section>

        <q-card-section class="column q-gutter-sm">
          <q-input
            v-model="form.name"
            label="Nombre"
            :rules="[(v) => !!v?.trim() || 'Ingresa un nombre']"
          />

          <q-input
            v-for="field in [
              { key: 'position', label: 'Orden', min: 1 },
              { key: 'roundsPerOpponent', label: 'Vueltas por rival', min: 1 },
              { key: 'matchPeriods', label: 'Períodos', min: 1 },
              { key: 'periodMinutes', label: 'Minutos por período', min: 1 },
              { key: 'halftimeMinutes', label: 'Descanso entre períodos (min)', min: 0 },
              { key: 'slotBufferMinutes', label: 'Separación en cancha (min)', min: 0 },
              { key: 'minTeamRestMinutes', label: 'Descanso mínimo del equipo (min)', min: 0 },
              { key: 'winPoints', label: 'Puntos por victoria', min: 0 },
              { key: 'drawPoints', label: 'Puntos por empate', min: 0 },
              { key: 'lossPoints', label: 'Puntos por derrota', min: 0 },
            ] as const"
            :key="field.key"
            v-model.number="form[field.key]"
            type="number"
            :label="field.label"
            :min="field.min"
            :rules="[integerRule(field.min)]"
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn v-close-popup flat label="Cancelar" />
          <q-btn
            type="submit"
            color="primary"
            label="Guardar"
            :loading="createStage.isPending.value"
          />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>
