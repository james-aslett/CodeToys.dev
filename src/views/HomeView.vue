<template>
  <div class="home-page">
    <header class="hero">
      <img src="@/assets/images/logo.png" alt="CodeToys Logo" class="me" />
      <p class="intro">
        Welcome to CodeToys.dev! Just a fun little project, sometimes vibe-coded; sometimes coded by
        my own fair hand. It's early days, but watch this space!
      </p>
      <div class="game-grid">

        <RouterLink to="/yappy-nerd" class="game-link">
          <img src="@/assets/images/yappy-nerd-btn.png" alt="Yappy Nerd" class="game-icon" />
        </RouterLink>
        <RouterLink to="/baguettris" class="game-link">
          <img src="@/assets/images/baguettris-btn.png" alt="Baguettris" class="game-icon" />
        </RouterLink>
        <RouterLink to="/sole-destroying" class="game-link">
          <img src="@/assets/images/sole-destroying-btn.png" alt="Sole Destroying" class="game-icon" />
        </RouterLink>

        <RouterLink to="/vue-dive" class="game-link">
          <img src="@/assets/images/vue-dive-btn.png" alt="Vue Dive" class="game-icon" />
        </RouterLink>
        <RouterLink to="/vueting-range" class="game-link">
          <img src="@/assets/images/vueting-range-btn.png" alt="Vueting Range" class="game-icon" />
        </RouterLink>
      </div>
    </header>
  </div>
</template>

<script setup lang="ts"></script>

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

.me:hover {
  animation: subtle-shake 2s linear forwards;
}

@keyframes subtle-shake {

  0%,
  100% {
    transform: translateX(0);
  }

  10% {
    transform: translateX(-1px) rotate(-0.35deg);
  }

  20% {
    transform: translateX(1px) rotate(0.35deg);
  }

  30% {
    transform: translateX(-0.8px) rotate(-0.28deg);
  }

  40% {
    transform: translateX(0.8px) rotate(0.28deg);
  }

  50% {
    transform: translateX(-0.6px) rotate(-0.21deg);
  }

  60% {
    transform: translateX(0.6px) rotate(0.21deg);
  }

  70% {
    transform: translateX(-0.4px) rotate(-0.14deg);
  }

  80% {
    transform: translateX(0.4px) rotate(0.14deg);
  }

  90% {
    transform: translateX(-0.2px) rotate(-0.07deg);
  }
}

h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: var(--color-heading, #2c3e50);
}

.intro {
  font-size: 1rem;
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

.game-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  width: 100%;
}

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
  .me {
    width: 320px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .me:hover {
    animation: none;
  }
}
</style>
