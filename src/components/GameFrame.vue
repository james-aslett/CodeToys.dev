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
  display: block;
  width: 100%;
  height: 100vh;
  border: none;
}

@media (max-width: 767px) {
  .game-frame {
    --header-h: 64px;
    height: calc(100vh - var(--header-h));    /* fallback */
    height: calc(100dvh - var(--header-h));   /* follows the browser toolbar */
  }
}

@media (min-width: 1200px) {
  .game-frame {
    margin: 0 auto;
    transform-origin: top center;
  }
}
</style>
