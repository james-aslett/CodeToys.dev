<template>
  <div class="patterned-page">
    <div class="description">Sit back and relax with some casual arcade games!</div>
    <div class="game-grid">
      <GameButton v-for="game in games" :key="game.to" v-bind="game" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import GameButton from '@/components/GameButton.vue'
import { gameButtons } from '@/data/games'

// computed, so the best scores shown update whenever they change
const games = computed(() => gameButtons('arcade-lounge'))
</script>

<style scoped>
.description {
  font-size: 1rem;
  line-height: 1.7;
  color: var(--color-text, #555);
  margin-top: 2rem;
  text-align: center;
}

.game-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
}
</style>
