<template>
  <RouterLink to="/sync" class="sync-link">
    {{ code ? 'Your scores are synced' : 'Playing on another device? Sync your scores' }}
  </RouterLink>
</template>

<script setup lang="ts">
import { useScoreSync } from '@/composables/useScoreSync'

const { code } = useScoreSync()
</script>

<style scoped>
.sync-link {
  display: block;
  width: fit-content;
  margin: 1.25rem auto 0;
  font-family: 'Fredoka', sans-serif;
  font-size: 1rem;
  color: #cfdde6;
  text-decoration: underline;
  text-underline-offset: 0.25rem;
}

.sync-link:hover,
.sync-link:focus-visible {
  color: #fff;
}
</style>
