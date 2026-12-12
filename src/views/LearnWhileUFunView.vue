<template>
  <div class="description">Have fun and learn something along the way!</div>
  <div class="game-grid">
    <GameButton v-for="game in games" :key="game.to" v-bind="game" />
  </div>
</template>

<script setup lang="ts">
import GameButton from '@/components/GameButton.vue'
import VueDiveButton from '@/assets/images/vue-dive-btn.png'
import VuetingRangeButton from '@/assets/images/vueting-range-btn.png'

const games = [
  {
    to: '/vue-dive',
    image: VueDiveButton,
    alt: 'Vue Dive',
  },
  {
    to: '/vueting-range',
    image: VuetingRangeButton,
    alt: 'Vueting Range',
  },
]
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
