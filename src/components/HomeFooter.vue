<template>
  <footer class="home-footer">
    <div class="image-wrapper">
      <span class="robert-speech">hi</span>
      <img src="@/assets/images/robert.png" alt="Robert" class="image" />
    </div>
  </footer>
</template>

<style scoped>
.home-footer {
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  /* padding: 2rem 2rem; */
  padding-top: 20px;
  background: var(--game-blue);
  height: 64px;
}

.image-wrapper {
  display: flex;
  align-items: center;
  gap: 0.15rem;
}

.image {
  height: 100px;
}

.robert-speech {
  /* font-family: 'Fredoka', sans-serif; */
  font-size: 1.25rem;
  font-weight: 700;
  color: #ff80ab;
  margin-top: -2.7em;
  transform: rotate(-5deg);
  user-select: none;
}
</style>
