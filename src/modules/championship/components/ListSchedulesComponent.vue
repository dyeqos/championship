<script lang="ts" setup>
import type { ButtonInterface } from 'src/components/button/ButtonInterface';
import type { ChampionshipSchedule } from '../interfaces/ChampionshipScheduleInterface';
import { dayLabel } from 'src/platform/tools/utils/DaysUtil';

interface Buttons extends ButtonInterface {
  click: (data: ChampionshipSchedule) => void;
}
const props = defineProps<{
  schedules: ChampionshipSchedule[];
  buttons: Buttons[];
}>();
</script>
<template>
  <q-item v-for="schedule in props.schedules" :key="schedule.id">
    <q-item-section>
      <q-item-label>{{ dayLabel(schedule.dayOfWeek) }}</q-item-label>
      <q-item-label caption>
        {{ schedule.startTime.slice(0, 5) }} - {{ schedule.endTime.slice(0, 5) }}
      </q-item-label>
    </q-item-section>
    <q-item-section side>
      <div class="row q-gutter-sm">
        <dc-button
          v-for="btn in props.buttons"
          :key="btn.label"
          :color="btn.color"
          :icon="btn.icon"
          :label="btn.label"
          @click="btn.click(schedule)"
        />
      </div>
    </q-item-section>
  </q-item>
</template>
