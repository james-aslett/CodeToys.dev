<template>
  <iframe :src="src" :title="title" class="game-frame" />
</template>

<script setup lang="ts">
defineProps<{
  src: string
  title: string
}>()
</script>

<style scoped>
.game-frame {
  display: block;
  width: 100%;
  height: calc(100vh - var(--header-offset)); /* fallback */
  height: calc(100dvh - var(--header-offset)); /* follows the browser toolbar */
  border: none;
}

@media (min-width: 1200px) {
  .game-frame {
    margin: 0 auto;
    transform-origin: top center;
  }
}
</style>
