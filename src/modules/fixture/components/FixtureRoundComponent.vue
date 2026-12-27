<script setup lang="ts">
import type { FixtureRound } from '../interfaces/FixtureInterface';
import { formatMatchDate } from 'src/platform/tools/utils/DateUtil';

defineProps<{
  round: FixtureRound;
  timezone: string;
}>();
</script>

<template>
  <q-card flat bordered class="q-mb-md">
    <q-card-section class="bg-primary text-white">
      <div class="text-h6">
        {{ round.roundNumber == null ? 'Sin jornada' : `Jornada ${round.roundNumber}` }}
      </div>
    </q-card-section>

    <q-list separator>
      <q-item v-for="match in round.matches" :key="match.id">
        <q-item-section>
          <q-item-label class="text-weight-medium">
            {{ match.homeTeam?.name ?? 'Por definir' }}
            vs
            {{ match.awayTeam?.name ?? 'Por definir' }}
          </q-item-label>

          <q-item-label caption>
            {{ formatMatchDate(match.scheduledStart, timezone) }}
          </q-item-label>
        </q-item-section>

        <q-item-section side> Partido {{ match.matchNumber }} </q-item-section>
      </q-item>
    </q-list>
  </q-card>
</template>
