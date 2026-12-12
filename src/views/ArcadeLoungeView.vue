<template>
  <div class="description">Sit back and relax with some casual arcade games!</div>
  <div class="game-grid">
    <GameButton v-for="game in games" :key="game.to" v-bind="game" />
  </div>
</template>

<script setup lang="ts">
import GameButton from '@/components/GameButton.vue'
import BaguettrisButton from '@/assets/images/baguettris-btn.png'
import SoleDestroyingButton from '@/assets/images/sole-destroying-btn.png'
import YappyNerdButton from '@/assets/images/yappy-nerd-btn.png'

const games = [
  {
    to: '/yappy-nerd',
    image: YappyNerdButton,
    alt: 'Yappy Nerd',
  },
  {
    to: '/baguettris',
    image: BaguettrisButton,
    alt: 'Baguettris',
  },
  {
    to: '/sole-destroying',
    image: SoleDestroyingButton,
    alt: 'Sole Destroying',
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
