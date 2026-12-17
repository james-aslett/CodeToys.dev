<template>
  <RouterLink :to="to" class="game-link">
    <img :src="image" :alt="alt" class="game-icon" />
    <span v-if="best" class="best">Best: {{ best.toLocaleString() }}</span>
  </RouterLink>
</template>

<script setup lang="ts">
defineProps<{
  to: string
  image: string
  alt: string
  best?: number
}>()
</script>

<style scoped>
.game-link {
  display: block;
  text-decoration: none;
}

.game-icon {
  display: block;
  width: min(300px, 90vw);
  height: auto;
  border: 2px solid #fff;
  border-radius: 16px;
  transition: transform 0.2s ease;
}

.game-icon:hover {
  transform: scale(1.05);
}

@media (min-width: 1200px) {
  .game-icon {
    width: 380px;
  }
}

.best {
  display: block;
  margin-top: 0.4rem;
  text-align: center;
  font-weight: 700;
  color: #ffd23f;
}
</style>
