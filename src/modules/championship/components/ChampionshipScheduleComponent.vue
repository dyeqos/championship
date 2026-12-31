<script setup lang="ts">
import { computed, ref } from 'vue';
import { useChampionshipSchedules } from '../composables/useChampionshipSchedules';
import { type ChampionshipSchedule } from '../interfaces/ChampionshipScheduleInterface';

import { useQuasar } from 'quasar';
import { weekDay } from 'src/platform/constants/WeekDayConstant';
import ListSchedulesComponent from './ListSchedulesComponent.vue';

const $q = useQuasar();

const props = defineProps<{ championshipId: number }>();

const { schedules, createSchedule, updateSchedule, deactivateSchedule } = useChampionshipSchedules(
  props.championshipId,
);

const showDialog = ref(false);
const editingId = ref<number | null>(null);

const dayOfWeek = ref<number | null>(null);
const startTime = ref('08:00');
const endTime = ref('12:00');

const activeSchedules = computed(() =>
  (schedules.data.value ?? []).filter((schedule) => schedule.isActive),
);

const inactiveSchedules = computed(() =>
  (schedules.data.value ?? []).filter((schedule) => !schedule.isActive),
);

const saving = computed(() => createSchedule.isPending.value || updateSchedule.isPending.value);

const openCreate = () => {
  editingId.value = null;
  dayOfWeek.value = null;
  startTime.value = '08:00';
  endTime.value = '12:00';
  showDialog.value = true;
};

const openEdit = (schedule: ChampionshipSchedule) => {
  editingId.value = schedule.id;
  dayOfWeek.value = schedule.dayOfWeek;
  startTime.value = schedule.startTime.slice(0, 5);
  endTime.value = schedule.endTime.slice(0, 5);
  showDialog.value = true;
};

const save = async () => {
  if (dayOfWeek.value == null || startTime.value >= endTime.value) return;

  const payload = {
    dayOfWeek: dayOfWeek.value,
    startTime: startTime.value,
    endTime: endTime.value,
  };

  try {
    if (editingId.value != null) {
      await updateSchedule.mutateAsync({
        id: editingId.value,
        payload,
      });
    } else {
      await createSchedule.mutateAsync(payload);
    }

    showDialog.value = false;
  } catch {
    // Axios muestra el error.
  }
};

const deactivate = (schedule: ChampionshipSchedule) => {
  $q.dialog({
    title: 'Desactivar horario',
    message: 'Esta franja dejará de estar disponible para generar fixtures.',
    cancel: { label: 'Cancelar', flat: true },
    ok: { label: 'Desactivar', color: 'negative' },
  }).onOk(async () => {
    try {
      await deactivateSchedule.mutateAsync(schedule.id);
    } catch {
      // Axios muestra el error.
    }
  });
};
const activate = (schedule: ChampionshipSchedule) => {
  updateSchedule.mutate({
    id: schedule.id,
    payload: {
      dayOfWeek: schedule.dayOfWeek,
      startTime: schedule.startTime.slice(0, 5),
      endTime: schedule.endTime.slice(0, 5),
      isActive: true,
    },
  });
};
</script>

<template>
  <div>
    <div class="row items-center justify-between q-mb-md">
      <div class="text-h6">Horarios semanales</div>
      <dc-button icon="mdi-plus" label="Agregar horario" @click="openCreate" />
    </div>

    <q-spinner v-if="schedules.isLoading.value" color="primary" />

    <div v-else-if="schedules.isError.value" class="text-negative">
      No se pudieron cargar los horarios.
    </div>

    <div v-else-if="!activeSchedules.length" class="text-grey">
      Todavía no hay horarios activos.
    </div>

    <q-list v-else bordered separator>
      <ListSchedulesComponent
        :schedules="activeSchedules"
        :buttons="[
          {
            color: 'secondary',
            icon: 'mdi-pencil',
            label: 'Editar',
            click: openEdit,
          },
          {
            color: 'secondary',
            icon: 'mdi-block-helper',
            label: 'Desactivar',
            click: deactivate,
          },
        ]"
      ></ListSchedulesComponent>
    </q-list>

    <q-expansion-item v-if="inactiveSchedules.length" label="Horarios desactivados" class="q-mt-md">
      <q-list bordered separator>
        <ListSchedulesComponent
          :schedules="inactiveSchedules"
          :buttons="[
            {
              color: 'secondary',
              icon: 'mdi-refresh',
              label: 'Reactivar',
              click: activate,
            },
          ]"
        ></ListSchedulesComponent>
      </q-list>
    </q-expansion-item>

    <q-dialog v-model="showDialog" :persistent="saving">
      <q-card style="width: 420px; max-width: 90vw">
        <q-form @submit="save">
          <q-card-section class="text-h6">
            {{ editingId == null ? 'Agregar horario' : 'Editar horario' }}
          </q-card-section>

          <q-card-section class="q-gutter-md">
            <q-select
              v-model="dayOfWeek"
              :options="weekDay"
              emit-value
              map-options
              label="Día"
              filled
              :rules="[(v) => v != null || 'Selecciona un día']"
            />

            <q-input
              v-model="startTime"
              type="time"
              label="Hora de inicio"
              stack-label
              filled
              :rules="[(v) => !!v || 'Ingresa la hora de inicio']"
            />

            <q-input
              v-model="endTime"
              type="time"
              label="Hora de fin"
              stack-label
              filled
              :rules="[
                (v) => (!!v && v > startTime) || 'La hora final debe ser posterior al inicio',
              ]"
            />
          </q-card-section>

          <q-card-actions align="right">
            <q-btn v-close-popup flat label="Cancelar" :disable="saving" />
            <q-btn type="submit" color="primary" label="Guardar" :loading="saving" />
          </q-card-actions>
        </q-form>
      </q-card>
    </q-dialog>
  </div>
</template>
