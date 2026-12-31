<template>
  <header class="home-header">
    <div class="logo-wrapper">
      <img src="@/assets/images/main-logo.webp" alt="CodeToys Logo" class="logo" />
      <span class="domain-suffix">.dev</span>
    </div>
  </header>
</template>

<style scoped>
.home-header {
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  /* padding: 2rem 2rem; */
  padding-top: 20px;
  background: var(--game-blue);
  height: 64px;
}

.logo-wrapper {
  display: flex;
  align-items: center;
  gap: 0.15rem;
}

.logo {
  height: 50px;
}

.domain-suffix {
  font-family: 'Fredoka', sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: #ff6b35;
  margin-top: 0.3rem;
  transform: rotate(-5deg);
  user-select: none;
}

/* ANIMATION */
.logo-wrapper:hover .domain-suffix {
  animation: suffixPulse 0.6s ease-in-out infinite alternate;
}

@keyframes suffixPulse {
  from {
    transform: rotate(-5deg) scale(1);
  }

  to {
    transform: rotate(-5deg) scale(1.12);
  }
}

.logo-wrapper:hover .logo {
  animation: logoPulse 0.6s ease-in-out infinite alternate;
}

@keyframes logoPulse {
  from {
    transform: scale(1);
  }

  to {
    transform: scale(1.08);
  }
}
</style>
