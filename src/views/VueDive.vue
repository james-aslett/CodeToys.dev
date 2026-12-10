<template>
  <iframe src="/games/vue-dive/index.html" class="game-frame" />
</template>

<style scoped>
.game-frame {
  /* position: fixed; */
  inset: 0;
  width: 100vw;
  height: 100vh;
  border: none;
}

@media (min-width: 1200px) {
  /* zoom in a bit on desktop */
  .game-frame {
    right: 0;
    left: 0;
    width: 66.6667vw;
    height: 66.6667vh;
    margin: 0 auto;
    transform: scale(1.5);
    transform-origin: top center;
  }
}
</style>
