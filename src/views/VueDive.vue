<template>
  <iframe src="/games/vue-dive/index.html" class="game-frame" />
</template>

<style scoped>
.game-frame {
  /* inset: 0; */
  width: 100vw;
  height: 100vh;
  border: none;
}

@media (min-width: 1200px) {
  .game-frame {
    /* position: fixed; */
    margin: 0 auto;
    /* transform: scale(1.5); */
    transform-origin: top center;
  }
}
</style>
