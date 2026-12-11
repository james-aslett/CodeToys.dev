<template>
  <iframe :src="src" class="game-frame" />
</template>

<script setup lang="ts">
defineProps<{
  src: string
}>()
</script>

<style scoped>
.game-frame {
  width: 100vw;
  height: 100vh;
  border: none;
}

@media (min-width: 1200px) {
  .game-frame {
    margin: 0 auto;
    transform-origin: top center;
  }
}
</style>
