<template>
  <iframe src="/games/vue-dive/index.html" class="game-frame" />
</template>

<style scoped>
.game-frame {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  border: none;
}

@media (min-width: 1200px) {
  /* zoom in a bit on desktop */
  .game-frame {
    transform: scale(1.5);
    transform-origin: top center;
  }
}
</style>
