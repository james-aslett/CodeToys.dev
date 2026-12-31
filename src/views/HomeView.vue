<template>
  <FeaturePage :image="logo" alt="CodeToys Logo">
    <h1 class="tagline">Welcome to <span class="crayon-yellow">CodeToys.dev!</span></h1>
    <p class="intro">
      A little collection of games, sometimes <span class="crayon-blue">vibe-coded</span>, sometimes
      coded by <span class="crayon-orange">my own fair hand</span>. It's early days, so pop back
      soon for new toys!
    </p>
    <div class="game-grid">
      <GameButton v-for="game in games" :key="game.to" v-bind="game" />
    </div>
    <SyncLink />
  </FeaturePage>
</template>

<script setup lang="ts">
import FeaturePage from '@/components/FeaturePage.vue'
import GameButton from '@/components/GameButton.vue'
import SyncLink from '@/components/SyncLink.vue'
import logo from '@/assets/images/logo.webp'
import ArcadeLoungeButton from '@/assets/images/arcade-lounge-btn.webp'
import LearnWhileUFunButton from '@/assets/images/learn-while-u-fun-btn.webp'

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
.intro span {
  font-weight: 500;
  white-space: nowrap;
}

.intro {
  font-family: 'Fredoka', sans-serif;
  font-size: 1.1rem;
  line-height: 1.6;
  color: #cfdde6;
  margin: 0.4rem auto 1.25rem;
  max-width: 38rem;
  text-wrap: balance;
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
