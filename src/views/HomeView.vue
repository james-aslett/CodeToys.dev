<template>
  <div class="home-page">
    <header class="hero">
      <img src="@/assets/images/logo.png" alt="CodeToys Logo" class="me" />
      <h1>CodeToys.dev</h1>
      <p class="intro">
        Welcome to CodeToys.dev! Just a fun little project, sometimes vibe-coded; sometimes actual-coded. The cupboard
        is bare so far but watch this space!
      </p>
      <RouterLink to="/vue-dive" class="cta-button">Vue Dive</RouterLink>
    </header>
  </div>
</template>

<script setup lang="ts">

</script>

<style scoped>
.home-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  text-align: center;
}

.hero {
  max-width: 800px;
}

.me {
  width: 200px;
  height: auto;
  margin-bottom: 1.5rem;
}

h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: var(--color-heading, #2c3e50);
}

.intro {
  font-size: 1.2rem;
  line-height: 1.7;
  color: var(--color-text, #555);
  margin-bottom: 2rem;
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

@media (min-width: 1200px) {
  .me {
    width: 320px;
  }
}
</style>
