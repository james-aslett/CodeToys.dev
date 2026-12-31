<template>
  <header class="site-header">
    <RouterLink to="/" class="logo-link">
      <img src="@/assets/images/main-logo.webp" alt="CodeToys Logo" class="logo" />
      <span class="domain-suffix">.dev</span>
    </RouterLink>
    <img src="@/assets/images/me.webp" alt="Me" class="me" />
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--header-h);
  background: var(--game-blue);
}

.logo {
  height: 40px;
}

.logo-link {
  display: flex;
  align-items: center;
  gap: 0.15rem;
  text-decoration: none;
  color: inherit;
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

.me {
  display: block;
  height: 60px;
  transform-origin: center;
  transition: transform 0.25s ease;
}

.me:hover {
  transform: translateY(-2px) rotate(-1deg);
}

.logo-link:visited,
.logo-link:hover,
.logo-link:active {
  color: inherit;
  text-decoration: none;
}

@media (min-width: 1200px) {
  .site-header {
    justify-content: space-between;
    padding-left: 50px;
    margin-bottom: var(--header-margin);
    border-bottom: 2px solid #0f2b41;
  }

  .me {
    padding-right: 50px;
  }
}

.logo-link:hover .domain-suffix {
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

.logo-link:hover .logo {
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
