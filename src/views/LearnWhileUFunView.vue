<template>
  <div class="patterned-page">
    <h1 class="tagline">
      Because gamified learning is <span class="crayon-yellow">fun!</span>
    </h1>
    <div class="game-grid">
      <GameButton v-for="game in games" :key="game.to" v-bind="game" />
    </div>
    <SyncLink />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import GameButton from '@/components/GameButton.vue'
import SyncLink from '@/components/SyncLink.vue'
import { gameButtons } from '@/data/games'

// computed, so the best scores shown update whenever they change
const games = computed(() => gameButtons('learn-while-u-fun'))
</script>

<style scoped>
.tagline {
  margin-top: 2rem;
  padding: 0 1rem;
}

.game-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
}
</style>
