<script setup lang="ts">
import { useRoute } from 'vue-router';
import { useOfficialFixture } from '../composables/useOfficialFixture';
import FixtureRoundComponent from '../components/FixtureRoundComponent.vue';

const route = useRoute();

const { data: fixtures, isLoading, isError } = useOfficialFixture(() => Number(route.params.id));
</script>

<template>
  <dc-panel title="Calendario" caption="Fixture oficial del campeonato">
    <q-spinner v-if="isLoading" color="primary" size="32px" />

    <div v-else-if="isError" class="text-negative">No se pudo cargar el calendario.</div>

    <div v-else-if="!fixtures?.length" class="text-grey">
      Este campeonato todavía no tiene un fixture publicado.
    </div>

    <template v-else>
      <section v-for="fixture in fixtures" :key="fixture.generationId" class="q-mb-lg">
        <div class="text-h5 q-mb-md">
          {{ fixture.stage.name }}
        </div>

        <FixtureRoundComponent
          v-for="round in fixture.rounds"
          :key="round.roundNumber ?? 'sin-jornada'"
          :round="round"
          :timezone="fixture.stage.championship.timezone"
        />
      </section>
    </template>
  </dc-panel>
</template>
