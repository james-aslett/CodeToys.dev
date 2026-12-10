<template>
  <header class="site-header">
    <RouterLink to="/" class="logo-link">
      <img src="@/assets/images/main-logo.png" alt="CodeToys Logo" class="logo" />
      <span class="domain-suffix">.dev</span>
    </RouterLink>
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
  padding: 1rem 2rem;
  border-bottom: 1px solid #eee;
  background: #fff;
  height: 64px;
}

.logo-link {
  display: flex;
  align-items: center;
  gap: 0.15rem;
}

.logo {
  height: 50px;
}

.domain-suffix {
  font-family: 'Comic Sans MS', 'Trebuchet MS', cursive;
  font-size: 1.25rem;
  font-weight: 700;
  color: #ff6b35;
  margin-top: 0.3rem;
  transform: rotate(-5deg);
  user-select: none;
}

.logo-link {
  display: flex;
  align-items: center;
  gap: 0.15rem;
  text-decoration: none;
  color: inherit;
}

.logo-link:visited,
.logo-link:hover,
.logo-link:active {
  color: inherit;
  text-decoration: none;
}

.domain-suffix {
  font-family: 'Comic Sans MS', 'Trebuchet MS', cursive;
  font-size: 1.25rem;
  font-weight: 700;
  color: #ff6b35;
  margin-top: 0.3rem;
  user-select: none;
  transform: rotate(-5deg);
}

/* ANIMATION */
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

@media (min-width: 1200px) {
  .site-header {
    justify-content: left;
  }
}
</style>
