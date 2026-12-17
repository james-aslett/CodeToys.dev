<template>
  <FeaturePage :image="logo" alt="CodeToys Logo">
    <p class="intro">
      Welcome to CodeToys.dev! Just a fun little project, sometimes vibe-coded; sometimes coded by
      my own fair hand. It's early days, but watch this space!
    </p>
    <div class="game-grid">
      <GameButton v-for="game in games" :key="game.to" v-bind="game" />
    </div>
  </FeaturePage>
</template>

<script setup lang="ts">
import FeaturePage from '@/components/FeaturePage.vue'
import GameButton from '@/components/GameButton.vue'
import logo from '@/assets/images/logo.png'
import ArcadeLoungeButton from '@/assets/images/arcade-lounge-btn.png'
import LearnWhileUFunButton from '@/assets/images/learn-while-u-fun-btn.png'

const games = [
  {
    to: '/arcade-lounge',
    image: ArcadeLoungeButton,
    alt: 'Arcade Lounge',
  },
  {
    to: '/learn-while-u-fun',
    image: LearnWhileUFunButton,
    alt: 'Learn While-U-Fun',
  },
]
</script>

<style scoped>
.intro {
  font-size: 1rem;
  line-height: 1.7;
  color: var(--color-text, #555);
  margin-bottom: 1.25rem;
}

.cta-button {
  display: inline-block;
  padding: 0.9rem 1.5rem;
  background: #42b883;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  transition: background 0.2s ease;
}

.cta-button:hover {
  background: #369d6e;
}

.game-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  width: 100%;
}
</style>
